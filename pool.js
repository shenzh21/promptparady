"use strict";

const byId = id => document.getElementById(id);
const txt = {
  zh: {
    title:"候选池", back:"作品索引", loading:"正在载入仓库快照…", failed:"快照未能载入。请从本地预览或静态网站打开本页，也可以下载 JSON。",
    summary:(n,r,date)=>date+" 核验 · "+n+" 个近一年有提交的仓库 · 已读取 "+r+" 份 README。",
    method:"怎样排序", explanation:"先按主题检索并追踪精选清单中的 GitHub 链接，以默认分支最后一次提交的北京时间日期过滤。排序只估计先查哪个项目更省时间：README 出现提示词、工作流或笔记本线索 +3，出现媒体或文档文件链接 +3，二者相距 20 行以内 +2，GitHub 识别到具体许可证标识 +1。扫描范围为 README 开头最多 96 KiB，过滤常见徽章和标志图。满分 9 分；得分不评价作品质量，也不证明许可覆盖示例正文。相同分数按仓库名字排序。",
    download:"下载候选与检索记录（JSON）", lists:"参考的精选清单", listCount:n=>"识别到 "+n+" 个其他仓库链接",
    q:"查找", group:"发现方向", signal:"证据线索", state:"审阅状态", all:"全部", near:"两类线索相邻", both:"同时有两类线索", noLicense:"许可标识待核", unread:"未读取 README",
    personal:"手工标记保存在当前浏览器，可以导出。正式收录需要核对原稿、许可、对应成品和质量理由。",
    status:["待审阅","优先精读","已看，暂缓","已看，排除"], catalog:"已进正式索引", export:"导出我的标记",score:"线索分",commit:"最近提交",source:"原稿线索",output:"成品线索",readme:"固定版本 README",unknown:"许可待核",
    marks:"审阅标记", hit:n=>n+" 个匹配仓库", none:"没有匹配仓库。试试其他关键词或筛选条件。",previous:"上一页",next:"下一页",pg:(i,n)=>i+" / "+n,placeholder:"名称、描述或清单来源", storage:"当前浏览器无法保存标记。你仍可以导出本次选择。",
    groups:{image:"图像",motion:"动态影像",sound:"声音",writing:"写作与出版",science:"科学与数据",games:"游戏", "game-assets":"游戏素材与系统",spatial:"三维与 CAD",workflow:"工作流",lists:"精选清单及引荐",editor:"正式索引来源"}
  },
  en: {
    title:"Candidate pool",back:"Collection",loading:"Loading repository snapshot…",failed:"The snapshot could not be loaded. Open this page through the local preview or static host, or download the JSON.",
    summary:(n,r,date)=>date+" review · "+n+" repositories with a default-branch commit in the past year · "+r+" READMEs scanned.",
    method:"How the queue is ranked",explanation:"Topic searches and GitHub links in curated lists feed the pool. The last default-branch commit is checked using Shanghai dates. The score estimates review priority: a prompt, workflow or notebook signal in the README adds 3 points; a media or document link adds 3; both within 20 lines adds 2; a specific GitHub license identifier adds 1. The scan reads up to the first 96 KiB and skips common badges and logos. The maximum is 9. The score does not assess quality or establish permission for a prompt. Ties are ordered by repository name.",
    download:"Download candidates and search records (JSON)",lists:"Curated discovery lists",listCount:n=>n+" outgoing repository links detected",
    q:"Search",group:"Discovery area",signal:"Evidence signals",state:"Review state",all:"All",near:"Signals within 20 lines",both:"Both signals present",noLicense:"License unresolved",unread:"README not scanned",
    personal:"Review marks are stored in this browser and can be exported. Admission to the catalog requires checking the source prompt, license, matched output and observable quality.",
    status:["Unreviewed","Shortlist","Reviewed · hold","Reviewed · exclude"],catalog:"In the catalog",export:"Export my marks",score:"Signal score",commit:"Latest commit",source:"Prompt lead",output:"Output lead",readme:"Pinned README",unknown:"License unresolved",
    marks:"Review mark",hit:n=>n+(n===1?" matching repository":" matching repositories"),none:"No matches. Try another keyword or filter.",previous:"Previous",next:"Next",pg:(i,n)=>i+" / "+n,placeholder:"Name, description or source list",storage:"Browser storage is unavailable. You can still export your marks for this session.",
    groups:{image:"Images",motion:"Motion",sound:"Sound",writing:"Writing & publishing",science:"Science & data",games:"Games", "game-assets":"Game assets & systems",spatial:"3D & CAD",workflow:"Workflows",lists:"Curated lists and referrals",editor:"Catalog sources"}
  }
};
let lang = new URL(location.href).searchParams.get("lang");
if (!["en","zh"].includes(lang)) {
  try { lang = localStorage.getItem("promptparady-language")==="en" ? "en" : "zh"; }
  catch { lang="zh"; }
}
const approved = new Set(Object.values(projects).map(p=>p.repo.toLowerCase()));
const pageSize=25;
let page=1;
let pool=null;
let pairData=null;
let pairPage=1;
let pairLoadState="idle";
let gameReview=null, gamePage=1, gameLoadState="idle";
let marks={};
let cannotStore=false;
const storeKey="promptparady-candidate-review-v1";
try {
  const value=JSON.parse(localStorage.getItem(storeKey)||"{}");
  if(value && typeof value==="object" && !Array.isArray(value)) marks=value;
} catch {}
const t=()=>txt[lang];
function node(tag,text,cls) {
  const el=document.createElement(tag);
  if(text!==undefined) el.textContent=text;
  if(cls) el.className=cls;
  return el;
}
function link(label,url) {const a=node("a",label); a.href=url;return a;}
function options(select, pairs) {
  const old=select.value;
  select.replaceChildren(...pairs.map(([key,label])=>new Option(label,key)));
  if(pairs.some(([key])=>key===old)) select.value=old;
}
const gameReasons={
  selected:["已收录作者材料","Creator materials admitted"],
  publishedNoLicense:["找到公开原稿线索，复用许可待证","Published prompt lead, reuse terms unverified"],
  terms:["作者设有非商业限制","Creator specifies noncommercial terms"],
  paid:["目录提供第三方付费逆向稿","Directory offers a paid reconstruction"],
  sourceOnly:["找到项目源码，尚缺可核对的开放提示词","Project code found, openly licensed prompt unconfirmed"],
  noPrompt:["目录未提供可核对的创作原稿","No verifiable prompt in the listing"]
};
function renderGameReview() {
  const en=lang==="en", i=en?1:0;
  byId("fable-title").textContent=en?"Fable List games · editorial review":"Fable List 游戏 · 审阅结果";
  byId("fable-label").textContent=en?"Editorial decision":"审阅结论";
  options(byId("fable-filter"),[["selected",gameReasons.selected[i]],["all",t().all],...Object.entries(gameReasons).filter(([k])=>k!=="selected").map(([k,v])=>[k,v[i]])]);
  byId("fable-prev").textContent=t().previous;byId("fable-next").textContent=t().next;
  byId("fable-data").textContent=en?"Download review records":"下载逐项审阅记录";
  byId("fable-source").textContent=en?"Original game directory":"查看游戏原目录";
  byId("fable-source").href=en?"https://fablelist.000ooo.ooo/games/":"https://fablelist.000ooo.ooo/zh/games/";
  if(!gameReview){byId("fable-count").textContent=gameLoadState==="failed"?t().failed:t().loading;return;}
  const all=gameReview.games,paid=all.filter(x=>x.route==="paid").length,free=all.filter(x=>x.route==="author").length;
  byId("fable-intro").textContent=en
    ?`Reviewed ${all.length} detail pages. ${paid} point to paid reconstructions, ${free} to creator-published prompts or notes, and ${all.length-paid-free} have no prompt button. We traced project and demo links to ${gameReview.repoCount} GitHub repositories and checked original materials there.`
    :`逐项核对了 ${all.length} 个详情页。其中 ${paid} 个指向第三方付费逆向稿，${free} 个标有作者免费原稿或制作说明，${all.length-paid-free} 个没有提示词按钮。另沿项目和试玩链接追到了 ${gameReview.repoCount} 个 GitHub 仓库，检查作者公开的材料。`;
  const filter=byId("fable-filter").value, matches=all.filter(x=>filter==="all"||x.reason===filter);
  const size=12, total=Math.max(1,Math.ceil(matches.length/size));gamePage=Math.min(gamePage,total);
  const list=byId("fable-rows");list.start=(gamePage-1)*size+1;
  list.replaceChildren(...matches.slice(list.start-1,gamePage*size).map(x=>{
    const li=node("li");li.append(link(en?x.title:x.zh,x.detail.replace("/zh/w/",en?"/w/":"/zh/w/"))," · @"+x.author);
    const entryRoute={author:["作者免费原稿或说明","free creator prompt or notes"],paid:["第三方付费逆向稿","paid third-party reconstruction"],none:["无提示词按钮","no prompt button"]};
    li.append(node("div",(en?"Directory link · ":"目录入口 · ")+entryRoute[x.route][i],"row-info"));
    li.append(node("div",gameReasons[x.reason][i],"row-info"));
    const links=node("div",undefined,"pool-links");
    if(x.work) links.append(link(en?"Read selected case":"打开已收录档案","index.html?lang="+lang+"#case="+x.work));
    links.append(link(en?"Creator’s output":"作者成品",x.demo));
    if(x.promptLink) links.append(link(en?"Author’s post":"作者原帖",x.promptLink));
    for(const repo of x.repos) links.append(link(repo,"https://github.com/"+repo));
    li.append(links);return li;
  }));
  byId("fable-count").textContent=en?matches.length+" of "+all.length+" listings":matches.length+" / "+all.length+" 个目录条目";
  byId("fable-page").textContent=t().pg(gamePage,total);byId("fable-prev").disabled=gamePage<=1;byId("fable-next").disabled=gamePage>=total;
}
async function loadGameReview(){
  if(!byId("fable").open || gameReview || gameLoadState==="loading")return;
  gameLoadState="loading";
  try {const r=await fetch("fable-review.json");if(!r.ok)throw Error(r.status);gameReview=await r.json();gameLoadState="loaded";}
  catch{gameLoadState="failed";}
  renderGameReview();
}
byId("fable").addEventListener("toggle",loadGameReview);
if(location.hash==="#fable")byId("fable").open=true;
byId("fable-filter").addEventListener("change",()=>{gamePage=1;renderGameReview();});
for(const [id,n] of [["fable-prev",-1],["fable-next",1]])byId(id).addEventListener("click",()=>{gamePage+=n;renderGameReview();});
const directoryNotes={
  "fengyiqicoder/awesome-fable-5.2":["从成品演示追到作者，再核对具体示例是否公开了提示词。","Follow demos back to creators to check which examples release their prompts."],
  "songtianlun/awesome-prompts":["另有结构化案例文件，可从作品反查来源。","Includes structured case records with links back to sources."],
  "Comfy-Org/awesome-comfy":["从 Comfy 工作流、工具和创作者项目追溯原始发布。","A starting point for tracing Comfy workflows, tools and creator projects."],
  "maxi-w/awesome-ai-generated-games":["从可玩的游戏演示寻找公开开发记录。","Follow playable game demos to look for public development records."],
  "yingpengma/Awesome-Story-Generation":["从故事生成论文追到代码、数据与故事样本。","Trace story-generation papers to code, datasets and story samples."],
  "ych-chen/awesome-nano-banana-prompts":["从带署名的预览追溯图像提示词。","Trace credited previews to the original image prompts."]
};
function renderPairs() {
  const en=lang==="en";
  byId("pairs-title").textContent=en?"Workflow and output pairs":"工作流与成品配对队列";
  byId("pairs-how").textContent=en?"These Comfy templates have a media file with the same filename stem at the same commit. Open both files to check the embedded prompt, output and rights.":"这些 Comfy 工作流在同一提交中都有同名的媒体文件。可对照打开两份文件，逐个核对内含的提示词、成品和授权。";
  byId("pairs-label").textContent=en?"Find a workflow, model or file format":"按工作流、模型或成品格式查找";
  byId("pair-download").textContent=en?"Download the pairs (JSON)":"下载配对线索（JSON）";
  byId("pair-prev").textContent=t().previous;
  byId("pair-next").textContent=t().next;
  if(!pairData) {
    byId("pair-count").textContent=pairLoadState==="failed"?t().failed:t().loading;
    byId("pair-prev").disabled=byId("pair-next").disabled=true;
    return;
  }
  const terms=byId("pair-q").value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches=pairData.pairs.filter(p=>terms.every(w=>(p.name+" "+p.outputs.map(u=>u.split(".").pop()).join(" ")).toLowerCase().includes(w)));
  const size=12, pages=Math.max(1,Math.ceil(matches.length/size));
  pairPage=Math.min(pairPage,pages);
  byId("pair-count").textContent=en?matches.length+" of "+pairData.pairs.length+" pairs":matches.length+" / "+pairData.pairs.length+" 组配对";
  const list=byId("pair-rows");
  list.start=(pairPage-1)*size+1;
  list.replaceChildren(...matches.slice(list.start-1,pairPage*size).map(p=>{
    const li=node("li");
    li.append(link(p.name,p.workflow));
    for(const u of p.outputs) li.append(" · ",link((en?"Output ":"成品 ")+u.split(".").pop().toUpperCase(),u));
    return li;
  }));
  byId("pair-page").textContent=t().pg(pairPage,pages);
  byId("pair-prev").disabled=pairPage<=1;
  byId("pair-next").disabled=pairPage>=pages;
}
async function loadPairs() {
  if(!byId("pairs").open || pairData || pairLoadState==="loading") return;
  pairLoadState="loading";renderPairs();
  try {
    const response=await fetch("workflow-pairs.json");
    if(!response.ok) throw Error(response.status);
    pairData=await response.json();pairLoadState="loaded";
  } catch {pairLoadState="failed";}
  renderPairs();
}
byId("pairs").addEventListener("toggle",loadPairs);
if(location.hash==="#pairs") byId("pairs").open=true;
byId("pair-q").addEventListener("input",()=>{pairPage=1;renderPairs();});
for(const [id,delta] of [["pair-prev",-1],["pair-next",1]]) byId(id).addEventListener("click",()=>{pairPage+=delta;renderPairs();});
function labels() {
  const l=t();
  document.title=l.title+" · promptparady";
  document.documentElement.lang=lang==="en"?"en":"zh-CN";
  byId("home").href="index.html?lang="+lang;
  byId("catalog-back").href=byId("home").href+"#catalog";
  byId("rows").setAttribute("aria-label",l.title);
  byId("language").textContent=lang==="en"?"中文":"EN";
  byId("language").setAttribute("aria-label",lang==="en"?"切换到中文":"Switch to English");
  byId("q").placeholder=l.placeholder;
  const strings={heading:l.title,"catalog-back":l.back,"method-title":l.method,"method-copy":l.explanation,download:l.download,"lists-title":l.lists,ql:l.q,gl:l.group,el:l.signal,rl:l.state,personal:cannotStore?l.storage:l.personal,export:l.export,prev:l.previous,next:l.next};
  for(const [id,text] of Object.entries(strings)) byId(id).textContent=text;
  options(byId("group"),[["",l.all],...Object.entries(l.groups)]);
  options(byId("signals"),[["",l.all],["near",l.near],["both",l.both],["license",l.noLicense],["unread",l.unread]]);
  options(byId("review-filter"),[["",l.all],...l.status.map((label,i)=>[String(i),label]),["catalog",l.catalog]]);
  renderPairs();
  renderGameReview();
  if(!pool) return;
  byId("summary").textContent=l.summary(pool.rows.length,pool.rows.filter(r=>r.readme).length,pool.asOf);
  byId("directories").replaceChildren(...pool.directories.map(d=>{
    const li=node("li");li.append(link(d.repo,"https://github.com/"+d.repo+"/tree/"+d.sha)," · "+d.date+" · "+l.listCount(d.linkedRepos));
    if(directoryNotes[d.repo]) li.append(node("p",directoryNotes[d.repo][lang==="en"?1:0]));
    if(d.repo==="songtianlun/awesome-prompts") li.append(link(lang==="en"?"Open the case data":"打开案例数据","https://github.com/"+d.repo+"/blob/"+d.sha+"/docs/data/cases.json"));
    return li;
  }));
}
function hasLicense(r) {return !!r.license && !["NOASSERTION","OTHER"].includes(r.license);}
function row(r) {
  const l=t(), base="https://github.com/"+r.repo,readme=base+"/blob/"+r.sha+"/"+r.readme;
  const article=node("article",undefined,"pool-row");
  const left=node("div"), right=node("div");
  const title=node("h2");title.append(link(r.repo,base+"/tree/"+r.sha));left.append(title);
  if(r.description) left.append(node("p",r.description));
  const meta=node("div",l.score+" "+r.score+"/9 · "+(hasLicense(r)?r.license:l.unknown)+" · "+r.groups.map(g=>l.groups[g]).join(" / "),"row-info");
  if(approved.has(r.repo.toLowerCase())) meta.append(" · "+l.catalog);
  const leads=node("div",undefined,"pool-links");
  leads.append(link(l.commit+" "+r.date,base+"/commit/"+r.sha));
  if(r.readme) leads.append(link(l.readme,readme));
  if(r.promptLine) leads.append(link(l.source+" L"+r.promptLine,readme+"?plain=1#L"+r.promptLine));
  if(r.outputLine) leads.append(link(l.output+" L"+r.outputLine,readme+"?plain=1#L"+r.outputLine));
  for (const via of r.via) {
    if(via.includes("/")) leads.append(link(via,"https://github.com/"+via));
    else if(/^q\d+$/.test(via)) {
      const index=Number(via.slice(1)),query=pool.queries[index].query;
      const a=link((lang==="en"?"Search ":"检索 ")+(index+1),"https://github.com/search?type=repositories&q="+encodeURIComponent(query));
      a.title=query;
      leads.append(a);
    }
  }
  left.append(meta,leads);
  const select=node("select",undefined,"mark-select");
  select.setAttribute("aria-label",l.marks+" · "+r.repo);
  options(select,l.status.map((label,i)=>[String(i),label]));
  select.value=String(marks[r.repo]||0);
  select.addEventListener("change",()=>{
    if(select.value==="0") delete marks[r.repo]; else marks[r.repo]=Number(select.value);
    try {localStorage.setItem(storeKey,JSON.stringify(marks));}
    catch {cannotStore=true;byId("personal").textContent=t().storage;}
    if(byId("review-filter").value) render();
  });
  right.append(select);article.append(left,right);return article;
}
function render() {
  if(!pool) return;
  const g=byId("group").value,s=byId("signals").value,review=byId("review-filter").value;
  const terms=byId("q").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const filtered=pool.rows.filter(r=>{
    if(g&&!r.groups.includes(g)) return false;
    if(s==="near"&&!r.near || s==="both"&&!(r.promptLine&&r.outputLine) || s==="license"&&hasLicense(r) || s==="unread"&&r.readme) return false;
    if(review==="catalog"&&!approved.has(r.repo.toLowerCase()))return false;
    if(review && review!=="catalog" && Number(review)!==(marks[r.repo]||0))return false;
    const searchable=[r.repo,r.description,...r.via,...r.groups.map(key=>t().groups[key])].join(" ").toLowerCase();
    return terms.every(w=>searchable.includes(w));
  });
  const pages=Math.max(1,Math.ceil(filtered.length/pageSize));
  page=Math.min(pages,page);
  const rows=filtered.slice((page-1)*pageSize,page*pageSize).map(row);
  byId("rows").replaceChildren(...(rows.length?rows:[node("p",t().none)]));
  byId("matches").textContent=t().hit(filtered.length);byId("page").textContent=t().pg(page,pages);
  byId("prev").disabled=page<=1;byId("next").disabled=page>=pages;
}
for(const id of ["group","signals","review-filter","q"]) byId(id).addEventListener(id==="q"?"input":"change",()=>{page=1;render();});
for(const [id,delta] of [["prev",-1],["next",1]]) byId(id).addEventListener("click",()=>{page+=delta;render();byId("matches").scrollIntoView({block:"start"});});
byId("language").addEventListener("click",()=>{
  lang=lang==="zh"?"en":"zh";
  try {localStorage.setItem("promptparady-language",lang);} catch {}
  const u=new URL(location.href);u.searchParams.set("lang",lang);history.replaceState(null,"",u);labels();render();
});
byId("export").addEventListener("click",()=>{
  if(!pool) return;
  const rows=Object.entries(marks).map(([repository,value])=>({repository,decision:["unreviewed","shortlist","hold","exclude"][value]}));
  const url=URL.createObjectURL(new Blob([JSON.stringify({asOf:pool.asOf,reviews:rows},null,2)],{type:"application/json"}));
  const a=link("",url);a.download="promptparady-review.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
labels();byId("summary").textContent=t().loading;
const signalParam=new URL(location.href).searchParams.get("signal");
if(["near","both","license","unread"].includes(signalParam)) byId("signals").value=signalParam;
fetch("candidate-pool.json").then(response=>{
  if(!response.ok) throw Error(response.status);
  return response.json();
}).then(data=>{pool=data;labels();render();}).catch(()=>{byId("summary").textContent=t().failed;byId("download").parentElement.open=true;});

