"use strict";

const select = selector => document.querySelector(selector);
const grid = select("#grid");
const search = select("#search");
const license = select("#license");
const categories = select("#categories");
const dialog = select("#reader");
const body = select("#reader-body");
const groups = new Map();
for (const item of works) groups.set(item.category, (groups.get(item.category) || 0) + 1);

const projectCount = Object.keys(projects).length;
const urlLanguage = new URL(location.href).searchParams.get("lang");
function initialLanguage() {
  if (urlLanguage === "en" || urlLanguage === "zh") return urlLanguage;
  try { return localStorage.getItem("promptparady-language") === "en" ? "en" : "zh"; }
  catch { return "zh"; }
}
let language = initialLanguage();
const categorySlugs = {
  "完整游戏制作":"full-games","游戏素材与系统":"game-assets","工程制造":"engineering","图像设计":"image","动态影像":"motion",
  "音乐声音":"audio","三维空间":"spatial","文字出版":"publishing","科学数据":"science"
};
const initialCategory=new URL(location.href).searchParams.get("category");
const gameGroups = ["完整游戏制作","游戏素材与系统"];
let selected = initialCategory === "games" ? "games" : Object.keys(categorySlugs).find(group=>categorySlugs[group]===initialCategory)||"";
function chooseCategory(group){
  selected=group;
  const url=new URL(location.href);
  if(group) url.searchParams.set("category",categorySlugs[group]);
  else url.searchParams.delete("category");
  history.replaceState(null,"",url);
  renderGrid();
}
let visible = works.slice();
let activeReader = null;
let lastRandom = "";
const ui = () => interfaceText[language];
const isEnglish = () => language === "en";
const categoryName = group => isEnglish() ? englishCategories[group] : group;
const licenseName = value => value === "工作流专用许可" ? ui().customLicense : value;
const authorName = item => isEnglish() && englishAuthors[item.project] || projects[item.project].author;

function element(tag, className, value) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (value !== undefined) el.textContent = value;
  return el;
}

function localized(item) {
  if (!isEnglish()) return item;
  const [title, deck, evidence, process, promptLabels, resultLabels] = englishWorks[item.id];
  return {
    ...item, title, deck, evidence, process,
    prompts: item.prompts.map((link, i) => [promptLabels[i], link[1]]),
    results: item.results.map((link, i) => [resultLabels[i], link[1]])
  };
}

function sourceUrl(item, path) {
  if (path.startsWith("https://")) return path;
  const {repo, sha} = projects[item.project];
  if (path.startsWith("!")) return "https://raw.githubusercontent.com/" + repo + "/" + sha + "/" + path.slice(1);
  if (path.startsWith("~")) return "https://github.com/" + repo + "/tree/" + sha + "/" + path.slice(1);
  return "https://github.com/" + repo + "/blob/" + sha + "/" + path;
}

function anchor(title, href) {
  const a = element("a", "", title);
  a.href = href;
  return a;
}

function sourcePreview(item, inCard) {
  const image = element("img", inCard ? "" : "detail-media");
  image.alt = inCard ? "" : item.title;
  image.loading = inCard ? "lazy" : "eager";
  image.decoding = "async";
  if (inCard) image.addEventListener("load",()=>image.classList.add("ready"),{once:true});
  image.addEventListener("error",()=>image.remove(),{once:true});
  image.src = sourceUrl(item,inCard && item.thumbnail ? item.thumbnail : item.preview);
  return image;
}

function cover(item) {
  const art = element("div", "art");
  if (item.cover.startsWith("@")) {
    let [style, title, caption] = item.cover.slice(1).split("|");
    if (isEnglish() && item.id === "qwen") title = "Image / Edit";
    const plate = element("div", "plate " + style);
    plate.append(element("strong", "", title), element("small", "", caption));
    art.append(plate);
    if (item.preview) {
      art.classList.add("source-art");
      art.append(sourcePreview(item,true));
    }
  } else {
    const image = element("img");
    image.src = "assets/" + item.cover;
    image.alt = "";
    image.loading = "lazy";
    if (item.id === "estate") art.classList.add("contain");
    if (item.id === "editday") art.classList.add("portrait");
    art.append(image);
  }
  return art;
}

function card(original) {
  const item = localized(original);
  const project = projects[item.project];
  const article = element("article", "card");
  const copy = element("div", "card-body");
  const meta = element("div", "meta", categoryName(item.category));
  meta.append(element("span", "lic", licenseName(project.license)));
  const title = element("h3");
  const open = element("button", "card-button", item.title);
  open.type = "button";
  open.dataset.case = item.id;
  open.setAttribute("aria-label", ui().open + " · " + item.title);
  title.append(open);
  const foot = element("div", "card-foot", project.repo);
  foot.append(element("i"));
  copy.append(meta, title, element("p", "", item.deck), foot);
  article.append(cover(item), copy);
  return article;
}

function renderFilters() {
  const currentLicense = license.value;
  categories.replaceChildren();
  for (const [group,n] of [["", works.length], ...Object.keys(categorySlugs).filter(group=>groups.has(group)).map(group=>[group,groups.get(group)])]) {
    const button = element("button", "", group ? categoryName(group) : ui().all);
    button.type = "button";
    button.dataset.group = group;
    button.append(element("span", "", String(n)));
    button.addEventListener("click", () => chooseCategory(group));
    categories.append(button);
  }
  license.replaceChildren(new Option(ui().allLicenses, ""));
  for (const name of [...new Set(works.map(w => projects[w.project].license))].sort()) {
    license.add(new Option(licenseName(name), name));
  }
  license.value = currentLicense;
}

function renderGrid() {
  const words = search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  visible = works.filter(item => {
    const project = projects[item.project];
    const fields = [item.title, item.category, englishCategories[item.category], item.model, project.repo, project.author,
      englishAuthors[item.project] || "", item.deck, item.evidence, item.process, project.license,
      ...englishWorks[item.id].slice(0,4)].join(" ").toLocaleLowerCase();
    const inCategory = selected === "games" ? gameGroups.includes(item.category) : !selected || item.category === selected;
    return inCategory && (!license.value || project.license === license.value) && words.every(word => fields.includes(word));
  });
  for (const tab of categories.children) tab.setAttribute("aria-pressed", String(tab.dataset.group === selected));
  grid.replaceChildren(...visible.map(card));
  const allGames = selected === "games";
  const title = allGames ? ui().games : selected ? categoryName(selected) : ui().index;
  const count = allGames ? gameGroups.reduce((sum,g)=>sum+groups.get(g),0) : selected ? groups.get(selected) : works.length;
  select("#catalog-title").replaceChildren(document.createTextNode(title),element("span","",String(count)));
  select("#empty").hidden = visible.length > 0;
  select("#status").textContent = visible.length === works.length ? ui().stats(works.length, projectCount) : ui().matches(visible.length, works.length);
}

function renderStatic() {
  const t = ui();
  document.documentElement.lang = isEnglish() ? "en" : "zh-CN";
  document.title = t.title;
  select('meta[name="description"]').content = t.description;
  const labels = {
    ".skip":t.skip, ".brand-cn":t.name, "#catalog-nav":t.index, "#game-nav":isEnglish()?"Games":"游戏", ".mainnav [data-about]":t.notes, "#shuffle span":t.shuffle,
    "#games-heading":t.games, ".game-full p":t.fullGameIntro, ".game-assets p":t.gameAssetIntro,
    "#pool-entry":isEnglish()?"Browse the candidate pool":"打开候选池", "#empty h3":t.empty, "#empty p":t.emptyHelp, "#reset":t.reset,
    ".end>span":t.footer, ".end button":t.aboutButton
  };
  for (const [selector,value] of Object.entries(labels)) select(selector).textContent = value;
  select("#pool-entry").href="pool.html?lang="+language;
  select("#catalog-nav").href="?lang="+language+"#catalog";
  select("#game-nav").href="?lang="+language+"&category=games#catalog";
  select("#game-nav").setAttribute("aria-label",t.games);
  for (const [index,link] of [...document.querySelectorAll(".game-path")].entries()) {
    const group = gameGroups[index];
    link.href = "?lang="+language+"&category="+categorySlugs[group]+"#catalog";
    link.querySelector("h2").replaceChildren(document.createTextNode(categoryName(group)),element("span","path-count",String(groups.get(group))));
  }
  const landmarkLabels = {".bar .brand":t.home, ".mainnav":t.navigation, "#shuffle":t.shuffle, "#search":t.searchLabel,
    "#license":t.licenseLabel, "#categories":t.groupLabel, ".close":t.close};
  for (const [selector,value] of Object.entries(landmarkLabels)) select(selector).setAttribute("aria-label",value);
  search.placeholder=t.search;
  for (const toggle of document.querySelectorAll("[data-language]")) {
    toggle.textContent = isEnglish() ? "中文" : "EN";
    toggle.lang = isEnglish() ? "zh-CN" : "en";
    toggle.setAttribute("aria-label",isEnglish() ? "切换到中文" : "Switch to English");
    toggle.title = toggle.getAttribute("aria-label");
  }
  select("#catalog .kicker").textContent = isEnglish() ? "THE ARCHIVE" : "THE COLLECTION";
}

search.addEventListener("input",renderGrid);
license.addEventListener("change",renderGrid);
select("#reset").addEventListener("click",()=>{
  search.value = ""; license.value = ""; chooseCategory(""); search.focus();
});

function showReader(label, heading) {
  select("#reader-label").textContent=label;
  dialog.setAttribute("aria-label",heading);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
function heading(title) { body.append(element("h3","",title)); }

const comparisons = {
  mascot:[["mascot-hammock.jpg","吊床","Hammock"],["mascot-surf.jpg","冲浪","Surfing"]],
  editday:[["edit-before-night-flash.jpg","夜景底图","Nighttime input"],["edit-after-sunny-day.jpg","日景成片","Daylight output"]],
  pancake:[["pancake-before.webp","初稿","First pass"],["pancake.webp","编辑结果","Edited result"]],
  coffee:[["coffee.webp","英文原图","English original"],["coffee-es.webp","西文译图","Spanish edit"]]
};
function showMedia(item) {
  if (item.id === "valley") {
    const comparison = select("#valley-comparison").content.firstElementChild.cloneNode(true);
    const range = comparison.querySelector("input");
    const t = ui();
    comparison.querySelector("img:not(.sketch)").alt = t.valleyAlt;
    comparison.querySelector(".sketch").alt = t.sketchAlt;
    comparison.querySelector(".before").textContent = t.before;
    comparison.querySelector(".after").textContent = t.after;
    range.setAttribute("aria-label",t.range);
    function updateComparison() {
      comparison.style.setProperty("--reveal",range.value+"%");
      range.setAttribute("aria-valuetext",t.rangeValue+" "+range.value+"%");
    }
    range.addEventListener("input",updateComparison);
    updateComparison();
    body.append(comparison);
  } else if (comparisons[item.id]) {
    const pair = element("div","detail-pair");
    for (const [path,zh,en] of comparisons[item.id]) {
      const figure=element("figure"); const image=element("img");
      image.src="assets/"+path; image.alt=isEnglish()?en:zh;
      figure.append(image,element("figcaption","",image.alt)); pair.append(figure);
    }
    body.append(pair);
  } else if (item.preview) {
    const figure=element("figure","source-figure");
    const page=item.preview.startsWith("!") ? item.preview.slice(1) : item.preview;
    const caption=element("figcaption");
    caption.append(anchor((isEnglish() ? "Original media · " : "作者原件 · ")+authorName(item),sourceUrl(item,page)));
    figure.append(sourcePreview(item,false),caption);
    body.append(figure);
  } else if (!item.cover.startsWith("@")) {
    const img=element("img","detail-media");
    img.alt=item.title+" · "+ui().modalArt; img.src="assets/"+item.cover;
    body.append(img);
  }
}
function showSample(item) {
  const sample=promptSamples[item.id]; if(!sample) return;
  const box=element("details","sample");
  const intro=element("summary","",isEnglish()?englishWorks[item.id][6]:sample[0]);
  const pre=element("pre","",sample[1]);
  pre.lang=item.id==="qwen"?"zh-CN":"en";
  const copy=element("button","copy-prompt",ui().copy); copy.type="button";
  const feedback=element("span","copy-status"); feedback.setAttribute("role","status");
  copy.addEventListener("click",async()=>{
    try {
      await navigator.clipboard.writeText(sample[1]); feedback.textContent=ui().copied;
    } catch {
      const selection=window.getSelection(), r=document.createRange();
      r.selectNodeContents(pre); selection.removeAllRanges(); selection.addRange(r);
      feedback.textContent=ui().selected;
    }
  });
  box.append(intro,pre,copy,feedback);
  if (!promptTranslations[item.id]) {body.append(box);return;}
  const translation = element("details","translation");
  const translatedLanguage = item.id === "qwen" ? "en" : "zh-CN";
  const languageName = translatedLanguage === "en" ? (isEnglish() ? "English" : "英语") : (isEnglish() ? "Chinese" : "中文");
  const translationTitle = isEnglish() ? "Editorial translation · " : "本站译文 · ";
  const translated = element("pre","",promptTranslations[item.id]);
  translated.lang = translatedLanguage;
  translation.append(element("summary","",translationTitle + languageName),translated);
  box.append(translation); body.append(box);
}

function openCase(original) {
  activeReader=original.id;
  if (/^https?:$/.test(location.protocol) && location.hash!=="#case="+original.id) {
    const url=new URL(location.href);
    url.hash="case="+original.id;
    history.replaceState(null,"",url);
  }
  const item=localized(original), project=projects[item.project], t=ui();
  body.replaceChildren(element("div","kicker",categoryName(item.category)),element("h2","",item.title),
    element("p","readby",authorName(item)+" · "+item.model));
  showMedia(item);
  body.append(element("p","",item.evidence));
  const audioLink=item.results.find(([,path])=>/\.(?:mp3|wav|ogg)(?:[?#]|$)/i.test(path) && (path.startsWith("!") || (path.startsWith("https://") && !path.includes("/blob/"))));
  if (audioLink) {
    const player=element("audio","case-player"); player.controls=true; player.preload="none";
    player.src=sourceUrl(item,audioLink[1]); player.setAttribute("aria-label",item.title); body.append(player);
  }
  const proof=element("div","proof-links");
  for (const [label,path] of item.results) proof.append(anchor(label,sourceUrl(item,path)));
  body.append(proof); heading(t.production); body.append(element("p","",item.process)); showSample(item);
  heading(t.sourceTitle);
  const list=element("ul");
  for (const [label,path] of item.prompts) { const li=element("li");li.append(anchor(label,sourceUrl(item,path)));list.append(li); }
  body.append(list);
  const stamp=element("p","rights");
  stamp.append(t.source+" · ",anchor(project.repo,"https://github.com/"+project.repo+"/tree/"+project.sha)," · ",anchor(licenseName(project.license),sourceUrl(item,project.licenseFile)));
  stamp.append(" · " + t.lastCommit + " ",anchor(project.lastCommitDate,project.lastCommitUrl));
  body.append(stamp,element("p","subtle",t.rights));
  showReader(t.dossier,item.title);
}

function openAbout() {
  activeReader="about";
  const t=ui();
  body.replaceChildren(element("div","kicker","FIELD NOTES"),element("h2","",t.notes),element("p","",t.intro(works.length,projectCount)));
  heading(t.searchNotes);
  const discoveries=element("div","proof-links");
  discoveries.append(anchor(isEnglish()?"Browse the expanded pool":"浏览本轮候选池","pool.html?lang="+language),anchor(t.record,"search-record.json"));
  body.append(element("p","",t.discovery),discoveries);
  heading(t.acceptNotes);
  const criteria=element("ol");
  for (const rule of t.selection) criteria.append(element("li","",rule));
  body.append(criteria,element("p","",t.assessment));
  heading(t.artNotes);body.append(element("p","",t.previews));
  const fable=element("p","",t.fable+" ");
  fable.append(anchor(t.fableLink,"https://github.com/fengyiqicoder/awesome-fable-5.2/blob/6f7528559e3a24101b236e6a875673ecdbc6f816/README.md#license")," · ",anchor(isEnglish()?"Read the game review":"查看游戏逐项审阅","pool.html?lang="+language+"#fable"));body.append(fable);
  heading(t.credits);
  const credits=element("ul");
  for (const [key,p] of Object.entries(projects)) {
    const li=element("li");
    li.append(authorName({project:key})+" · ",anchor(p.repo,"https://github.com/"+p.repo+"/tree/"+p.sha)," · ",anchor(t.licenseText,sourceUrl({project:key},p.licenseFile)));
    credits.append(li);
  }
  body.append(credits);
  const extra=element("p","subtle");
  extra.append(t.extra+" · ",anchor(t.poem,"https://arxiv.org/pdf/2303.12712#page=5"),t.extraNote);body.append(extra);
  showReader(t.aboutLabel,t.notes);
}
function changeLanguage() {
  const scroll = dialog.scrollTop;
  const expanded = body.querySelector(".sample")?.open;
  language = isEnglish() ? "zh" : "en";
  try { localStorage.setItem("promptparady-language",language); } catch {}
  if (/^https?:$/.test(location.protocol)) {
    const url = new URL(location.href); url.searchParams.set("lang",language); history.replaceState(null,"",url);
  }
  renderStatic(); renderFilters(); renderGrid();
  if (dialog.open) {
    if (activeReader==="about") openAbout();
    else openCase(works.find(w=>w.id===activeReader));
    if (expanded && body.querySelector(".sample")) body.querySelector(".sample").open=true;
    dialog.scrollTop=scroll;
  }
}
document.addEventListener("click",event=>{
  const target=event.target.closest("[data-case],[data-about],[data-language]");
  if(!target) return;
  if(target.hasAttribute("data-language")) changeLanguage();
  else if(target.hasAttribute("data-about")) openAbout();
  else openCase(works.find(item=>item.id===target.dataset.case));
});
dialog.addEventListener("close",()=>{
  if (dialog.open) return;
  if(location.hash.startsWith("#case=")) history.replaceState(null,"",location.pathname+location.search+"#catalog");
  activeReader=null; for(const player of body.querySelectorAll("audio")) player.pause();
});
dialog.addEventListener("click",event=>{
  if(event.target!==dialog) return;
  const r=dialog.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
});
select("#shuffle").addEventListener("click",()=>{
  const pool=visible.length?visible:works;
  const choices=pool.filter(w=>pool.length===1||w.id!==lastRandom);
  const item=choices[Math.floor(Math.random()*choices.length)];
  lastRandom=item.id;openCase(item);
});
renderStatic(); renderFilters(); renderGrid();
function openLinkedCase(){
  if(!location.hash.startsWith("#case=")) return;
  const item=works.find(w=>w.id===location.hash.slice(6));
  if(item)openCase(item);
}
window.addEventListener("hashchange",openLinkedCase);
openLinkedCase();
