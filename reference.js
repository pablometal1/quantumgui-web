/* Enhance the generated HTML without changing component anchors or search indexes. */
(() => {
  const root = document.documentElement;
  const prefix = root.dataset.siteRoot || "";
  const fluent = root.dataset.product === "fluent2";
  const product = fluent ? "Fluent 2" : "Material 3";
  const tutorials = !!document.querySelector(".tut-steps");
  const page = tutorials ? "tutorials.html" : "docs.html";
  const home = prefix + (fluent ? "fluent-" : "") + page;
  const sidebar = document.querySelector(".docs-sidebar");
  const main = document.querySelector(".docs-main");
  const filters = main.querySelector(".api-cat-filters");
  const search = sidebar.querySelector("#apiSearch");
  const icon = name => `<svg class="qi" aria-hidden="true"><use href="${prefix}assets/ui.svg?v=3#${name}"/></svg>`;
  const label = (es, en) => `<span data-en="${en}">${es}</span>`;
  const categories = tutorials ? tutorialModules(fluent) : [
    ["palette", "Fundamentos y tema", "Foundations and theme"],
    ["panels-top-left", "Ventanas y diseño", "Windows and layout"],
    ["rectangle-horizontal", "Botones", "Buttons"],
    ["compass", "Navegación", "Navigation"],
    ["type", "Texto y formularios", "Text and forms"],
    ["square-check", "Selección", "Selection"],
    ["image", "Multimedia y dibujo", "Media and drawing"],
    ["message-square", "Diálogos y menús", "Dialogs and menus"],
    ["bell", "Avisos y estado", "Notifications and status"],
    ["table-2", "Tablas y listas", "Tables and lists"],
    ["chart-column", "Gráficos y datos", "Charts and analytics"],
    ["briefcase-business", "Productividad", "Productivity"],
    ["shield-check", "Seguridad y exportación", "Security and export"]
  ];
  const groups = [...sidebar.querySelectorAll(".sidebar-group")];
  const ui = new Map();
  groups.forEach((group,i) => {
    const title = group.querySelector("summary");
    const name = group.dataset.group || title.firstChild.textContent.trim();
    const count = group.querySelector(".sidebar-count").textContent;
    const [symbol,es,en] = categories[i] || ["layers",name,name];
    const titleHTML = icon(symbol) + label(es,en);
    ui.set(name, {titleHTML, count, group});
    title.innerHTML = titleHTML + '<span class="sidebar-count">' + count + '</span>' + icon("chevron-down");
    if (filters && !location.hash) group.open = false;
  });

  root.classList.add("reference");
  const docLink = document.querySelector(`#siteNav a[href="${prefix}${page}"]`);
  docLink.classList.add("active");
  document.querySelector(".nav-drop-btn").classList.remove("active");
  if (filters) docLink.setAttribute("aria-current", "page");
  sidebar.insertAdjacentHTML("afterbegin", `
    <nav class="ref-switch" aria-label="${tutorials ? 'Tutoriales' : 'API'}">
      <a href="${prefix}${page}" ${fluent ? "" : 'aria-current="true"'}>Material 3</a>
      <a href="${prefix}fluent-${page}" ${fluent ? 'aria-current="true"' : ""}>Fluent 2</a>
    </nav>`);
  const actions = sidebar.querySelector(".sidebar-actions");
  actions.insertAdjacentHTML("beforebegin", `<a class="ref-home" href="${home}">${icon("house")}${label("Inicio","Overview")}</a>`);
  sidebar.append(actions);
  if (search) {
    search.placeholder = tutorials ? "Filtrar tutoriales…" : "Filtrar componentes…";
    search.setAttribute("aria-label", tutorials ? "Filtrar tutoriales / Filter tutorials" : "Filtrar componentes / Filter components");
    const box = document.createElement("div");
    box.className = "ref-search";
    box.innerHTML = icon("search");
    search.before(box);
    box.append(search);
  }

  // Keep translations attached to the original child nodes.
  main.querySelectorAll(".api-guide-box").forEach(box => {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const heading = box.querySelector(".api-guide-label");
    if (!heading) return;
    summary.append(heading);
    summary.insertAdjacentHTML("beforeend", icon("chevron-down"));
    details.append(summary,...box.childNodes);
    box.append(details);
  });
  const compactTables = matchMedia("(max-width: 680px)");
  const tables = main.querySelectorAll(".param-table");
  function updateColumnLabels() {
    if (!compactTables.matches) return;
    tables.forEach(table => {
      const headers = Array.from(table.querySelectorAll("thead th"), th => th.textContent);
      if (!headers.length) return;
      table.classList.add("ref-stack");
      table.querySelectorAll("tbody tr").forEach(row => {
        Array.from(row.cells).forEach((cell,i) => { cell.dataset.column = headers[i] || ""; });
      });
    });
  }
  compactTables.addEventListener("change", updateColumnLabels);
  new MutationObserver(updateColumnLabels).observe(root, {attributes:true, attributeFilter:["lang"]});
  document.addEventListener("DOMContentLoaded", () => queueMicrotask(updateColumnLabels));
  tables.forEach(table => {
    const frame = document.createElement("div");
    frame.className = "ref-table";
    frame.tabIndex = 0;
    table.before(frame);
    frame.append(table);
  });
  if (tutorials) {
    setupTutorials({main, sidebar, groups, search, filters, product, fluent, icon, label});
    return;
  }

  // Keep jumps local so the current component URL can still be shared.
  if (filters) main.querySelectorAll(".api-section").forEach(section => {
    const nav = document.createElement("div");
    nav.className = "ref-jumps";
    for (const [selector,es,en] of [
      [".ref-table","Parámetros","Parameters"],
      [".api-instance-box","Propiedades y métodos","Properties and methods"],
      [".code-wrap","Ejemplo Python","Python example"]
    ]) {
      const target = section.querySelector(selector);
      if (!target) continue;
      const jump = document.createElement("button");
      jump.innerHTML = label(es,en);
      jump.onclick = () => {
        target.scrollIntoView();
        if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
        target.focus({preventScroll:true});
      };
      nav.append(jump);
    }
    if (nav.children.length) section.querySelector(".api-section-header").after(nav);
  });
  if (!filters) {
    const current = sidebar.querySelector(".sidebar-link.active");
    if (current) current.closest("details").open = true;
    return;
  }

  const pkg = fluent ? "quantumgui_fluent" : "quantumgui";
  const tutorial = fluent ? "fluent-tutorials.html#ft1-primera-ventana-mica" : "tutorials.html#t01-primera-ventana";
  const example = `from ${pkg} import ui

win = ui.window("QuantumGUI")
with win:
    ui.text("¡Hola, mundo!")
ui.run(win)`;
  const total = main.querySelector(".docs-stat-pill strong").textContent;
  const header = main.querySelector(".api-section-header");
  header.querySelector("h1").textContent = product;
  header.insertAdjacentHTML("beforebegin", `<div class="ref-path">${icon("book-open")}${label("Documentación","Documentation")} / <strong>${product}</strong></div>`);
  main.querySelector(".docs-lead").hidden = true;
  const stats = main.querySelector(".docs-stats");
  stats.hidden = true;
  stats.insertAdjacentHTML("afterend", `
    <p class="ref-summary">${label(
      "Referencia de la API de QuantumGUI con " + total + " componentes, parámetros y ejemplos en Python.",
      "QuantumGUI API reference with " + total + " components, parameters and Python examples."
    )}</p>
    <div class="ref-intro">
      <div><h2>${label("Tu primera ventana","Your first window")}</h2>
        <p>${label("Crea una aplicación de escritorio con Python y ","Build a desktop app with Python and ")}${product}.</p>
        <a href="${tutorial}">${label("Ver tutorial","View tutorial")} ${icon("arrow-right")}</a>
      </div>
      <div class="code-card ref-sample">
        <div><i></i><i></i><i></i>app.py<button aria-label="Copiar código / Copy code">${icon("copy")}</button></div>
        <pre><code></code></pre>
      </div>
    </div>
    <div class="ref-heading"><h2>${label("Explorar por categoría","Browse categories")}</h2>
      <button type="button">${label("Ver todo","View all")} ${icon("arrow-right")}</button>
    </div>
    <div class="ref-categories"></div>
    <div class="ref-results" hidden><span role="status"></span><button>${label("Borrar filtros","Clear filters")}</button></div>`);
  main.querySelector(".ref-sample code").textContent = example;
  main.querySelector(".ref-sample button").dataset.copy = example;
  const grid = main.querySelector(".ref-categories");
  const results = main.querySelector(".ref-results");
  const all = filters.querySelector('[data-cat-filter="all"]');
  filters.hidden = true;
  const reset = () => {
    empty.hidden = true;
    search.value = "";
    all.click();
    grid.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed","false"));
    results.hidden = true;
  };
  function showCount() {
    const n = [...main.querySelectorAll(".api-section")].filter(s => s.style.display !== "none").length;
    results.hidden = false;
    results.firstElementChild.textContent = root.lang === "en" ? n + " results" : "Resultados: " + n;
  }
  for (const chip of filters.querySelectorAll("[data-cat-filter]")) {
    const category = ui.get(chip.dataset.catFilter);
    if (!category) continue;
    const button = document.createElement("button");
    button.setAttribute("aria-pressed","false");
    button.innerHTML = category.titleHTML + "<small>" + category.count + " " + label("componentes","components") + "</small>" + icon("arrow-right");
    button.onclick = () => {
      reset();
      chip.click();
      button.setAttribute("aria-pressed","true");
      showCount();
      results.scrollIntoView();
    };
    grid.append(button);
  }
  main.querySelector(".ref-heading button").onclick = () => {
    reset();
    main.querySelector(".api-category-banner").scrollIntoView();
  };
  results.querySelector("button").onclick = () => {
    reset();
    main.querySelector(".ref-heading").scrollIntoView();
  };
  const empty = document.createElement("p");
  empty.className = "ref-empty";
  empty.setAttribute("role", "status");
  empty.innerHTML = label("Sin resultados. Prueba otro término.", "No results. Try a different term.");
  empty.hidden = true;
  actions.before(empty);
  search.addEventListener("input", () => queueMicrotask(() => {
    empty.hidden = groups.some(group => group.style.display !== "none");
    if (search.value || !all.classList.contains("selected")) showCount();
    else results.hidden = true;
  }));
  window.addEventListener("hashchange", () => {
    if (!results.hidden) reset();
  });
  const langObserver = new MutationObserver(() => {
    if (!results.hidden) showCount();
  });
  langObserver.observe(root, {attributes:true, attributeFilter:["lang"]});
})();
