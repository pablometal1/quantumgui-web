/* The displayed order follows the course, independent of legacy URL numbering. */
function tutorialModules(fluent) {
  return fluent ? [
    ["rocket", "Primeros pasos", "Getting started"],
    ["rectangle-horizontal", "Controles de escritorio", "Desktop controls"],
    ["layers", "Pestañas y menús", "Tabs and menus"],
    ["panels-top-left", "Estado y diseño", "State and layout"],
    ["clipboard-list", "Formularios y validación", "Forms and validation"],
    ["image", "Productividad y dibujo", "Productivity and drawing"],
    ["chart-column", "Datos, SQL y gráficos", "Data, SQL and charts"],
    ["briefcase-business", "Aplicaciones empresariales", "Enterprise applications"]
  ] : [
    ["rocket", "Primeros pasos", "Getting started"],
    ["palette", "Temas y personalización", "Themes and customization"],
    ["clipboard-list", "Formularios y validación", "Forms and validation"],
    ["layers", "Navegación y menús", "Navigation and menus"],
    ["layout-grid", "Productividad", "Productivity"],
    ["chart-column", "Datos y gráficos", "Data and charts"],
    ["briefcase-business", "Arquitectura empresarial", "Enterprise architecture"],
    ["panels-top-left", "Docking y M3 Expressive", "Docking and M3 Expressive"]
  ];
}

function setupTutorials({main, sidebar, groups, search, filters, product, fluent, icon, label}) {
  const root = document.documentElement;
  root.classList.add("course");
  const modules = tutorialModules(fluent);
  const lessons = [...main.querySelectorAll(".api-section")];
  const pad = n => String(n).padStart(2, "0");
  const first = "#" + lessons[0].id;
  const sidebarLinks = [...sidebar.querySelectorAll(".sidebar-link")];
  const title = main.querySelector("h1");
  // The translation layer replaces bare h1 text. Keep rich labels inside a header.
  const intro = document.createElement("header");
  intro.className = "course-cover";
  title.replaceWith(intro);
  main.querySelector(".docs-lead").hidden = true;
  main.querySelector(".docs-stats").hidden = true;
  filters.hidden = true;
  intro.innerHTML = `
    <div class="ref-path">${icon("book-open")}${label("Tutoriales","Tutorials")} / <strong>${product}</strong></div>
    <h1>${label("Tutoriales de " + product, product + " tutorials")}</h1>
    <p class="ref-summary">${label(
      "Crea aplicaciones de escritorio con Python en " + lessons.length + " tutoriales agrupados en " + groups.length + " módulos.",
      "Build desktop apps with Python in " + lessons.length + " step-by-step tutorials across " + groups.length + " modules."
    )}</p>
    <div class="ref-intro">
      <div>
        <div class="course-kicker">Tutorial 01 · ${label("Principiante","Beginner")}</div>
        <h2>${label("Tu primera ventana","Your first window")}</h2>
        <p>${fluent ? label("Crea una ventana con efecto Mica y añade un interruptor para cambiar el tema.","Create a Mica window and add a switch to change the theme.") : label("Crea una ventana de escritorio y añade tus primeros controles con Python.","Create a desktop window and add your first controls with Python.")}</p>
        <a href="${first}">${label("Comenzar","Get started")} ${icon("arrow-right")}</a>
      </div>
      <div class="course-window">
        <div class="course-bar"><i></i><i></i><i></i>${label("Mi primera app","My first app")}</div>
        <strong>${fluent ? label("Bienvenido a Fluent 2","Welcome to Fluent 2") : label("¡Hola, QuantumGUI!","Hello, QuantumGUI!")}</strong>
        ${fluent ? '<label class="course-mode"><input type="checkbox" role="switch">' + label("Modo oscuro","Dark mode") + '</label>' : '<a href="' + first + '">' + label("Empezar","Start") + '</a>'}
      </div>
    </div>
    <div class="ref-heading" id="modules"><h2>${label("Explorar módulos","Browse modules")}</h2>
      <button aria-expanded="false">${label("Ver todos","Show all")}${icon("chevron-down")}</button>
    </div>
    <div class="course-grid"></div>
    <p class="course-empty" role="status" hidden>${label("No hay tutoriales que coincidan con tu búsqueda.","No tutorials match your search.")}</p>`;
  const grid = intro.querySelector(".course-grid");
  const expand = intro.querySelector(".ref-heading button");
  const cards = [];
  const links = new Map();
  const banners = main.querySelectorAll(".api-category-banner");
  groups.forEach((group,i) => {
    const [symbol,es,en] = modules[i];
    const moduleLinks = group.querySelectorAll(".sidebar-link");
    const number = pad(i+1);
    const module = document.createElement("details");
    module.innerHTML = `
      <summary>${icon(symbol)}
        <span><small>${label("Módulo","Module")} ${number}</small><strong>${label(es,en)}</strong></span>
        <span class="course-count"><b>${moduleLinks.length}</b> ${label("lecciones","lessons")}</span>
        ${icon("chevron-down")}
      </summary>
      <div class="course-directory"></div>`;
    const directory = module.querySelector(".course-directory");
    moduleLinks.forEach(link => {
      const anchor = document.createElement("a");
      anchor.href = link.hash;
      links.set(link.hash, anchor);
      directory.append(anchor);
    });
    grid.append(module);
    cards.push(module);
    module.addEventListener("toggle", updateExpansion);
    const heading = banners[i].querySelector("h2");
    heading.outerHTML = '<div class="course-module-name">' + label("Módulo " + number + " · " + es, "Module " + number + " · " + en) + '</div>';
  });

  function updateExpansion() {
    const expanded = cards.every(card => card.hidden || card.open);
    expand.setAttribute("aria-expanded", String(expanded));
    const text = expand.querySelector("span");
    text.dataset.es = expanded ? "Contraer todos" : "Ver todos";
    text.dataset.en = expanded ? "Collapse all" : "Show all";
    text.textContent = text.dataset[root.lang] || text.dataset.es;
  }
  expand.onclick = () => {
    const open = expand.getAttribute("aria-expanded") !== "true";
    cards.forEach(card => card.open = open);
    updateExpansion();
  };

  function visibleLesson(index, step) {
    for (let i = index + step; i >= 0 && i < lessons.length; i += step) {
      if (lessons[i].style.display !== "none") return lessons[i];
    }
  }
  lessons.forEach((section,i) => {
    const header = section.querySelector(".api-section-header");
    const heading = header.querySelector("h2");
    const link = sidebarLinks.find(a => a.hash === "#" + section.id);
    const moduleIndex = groups.indexOf(link.closest("details"));
    const item = links.get("#" + section.id);
    const synchronizeTitle = () => {
      const name = heading.textContent.replace(/^\d+[a-z]?\.\s*/i,"");
      const numbered = (i+1) + ". " + name;
      if (heading.textContent !== numbered) heading.textContent = numbered;
      if (link.textContent !== numbered) link.textContent = numbered;
      item.textContent = numbered;
    };
    synchronizeTitle();
    const observer = new MutationObserver(synchronizeTitle);
    observer.observe(heading, {childList:true});
    observer.observe(link, {childList:true});
    header.insertAdjacentHTML("beforebegin", `<div class="course-meta">
      <a href="#modules">${label("Módulo","Module")} ${pad(moduleIndex + 1)}</a>
      ${icon("chevron-right")} Tutorial ${pad(i+1)} / ${lessons.length}</div>`);
    const shortcuts = document.createElement("div");
    shortcuts.className = "ref-jumps";
    for (const [selector,es,en] of [
      [".tut-steps","Paso a paso","Steps"], [".preview-card","Vista previa","Preview"],
      [".ref-table","Parámetros","Parameters"], [".code-wrap","Código Python","Python code"]
    ]) {
      const target = section.querySelector(selector);
      if (!target) continue;
      const button = document.createElement("button");
      button.innerHTML = label(es,en);
      button.onclick = () => {
        target.tabIndex = -1;
        target.scrollIntoView();
        target.focus({preventScroll:true});
      };
      shortcuts.append(button);
    }
    header.after(shortcuts);
    section.insertAdjacentHTML("beforeend", `<nav class="lesson-nav">
      <a class="prev">${icon("arrow-left")}${label("Anterior","Previous")}</a>
      <a href="#modules">${icon("layout-grid")}${label("Módulos","Modules")}</a>
      <a class="next">${label("Siguiente","Next")}${icon("arrow-right")}</a>
    </nav>`);
  });
  function refreshNavigation() {
    lessons.forEach((section,i) => {
      for (const [selector,step] of [[".prev",-1],[".next",1]]) {
        const anchor = section.querySelector(".lesson-nav " + selector);
        const target = visibleLesson(i,step);
        anchor.hidden = !target;
        if (target) anchor.href = "#" + target.id;
      }
    });
  }
  refreshNavigation();
  const empty = sidebar.appendChild(document.createElement("p"));
  empty.className = "ref-empty";
  empty.hidden = true;
  empty.innerHTML = label("Sin resultados. Prueba otro término.","No results. Try another term.");
  // app.js filters the original sections and sidebar synchronously.
  search.addEventListener("input", () => queueMicrotask(() => {
    const filtering = Boolean(search.value.trim());
    cards.forEach((card,i) => {
      const matches = [...groups[i].querySelectorAll(".sidebar-link")].filter(link => {
        const show = link.style.display !== "none";
        links.get(link.hash).hidden = !show;
        return show;
      });
      card.hidden = matches.length === 0;
      card.open = filtering && !card.hidden;
      const count = card.querySelector(".course-count");
      count.querySelector("b").textContent = matches.length;
      const noun = count.querySelector("span");
      noun.dataset.es = matches.length === 1 ? "lección" : "lecciones";
      noun.dataset.en = matches.length === 1 ? "lesson" : "lessons";
      noun.textContent = noun.dataset[root.lang] || noun.dataset.es;
    });
    empty.hidden = intro.querySelector(".course-empty").hidden = !cards.every(card => card.hidden);
    expand.hidden = !empty.hidden;
    updateExpansion();
    refreshNavigation();
  }));
  function clearFilter() {
    if (!search.value) return;
    search.value = "";
    search.dispatchEvent(new Event("input"));
  }
  intro.querySelectorAll(".ref-intro a").forEach(anchor => anchor.addEventListener("click", clearFilter));
  window.addEventListener("hashchange", () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.style.display === "none") clearFilter();
  });

  // The shared shell inserts the mobile toggle in its document listener.
  window.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector("#docToggle span[data-en]");
    if (!toggle) return;
    toggle.dataset.en = "Tutorial index";
    toggle.dataset.es = "Índice de tutoriales";
    toggle.textContent = toggle.dataset[root.lang];
  });
}
