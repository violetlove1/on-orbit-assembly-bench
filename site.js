// 1. 语言选择。分享链接中的 lang 优先于本机偏好，首次访问默认展示中文。
const interfaceText = {
  skip: bilingual("跳至正文", "Skip to content"),
  main: bilingual("主导航", "Main navigation"),
  language: bilingual("页面语言", "Page language"),
  overview: bilingual("概览", "Overview"),
  scenes: bilingual("场景", "Scenes"),
  projects: bilingual("工作项", "Work items"),
  explore: bilingual("浏览工作项", "Explore work items"),
  sceneTitle: bilingual("装配与行走场景", "Assembly and locomotion scenes"),
  catalogTitle: bilingual("研究工作项", "Research work items"),
  top: bilingual("返回顶部", "Back to top"),
  detail: bilingual("查看研究详情", "View project"),
  viewResults: bilingual("查看结果", "View results"),
  notFound: bilingual("未找到该工作项", "Work item not found"),
  allProjects: bilingual("全部工作项", "All work items"),
  contents: bilingual("本页目录", "On this page"),
  abstract: bilingual("摘要", "Abstract"),
  method: bilingual("方法", "Method"),
  experiment: bilingual("仿真实验", "Experiments"),
  demoViews: bilingual("实验视图", "Experiment views"),
  videoUnavailable: bilingual("视频暂时无法播放，以下为对应的论文图。", "The video could not be played. The corresponding manuscript figure is shown below."),
  results: bilingual("结果", "Results"),
  home: bilingual("首页", "home")
};
const preferenceKey = "rcir-assembly-language";
function initialLanguage() {
  const requested = new URLSearchParams(location.search).get("lang");
  if (requested === "en" || requested === "zh") return requested;
  try {
    return localStorage.getItem(preferenceKey) === "en" ? "en" : "zh";
  } catch {
    return "zh";
  }
}

// 只有双语字段需要按语言取值。共享的文件路径、作者署名和数值按原样传递。
function localize(value, lang) {
  if (Array.isArray(value)) return value.map(entry => localize(entry, lang));
  if (value === null || typeof value !== "object") return value;
  if ("en" in value && "zh" in value) return value[lang];
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localize(item, lang)]));
}

let language = initialLanguage();
let content;
let labels;

// 根据配置生成文本节点，路径保持相对以兼容 GitHub Pages 的仓库子目录。
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function link(label, href, className) {
  const node = element("a", label, className);
  node.href = href;
  return node;
}

// 首页卡片和详情页共用工作项的资源地址，只展示已填写的链接。
function appendResourceLinks(container, resources) {
  for (const resource of resources ?? []) {
    if (resource.url?.trim()) container.append(link(resource.label, resource.url.trim(), "paper-action external"));
  }
}

function picture(src, alt) {
  const img = element("img");
  img.src = src;
  img.alt = alt;
  return img;
}

// 2. 首页目录。每个工作项以唯一 id 对应详情页，卡片数量从配置中读取。
function projectCard(item) {
  const url = "project.html?id=" + encodeURIComponent(item.id);
  const card = element("article", undefined, "card");
  const cover = link("", url, "cover");
  cover.append(picture(item.cover, item.coverAlt));
  cover.setAttribute("aria-label", item.name);
  const body = element("div", undefined, "card-body");
  const title = element("h3");
  title.append(link(item.name, url));
  const tags = element("div", undefined, "tags");
  for (const topic of item.topics) tags.append(element("span", topic));
  const actions = element("div", undefined, "card-actions");
  actions.append(item.results ? link(labels.viewResults, url + "#results", "text-link") : link(labels.detail, url, "text-link"));
  appendResourceLinks(actions, item.links);
  body.append(element("p", item.type, "kicker"), title, element("p", item.summary, "summary"),
    tags, actions);
  card.append(cover, body);
  return card;
}

// 封面场景切换。切走时停止当前视频，点击播放后才加载完整录像。
function renderScenes() {
  const list = document.querySelector("#scene-list");
  const media = document.querySelector("#scene-media");
  const previousIndex = Array.from(list.children).findIndex(button => button.getAttribute("aria-pressed") === "true");
  list.replaceChildren();
  function select(scene, selected) {
    const currentPlayer = media.querySelector("video");
    if (scene.video && currentPlayer?.getAttribute("src") === scene.video) {
      currentPlayer.setAttribute("aria-label", scene.name);
    } else if (scene.video) {
      currentPlayer?.pause();
      const player = element("video");
      player.controls = true;
      player.playsInline = true;
      player.preload = "none";
      player.poster = scene.poster;
      player.src = scene.video;
      player.setAttribute("aria-label", scene.name);
      media.replaceChildren(player);
    } else {
      currentPlayer?.pause();
      media.replaceChildren(picture(scene.poster, scene.alt));
    }
    document.querySelector("#scene-caption").textContent = scene.caption;
    for (const choice of list.children) choice.setAttribute("aria-pressed", String(choice === selected));
  }
  for (const scene of content.scenes) {
    const button = element("button", undefined, "scene-choice");
    button.type = "button";
    button.setAttribute("aria-controls", "scene-media");
    const thumb = element("span", undefined, "thumb");
    thumb.append(picture(scene.poster, ""));
    if (scene.video) thumb.classList.add("film");
    const label = element("span", undefined, "choice-label");
    label.append(element("strong", scene.name), element("small", scene.kind));
    button.append(thumb, label);
    button.addEventListener("click", () => select(scene, button));
    list.append(button);
  }
  const index = Math.max(previousIndex, 0);
  if (list.children[index]) select(content.scenes[index], list.children[index]);
  else document.querySelector("#scenes").hidden = true;
}

function renderHome() {
  document.title = content.name;
  document.querySelector('meta[name="description"]').content = content.description;
  const title = document.querySelector("#benchmark-title");
  if (language === "en") {
    const words = content.name.split(" ");
    const lastWord = words.pop();
    title.replaceChildren(words.join(" ") + " ", element("em", lastWord));
  } else {
    title.textContent = content.name;
  }
  document.querySelector("#description").textContent = content.description;
  renderScenes();
  const total = content.projects.length;
  document.querySelector("#count").textContent = language === "zh" ? total + " 个工作项" : total + (total === 1 ? " project" : " projects");
  document.querySelector("#cards").replaceChildren(...content.projects.map(projectCard));
}

// 3. 论文图表。保留完整图像，点击可查看较大版本。
function paperFigure(data, eager = false) {
  const figure = element("figure");
  const full = link("", data.src);
  const img = picture(data.src, data.alt);
  img.loading = eager ? "eager" : "lazy";
  if (data.width && data.height) {
    img.width = data.width;
    img.height = data.height;
  }
  full.append(img);
  figure.append(full, element("figcaption", data.caption));
  return figure;
}

function resultsTable(data) {
  const container = element("div", undefined, "table-wrap");
  const table = element("table");
  table.append(element("caption", data.caption));
  const head = table.createTHead().insertRow();
  for (const label of data.columns) {
    const th = element("th", label);
    th.scope = "col";
    head.append(th);
  }
  const body = table.createTBody();
  for (const values of data.rows) {
    const row = body.insertRow();
    for (const value of values) row.insertCell().textContent = value;
  }
  container.append(table);
  return container;
}

// 4. 实验视图。只有配置视频的实验才创建播放器；解码或加载失败时显示该实验原图。
function demoFigure(demo) {
  if (!demo.video) return paperFigure(demo);
  const figure = element("figure");
  const player = element("video");
  player.controls = true;
  player.playsInline = true;
  player.preload = "none";
  player.poster = demo.src;
  player.setAttribute("aria-label", demo.name);
  player.addEventListener("error", () => {
    const fallback = paperFigure(demo);
    fallback.prepend(element("p", labels.videoUnavailable, "media-status"));
    figure.replaceWith(fallback);
  }, { once: true });
  player.src = demo.video;
  figure.append(player, element("figcaption", demo.caption));
  return figure;
}

function experimentViews(demos, previousIndex) {
  const panel = element("div", undefined, "experiment-views");
  const controls = element("div", undefined, "experiment-choices");
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", labels.demoViews);
  const stage = element("div", undefined, "experiment-stage");
  stage.id = "evaluation-view";

  function show(index) {
    stage.querySelector("video")?.pause();
    stage.replaceChildren(demoFigure(demos[index]));
    panel.dataset.selected = index;
    Array.from(controls.children).forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
  }
  demos.forEach((demo, i) => {
    const button = element("button", demo.name);
    button.type = "button";
    button.setAttribute("aria-controls", stage.id);
    button.addEventListener("click", () => {
      if (Number(panel.dataset.selected) !== i) show(i);
    });
    controls.append(button);
  });
  panel.append(controls, stage);
  show(demos[previousIndex] ? previousIndex : 0);
  return panel;
}

// 5. 论文项目页。资源入口跟随真实地址，题头导航与单栏正文共用章节锚点。
function renderProject() {
  const id = new URLSearchParams(location.search).get("id");
  const item = content.projects.find(project => project.id === id);
  const main = document.querySelector("main");
  if (!item) {
    main.className = "wrap catalog";
    document.title = labels.notFound + " · " + content.name;
    main.replaceChildren(element("h1", labels.notFound), link(labels.explore, "index.html#work-items", "text-link"));
    return;
  }
  document.title = item.title + " · " + content.name;
  const heading = element("div", undefined, "paper-head");
  const lead = element("div", undefined, "wrap");
  lead.append(link(labels.allProjects, "index.html#work-items", "back"),
    element("h1", item.title),
    element("p", item.authors.join(" · "), "authors"), element("p", item.affiliation, "affiliation"));
  const nav = element("nav", undefined, "paper-actions");
  nav.setAttribute("aria-label", labels.contents);
  appendResourceLinks(nav, item.links);
  const previousView = Number(main.querySelector(".experiment-views")?.dataset.selected ?? 0);
  const article = element("article", undefined, "wrap paper-layout");
  for (const key of ["abstract", "method", "experiment", "results"]) {
    const demos = key === "experiment" ? item.demos : null;
    if (!item[key] && !demos?.length) continue;
    const section = element("section");
    section.id = key === "experiment" ? "evaluation" : key;
    nav.append(link(labels[key], "#" + section.id, "paper-action"));
    const sectionTitle = element("h2", labels[key]);
    // 保留旧版 #experiment 链接，同时支持直接分享 #evaluation。
    if (key === "experiment") sectionTitle.id = "experiment";
    section.append(sectionTitle);
    if (item[key]) section.append(element("p", item[key], "paper-copy"));
    if (demos?.length) section.append(experimentViews(demos, previousView));
    if (key === "results" && item.table) section.append(resultsTable(item.table));
    if (item[key + "Figure"]) section.append(paperFigure(item[key + "Figure"]));
    article.append(section);
  }
  lead.append(nav);
  if (item.teaserFigure) lead.append(paperFigure(item.teaserFigure, true));
  heading.append(lead);
  main.replaceChildren(heading, article);
}

// 6. 共用机构标识。徽标留有固定版位，未设置图片时显示中心简称。
function renderInstitution() {
  const info = content.institution;
  const brand = document.querySelector("[data-institution]");
  const mark = element("span", info.shortName, "logo-slot");
  if (info.logo) {
    const logo = picture(info.logo, info.shortName + " · " + info.center);
    logo.addEventListener("error", () => logo.remove());
    mark.append(logo);
  }
  const identity = element("span", undefined, "identity");
  const campus = language === "zh" ? info.university + info.school : info.school + " · " + info.university;
  if (language === "zh") identity.append(element("strong", campus), element("small", info.center));
  else identity.append(element("strong", info.school), element("small", info.university));
  brand.setAttribute("aria-label", info.shortName + " · " + content.name + " " + labels.home);
  brand.replaceChildren(mark, identity);
  const credit = document.querySelector("[data-credit]");
  credit.replaceChildren(element("strong", info.center), element("span", campus));
}

function renderPage() {
  content = localize(benchmark, language);
  labels = localize(interfaceText, language);
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  for (const node of document.querySelectorAll("[data-label]")) node.textContent = labels[node.dataset.label];
  document.querySelector("[data-main-nav]").setAttribute("aria-label", labels.main);
  document.querySelector("[data-language-switch]").setAttribute("aria-label", labels.language);
  for (const button of document.querySelectorAll("[data-lang]")) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  }
  renderInstitution();
  if (document.querySelector("#cards")) renderHome();
  else renderProject();

  // 本地双击时各 HTML 页的存储可能隔离，跨页链接显式携带语言并保留项目 id 和锚点。
  for (const anchor of document.querySelectorAll('a[href^="index.html"], a[href^="project.html"]')) {
    const target = new URL(anchor.href);
    target.searchParams.set("lang", language);
    anchor.setAttribute("href", target.pathname.split("/").pop() + target.search + target.hash);
  }
}

for (const button of document.querySelectorAll("[data-lang]")) {
  button.addEventListener("click", () => {
    if (language === button.dataset.lang) return;
    language = button.dataset.lang;
    try {
      localStorage.setItem(preferenceKey, language);
    } catch {
      // 禁用本地存储时，仍可通过页面链接传递所选语言。
    }
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    try {
      history.replaceState(null, "", url);
    } catch {
      location.replace(url);
      return;
    }
    renderPage();
  });
}
renderPage();
