"""Build the dated review pool using GitHub CLI authentication and public README files.

Run python tools/discover.py --as-of YYYY-MM-DD from the repository root.
The optional cache stores public API responses and bounded README fragments.
"""
import argparse
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timedelta, timezone
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import subprocess
import tempfile
import time
from urllib.error import HTTPError
from urllib.parse import quote, urlsplit
from urllib.request import Request, urlopen

SEARCHES = {
    "image": ["topic:image-generation", "topic:image-editing", "topic:ai-art", "nano-banana in:name", "image prompts in:description"],
    "motion": ["topic:text-to-video", "topic:video-generation", "animation prompt in:description"],
    "sound": ["topic:text-to-music", "topic:music-generation", "topic:text-to-audio"],
    "writing": ["story generation in:description", "comic generation in:description", "novel generation in:description", "论文 海报 in:readme prompt"],
    "science": ["chart generation in:description", "data analysis agent in:description", "report generation llm in:description"],
    "games": ["generative agents in:name", "LLM game in:description", "AI narrative in:description", "playable game original prompt in:readme", "game jam prompts in:description"],
    "game-assets": ["spritesheet workflow game in:readme", "game asset prompts in:description", "tileset generation in:description"],
    "spatial": ["topic:text-to-3d", "text to cad in:description", "3D generation in:description"],
    "workflow": ["ComfyUI workflows in:description", "prompt gallery in:description", "プロンプト 生成 in:description", "提示词 工作流 in:description", "awesome prompts in:name"]
}
SEEDS = [
    "fengyiqicoder/awesome-fable-5.2", "songtianlun/awesome-prompts",
    "Comfy-Org/awesome-comfy", "maxi-w/awesome-ai-generated-games",
    "yingpengma/Awesome-Story-Generation", "ych-chen/awesome-nano-banana-prompts"
]
FIELDS = """nameWithOwner description isFork isArchived stargazerCount licenseInfo{spdxId}
defaultBranchRef{name target{... on Commit{committedDate oid}}}"""
SHANGHAI = timezone(timedelta(hours=8))
# Prefer a linked source file or an assignment over a bare mention of "prompt".
DECOR = re.compile(r'shields\.io|badge|favicon|logo|avatars\.|sponsor|stargazer|star-history|visitor|banner|discord|buymeacoffee', re.I)
UNRELATED = re.compile(r'exploit development|jailbreak prompts|malware generation|prompt injection attacks|bioweapon', re.I)


def api(query, variables, cache):
    key = hashlib.sha256(json.dumps([query, variables], sort_keys=True).encode()).hexdigest()
    path = cache / (key+".json")
    if path.exists():
        return json.loads(path.read_text("utf8"))
    cmd = ["gh", "api", "graphql", "-f", "query="+query]
    for name, value in variables.items():
        cmd.extend(["-f", name+"="+value])
    for attempt in range(3):
        res = subprocess.run(cmd, capture_output=True, encoding="utf-8", timeout=90)
        payload = json.loads(res.stdout) if res.stdout.strip().startswith("{") else {}
        if payload.get("data") and not any(e.get("type") != "NOT_FOUND" for e in payload.get("errors", [])):
            path.write_text(json.dumps(payload["data"]), encoding="utf8")
            return payload["data"]
        time.sleep(2**attempt)
    raise RuntimeError("GitHub query failed: "+res.stderr[:300])


def lookup(names, cache):
    names = sorted(set(names))
    records = []
    for offset in range(0, len(names), 20):
        terms = []
        for i, name in enumerate(names[offset:offset+20]):
            owner, repo = name.split("/")
            terms.append(f"r{i}:repository(owner:{json.dumps(owner)},name:{json.dumps(repo)})"+"{"+FIELDS+"}")
        records.extend(x for x in api("{"+' '.join(terms)+"}", {}, cache).values() if x)
    return records


def readme(item, directory):
    key = item["repo"].replace("/", "--")+"-"+item["sha"]
    result = directory / (key+".json")
    if result.exists():
        return json.loads(result.read_text("utf8"))
    for filename in ["README.md","README.rst","README.MD","readme.md","README"]:
        url = "https://raw.githubusercontent.com/"+item["repo"]+"/"+item["sha"]+"/"+filename
        try:
            req = Request(url, headers={"Range":"bytes=0-98303","User-Agent":"promptparady-candidate-review"})
            with urlopen(req,timeout=9) as r:
                value = [filename,r.read(98304).decode("utf8","replace")]
            result.write_text(json.dumps(value),encoding="utf8")
            return value
        except HTTPError as e:
            if e.code == 404:
                continue
            break
        except (TimeoutError, OSError):
            break
    return ["",""]


LINK_TARGET = re.compile(r'''(?:\]\(|(?:src|href)=["'])([^)\s"'<>]+)''', re.I)
PROMPT_TEXT = re.compile(r'''\b(?:positive_prompt|system_prompt|prompt)\s*[:=]\s*["'{]|^\s*(?:\*{1,2})?(?:example prompt|提示词原文|原始提示词)\s*[:：]''', re.I)
PROMPT_PATH = re.compile(r'(?:^|[/_.-])(?:prompts?|workflows?)(?:[/_.-]|$)|\.ipynb$', re.I)
ART_PATH = re.compile(r'\.(?:png|jpe?g|gif|webp|mp[34]|wav|flac|webm|epub|glb|pdf)$', re.I)


def line_signals(line):
    prompt, output = bool(PROMPT_TEXT.search(line)), False
    for target in LINK_TARGET.findall(line):
        if target.startswith(("#", "data:")) or DECOR.search(target):
            continue
        try:
            url = urlsplit(target)
        except ValueError:
            continue
        path = url.path
        if url.hostname in {"github.com", "raw.githubusercontent.com"}:
            path = "/".join(path.strip("/").split("/")[2:])
        if re.search(r'(?:^|/)(?:actions|\.github)/workflows/', path, re.I):
            continue
        if ART_PATH.search(path):
            output = True
        elif PROMPT_PATH.search(path):
            prompt = True
    return prompt, output


def export_pairs(repository):
    repo, sha = repository["repo"], repository["sha"]
    command = ["gh", "api", f"repos/{repo}/git/trees/{sha}?recursive=1"]
    tree = json.loads(subprocess.check_output(command, timeout=90))
    if tree.get("truncated"):
        raise ValueError("GitHub returned a partial workflow tree")
    workflows, outputs = {}, defaultdict(list)
    for item in tree["tree"]:
        if item["type"] != "blob":
            continue
        path = PurePosixPath(item["path"])
        if path.parent == PurePosixPath("templates") and path.suffix == ".json":
            workflows[path.stem] = path
        if path.parent == PurePosixPath("output") and ART_PATH.search(path.name):
            outputs[path.stem].append(path)
    base = f"https://github.com/{repo}/blob/{sha}/"
    pairs = [{"name":name, "workflow":base+quote(str(workflows[name])),
              "outputs":[base+quote(str(p)) for p in sorted(outputs[name])]}
             for name in sorted(workflows.keys() & outputs.keys())]
    record = {"repository":repo, "commit":sha,
              "match_rule":"Exact filename stem shared by a workflow JSON under templates/ and media under output/. A discovery signal; individual contents, quality and licensing still require review.",
              "pairs":pairs}
    dest = Path("workflow-pairs.json")
    temp = dest.with_suffix(".tmp")
    temp.write_text(json.dumps(record, ensure_ascii=False, indent=2)+"\n", encoding="utf8")
    temp.replace(dest)
    print(len(pairs), "workflow/output pairs")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--as-of", type=date.fromisoformat, required=True)
    parser.add_argument("--pairs", action="store_true", help="Also refresh the Comfy workflow/output pairs at the audited revision")
    args = parser.parse_args()
    as_of = args.as_of
    try:
        cutoff = as_of.replace(year=as_of.year-1)
    except ValueError:
        cutoff = date(as_of.year-1,2,28)
    cache = Path(tempfile.gettempdir()) / ("parady-discovery-"+str(as_of))
    cache.mkdir(exist_ok=True)
    pool = {}
    audit = []
    def add(row, group, via):
        head = row.get("defaultBranchRef")
        if row["isFork"] or row["isArchived"] or not head or not head["target"]:
            return
        commit = head["target"]
        day = datetime.fromisoformat(commit["committedDate"].replace("Z","+00:00")).astimezone(SHANGHAI).date()
        if not cutoff < day <= as_of or UNRELATED.search(row["nameWithOwner"]+" "+(row["description"] or "")):
            return
        name = row["nameWithOwner"]
        item = pool.setdefault(name.lower(), {
            "repo":name, "sha":commit["oid"], "date":str(day), "license":(row["licenseInfo"] or {}).get("spdxId") or "",
            "description":(row["description"] or "")[:280], "groups":[], "via":[],
        })
        if group not in item["groups"]: item["groups"].append(group)
        if via not in item["via"]: item["via"].append(via)
    tasks=[(g,q) for g,queries in SEARCHES.items() for q in queries]
    def search(task):
        group,term=task
        query=term+" fork:false archived:false pushed:>="+str(cutoff)+" sort:stars-desc"
        data=api("query($q:String!){search(type:REPOSITORY,query:$q,first:80){nodes{... on Repository{"+FIELDS+"}}}}",{"q":query},cache)
        return group,query,data["search"]["nodes"]
    with ThreadPoolExecutor(max_workers=3) as ex:
        for group,query,rows in ex.map(search,tasks):
            index=len(audit)
            audit.append({"query":query,"returned":len(rows),"group":group})
            for row in rows:
                add(row,group,"q"+str(index))
    catalog = json.JSONDecoder().raw_decode(Path("catalog.js").read_text("utf-8-sig").split("const projects = ",1)[1])[0]
    for row in lookup([p["repo"] for p in catalog.values()],cache):
        add(row,"editor","catalog")
    review_path = Path("fable-review.json")
    if review_path.exists():
        game_review = json.loads(review_path.read_text("utf8"))
        linked_games = {repo for game in game_review["games"] for repo in game["repos"]}
        for row in lookup(linked_games,cache):
            add(row,"games",SEEDS[0])
    for row in lookup(SEEDS,cache):
        add(row,"lists","seed")
    directories=[]; outgoing=defaultdict(set)
    for name in SEEDS:
        item=pool.get(name.lower())
        if not item: continue
        path,doc=readme(item,cache)
        targets=set(re.findall(r'https?://github\.com/([\w.-]+/[\w.-]+)',doc,re.I))
        targets={t.rstrip(".").removesuffix(".git") for t in targets if t.split("/")[0].lower() not in {"orgs","topics","features","users","sponsors","marketplace","settings"}}
        targets={t for t in targets if t.lower()!=name.lower()}
        directories.append({"repo":item["repo"],"sha":item["sha"],"date":item["date"],"readme":path,"linkedRepos":len(targets)})
        for target in targets:outgoing[target.lower()].add(name)
    if outgoing:
        for row in lookup(outgoing,cache):
            for name in sorted(outgoing.get(row["nameWithOwner"].lower(),[])):
                add(row,"lists",name)
    print(f"Eligible repos: {len(pool)}; auditing README signals.",flush=True)
    def score(item):
        path,doc=readme(item,cache)
        item["readme"]=path
        lines=doc.splitlines()
        signals=[line_signals(line) for line in lines]
        prompts=[i for i,(prompt,_) in enumerate(signals,1) if prompt]
        outputs=[i for i,(_,output) in enumerate(signals,1) if output]
        pair=next(((p,o) for p in prompts for o in outputs if abs(p-o)<=20),None)
        item["promptLine"],item["outputLine"]=pair or (next(iter(prompts),0),next(iter(outputs),0))
        item["near"]=bool(pair)
        item["score"]=(3 if prompts else 0)+(3 if outputs else 0)+(2 if pair else 0)+int(item["license"] not in ("","NOASSERTION","OTHER"))
        return item
    with ThreadPoolExecutor(max_workers=12) as ex: rows=list(ex.map(score,pool.values()))
    rows.sort(key=lambda r:(-r["score"],r["repo"].lower()))
    result={"asOf":str(as_of),"cutoffExclusive":str(cutoff),"queries":audit,"directories":directories,"rows":rows}
    dest=Path("candidate-pool.json")
    tmp=dest.with_suffix(".tmp")
    tmp.write_text(json.dumps(result,ensure_ascii=False,separators=(",",":")),encoding="utf8");tmp.replace(dest)
    if args.pairs:
        export_pairs(pool["comfy-org/workflow_templates"])
    print(len(rows),"repositories;",sum(r["near"] for r in rows),"with nearby evidence;",sum(bool(r["readme"]) for r in rows),"READMEs inspected")
if __name__=="__main__":main()

