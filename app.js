/* QuantumGUI Website — M3 Dynamic Theme, Copy, and Docs Search */

(function () {
  const root = document.documentElement;
  const savedMode = localStorage.getItem("qgui_mode") || "light";
  const savedSeed = localStorage.getItem("qgui_seed") || "violet";

  function applyTheme(mode, seed) {
    root.setAttribute("data-mode", mode);
    root.setAttribute("data-seed", seed);
    localStorage.setItem("qgui_mode", mode);
    localStorage.setItem("qgui_seed", seed);

    const modeBtn = document.getElementById("modeToggle");
    if (modeBtn) {
      const isEn = (window.__qguiLang || localStorage.getItem("qgui_lang")) === "en";

      modeBtn.title = isEn
        ? (mode === "dark" ? "Switch to light mode" : "Switch to dark mode")
        : (mode === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
      modeBtn.setAttribute("aria-label", modeBtn.title);
    }

    document.querySelectorAll(".seed-dot").forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.seed === seed);
    });

    // Conditional loading of Light/Dark @2x WebP screenshots: only activate src for the current theme
    syncThemePreviewImages(mode);
  }

  function syncThemePreviewImages(mode) {
    const activeClass = mode === "dark" ? ".preview-img-dark" : ".preview-img-light";
    document.querySelectorAll(activeClass + "[data-src]").forEach((img) => {
      if (!img.getAttribute("src")) {
        img.setAttribute("src", img.getAttribute("data-src"));
      }
    });
  }

  applyTheme(savedMode, savedSeed);

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(
      localStorage.getItem("qgui_mode") || "light",
      localStorage.getItem("qgui_seed") || "violet"
    );

    const modeBtn = document.getElementById("modeToggle");
    if (modeBtn) {
      modeBtn.addEventListener("click", () => {
        const next = root.getAttribute("data-mode") === "dark" ? "light" : "dark";
        applyTheme(next, root.getAttribute("data-seed") || "violet");
      });
    }

    document.querySelectorAll(".seed-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        applyTheme(root.getAttribute("data-mode") || "light", dot.dataset.seed);
      });
    });

    // Copy buttons
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const text = btn.getAttribute("data-copy");
        try {
          await navigator.clipboard.writeText(text);
          if (btn.disabled) return;
          const prev = Array.from(btn.childNodes);
          btn.disabled = true;
          btn.textContent = window.__qguiLang === "en" ? "Copied ✓" : "Copiado ✓";
          setTimeout(() => { btn.replaceChildren(...prev); btn.disabled = false; }, 1500);
        } catch {
          btn.textContent = "Error";
        }
      });
    });

    const menu = document.querySelector("#siteNav");
    const toggle = document.querySelector("#navToggle");
    const more = document.querySelector(".nav-drop-btn");
    const sidebar = document.querySelector(".docs-sidebar");
    const index = document.createElement("button");
    index.id = "docToggle";
    index.innerHTML = '<span aria-hidden="true">☰</span><span data-en="Documentation index">Índice de documentación</span>';
    if (sidebar) {
      sidebar.before(index);
      sidebar.id ||= "docsIndex";
      index.setAttribute("aria-controls", sidebar.id);
    }
    const controls = [[toggle, menu], [more, more?.parentElement], [index, sidebar]];
    function expand(btn, panel, open) {
      btn?.setAttribute("aria-expanded", String(open));
      panel?.classList.toggle("open", open);
    }
    function collapse() {
      controls.forEach(([btn,panel]) => expand(btn, panel, false));
    }
    collapse();
    controls.forEach(([btn,panel]) => btn?.addEventListener("click", () => {
      const next = !panel.classList.contains("open");
      if (btn !== more) collapse();
      expand(btn, panel, next);
    }));
    document.addEventListener("click", e => {
      if (e.target.closest("a") || !e.target.closest("#siteNav,#navToggle,#docToggle,.docs-sidebar")) collapse();
    }, true);
    document.addEventListener("keydown", e => {
      if (e.key !== "Escape") return;
      const active = controls.find(([btn]) => btn?.getAttribute("aria-expanded") === "true");
      collapse();
      active?.[0].focus();
    });
    if (document.querySelector("#studio")) setupStudio();

    // Syntax highlighting (Python + CLI/Shell) for all <pre><code> blocks without manual spans
    const PY_KEYWORDS = new Set([
      "False", "None", "True", "and", "as", "assert", "async", "await", "break",
      "class", "continue", "def", "del", "elif", "else", "except", "finally",
      "for", "from", "global", "if", "import", "in", "is", "lambda", "nonlocal",
      "not", "or", "pass", "raise", "return", "try", "while", "with", "yield",
    ]);
    const SH_COMMANDS = new Set(["pip", "python", "python3", "quantumgui", "cd", "git", "pytest"]);

    function escHtml(s) {
      return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    function highlightCode(raw) {
      // Single-pass tokenizer: comments, strings, decorators, CLI flags, numbers, keyword-args, calls, identifiers
      const tokenRe = /(#[^\n]*)|([frbuFRBU]{0,2}(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'))|(@[A-Za-z_]\w*)|(\B--?[A-Za-z0-9][\w-]*)|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_]\w*)(?=\s*=(?!=))|\b([A-Za-z_]\w*)(?=\s*\()|\b([A-Za-z_]\w*)\b/g;
      let out = "";
      let last = 0;
      let m;
      while ((m = tokenRe.exec(raw)) !== null) {
        if (m.index > last) out += escHtml(raw.slice(last, m.index));
        const [full, comment, str, dec, flag, num, kwarg, call, ident] = m;
        if (comment) {
          out += `<span class="cm">${escHtml(comment)}</span>`;
        } else if (str) {
          out += `<span class="str">${escHtml(str)}</span>`;
        } else if (dec) {
          out += `<span class="dec">${escHtml(dec)}</span>`;
        } else if (flag) {
          out += `<span class="sh-flag">${escHtml(flag)}</span>`;
        } else if (num) {
          out += `<span class="num">${escHtml(num)}</span>`;
        } else if (kwarg) {
          if (PY_KEYWORDS.has(kwarg)) {
            out += `<span class="kw">${escHtml(kwarg)}</span>`;
          } else {
            out += `<span class="arg">${escHtml(kwarg)}</span>`;
          }
        } else if (call) {
          if (PY_KEYWORDS.has(call)) {
            out += `<span class="kw">${escHtml(call)}</span>`;
          } else if (/^[A-Z]/.test(call)) {
            out += `<span class="cls">${escHtml(call)}</span>`;
          } else {
            out += `<span class="fn">${escHtml(call)}</span>`;
          }
        } else if (ident) {
          if (PY_KEYWORDS.has(ident)) {
            out += `<span class="kw">${escHtml(ident)}</span>`;
          } else if (SH_COMMANDS.has(ident)) {
            out += `<span class="fn">${escHtml(ident)}</span>`;
          } else if (/^[A-Z][A-Za-z0-9_]*$/.test(ident)) {
            out += `<span class="cls">${escHtml(ident)}</span>`;
          } else {
            out += escHtml(ident);
          }
        } else {
          out += escHtml(full);
        }
        last = tokenRe.lastIndex;
      }
      if (last < raw.length) out += escHtml(raw.slice(last));
      return out;
    }

    document.querySelectorAll(".code-card pre code, .api-sig").forEach((el) => {
      if (el.querySelector("span")) return;
      el.innerHTML = highlightCode(el.textContent || "");
    });

    // Interactive chips in landing playground
    document.querySelectorAll(".chip[data-toggle]").forEach((chip) => {
      chip.addEventListener("click", () => {
        chip.classList.toggle("selected");
        const label = chip.dataset.label;
        chip.textContent = chip.classList.contains("selected") ? `✓ ${label}` : label;
      });
    });

    // Roadmap status filter chips
    const filterChips = document.querySelectorAll(".chip[data-filter]");
    if (filterChips.length) {
      const phases = document.querySelectorAll(".phase-card[data-status]");
      filterChips.forEach((chip) => {
        chip.addEventListener("click", () => {
          filterChips.forEach((c) => c.classList.remove("selected"));
          chip.classList.add("selected");
          const target = chip.dataset.filter;
          phases.forEach((card) => {
            card.style.display = target === "all" || card.dataset.status === target ? "" : "none";
          });
        });
      });
    }

    // Docs search + category filter
    const search = document.getElementById("apiSearch");
    const catChips = Array.from(document.querySelectorAll(".chip[data-cat-filter]"));
    if (search || catChips.length) {
      const sections = Array.from(document.querySelectorAll(".api-section"));
      const banners = Array.from(document.querySelectorAll(".api-category-banner"));
      const groups = Array.from(document.querySelectorAll(".sidebar-group"));
      const links = Array.from(document.querySelectorAll(".sidebar-link"));
      let activeCat = "all";

      function applyDocsFilter() {
        const q = search ? search.value.trim().toLowerCase() : "";
        const visibleCats = new Set();

        sections.forEach((sec) => {
          const cat = sec.dataset.category || "";
          const catOk = activeCat === "all" || cat === activeCat;
          const textOk = !q || sec.textContent.toLowerCase().includes(q);
          const show = catOk && textOk;
          sec.style.display = show ? "" : "none";
          if (show && cat) visibleCats.add(cat);
        });

        banners.forEach((b) => {
          const cat = b.dataset.category || "";
          b.style.display = visibleCats.has(cat) ? "" : "none";
        });

        links.forEach((link) => {
          const targetId = link.getAttribute("href").slice(1);
          const target = document.getElementById(targetId);
          link.style.display = !target || target.style.display !== "none" ? "" : "none";
        });

        groups.forEach((grp) => {
          const anyVisible = Array.from(grp.querySelectorAll(".sidebar-link")).some(
            (l) => l.style.display !== "none"
          );
          grp.style.display = anyVisible ? "" : "none";
          if (anyVisible && (q || activeCat !== "all") && grp.tagName === "DETAILS") {
            grp.open = true;
          }
        });
      }

      // Collapsible sidebar groups: persistence + Expand All / Collapse All
      const STORAGE_GROUPS_KEY = "qgui_docs_open_groups_v1";
      const detailsGroups = groups.filter((g) => g.tagName === "DETAILS");
      if (detailsGroups.length) {
        try {
          const saved = JSON.parse(localStorage.getItem(STORAGE_GROUPS_KEY) || "null");
          if (Array.isArray(saved)) {
            const openSet = new Set(saved);
            detailsGroups.forEach((d) => {
              d.open = openSet.has(d.dataset.group || "");
            });
          }
        } catch {}

        const persistOpenGroups = () => {
          try {
            const openNames = detailsGroups.filter((d) => d.open).map((d) => d.dataset.group || "");
            localStorage.setItem(STORAGE_GROUPS_KEY, JSON.stringify(openNames));
          } catch {}
        };

        detailsGroups.forEach((d) => {
          d.addEventListener("toggle", persistOpenGroups);
        });

        const expandAllBtn = document.getElementById("expandAllGroups");
        const collapseAllBtn = document.getElementById("collapseAllGroups");
        if (expandAllBtn) {
          expandAllBtn.addEventListener("click", () => {
            detailsGroups.forEach((d) => (d.open = true));
            persistOpenGroups();
          });
        }
        if (collapseAllBtn) {
          collapseAllBtn.addEventListener("click", () => {
            detailsGroups.forEach((d) => (d.open = false));
            persistOpenGroups();
          });
        }
      }

      if (search) {
        search.addEventListener("input", applyDocsFilter);
      }

      catChips.forEach((chip) => {
        chip.addEventListener("click", () => {
          catChips.forEach((c) => c.classList.remove("selected"));
          chip.classList.add("selected");
          activeCat = chip.dataset.catFilter || "all";
          applyDocsFilter();
        });
      });

      // Instant, layout-shift-proof 1-click anchor navigation (handles lazy images)
      let activeScrollLock = null;
      function scrollToSectionById(rawId, pushHash) {
        const id = decodeURIComponent((rawId || "").replace(/^#/, "")).trim();
        if (!id) return;
        const target = document.getElementById(id);
        if (!target) return;

        // If hidden by active search/category filter, reset filter so the target is visible
        if (target.style.display === "none") {
          activeCat = "all";
          if (search) search.value = "";
          catChips.forEach((c) => c.classList.toggle("selected", c.dataset.catFilter === "all"));
          applyDocsFilter();
        }

        if (pushHash && window.location.hash !== `#${id}`) {
          history.pushState(null, "", `#${id}`);
        }

        links.forEach((l) => {
          const isMatch = l.getAttribute("href") === `#${id}`;
          l.classList.toggle("active", isMatch);
          if (isMatch) {
            const parentGroup = l.closest("details.sidebar-group");
            if (parentGroup) parentGroup.open = true;
          }
        });

        // Cancel any previous lock
        if (activeScrollLock) {
          activeScrollLock();
          activeScrollLock = null;
        }

        const topOffset = 84 + (getComputedStyle(index).position === "sticky" ? index.offsetHeight : 0);
        const alignNow = () => {
          const rect = target.getBoundingClientRect();
          const desiredTop = window.scrollY + rect.top - topOffset;
          window.scrollTo(0, Math.max(0, Math.round(desiredTop)));
        };

        // Highlight target section briefly so it is unmistakable
        if (!root.classList.contains("reference")) {
          target.style.outline = "2px solid var(--md-primary)";
          target.style.outlineOffset = "3px";
          setTimeout(() => {
            target.style.outline = "";
            target.style.outlineOffset = "";
          }, 1800);
        }

        alignNow();
        requestAnimationFrame(alignNow);

        let userScrolled = false;
        const docsMain = document.querySelector(".docs-main");
        const ro = typeof ResizeObserver !== "undefined" && docsMain
          ? new ResizeObserver(() => {
              if (!userScrolled) alignNow();
            })
          : null;
        if (ro && docsMain) ro.observe(docsMain);

        const onUserInteract = () => {
          userScrolled = true;
          cleanup();
        };
        const cleanup = () => {
          window.removeEventListener("wheel", onUserInteract);
          window.removeEventListener("touchstart", onUserInteract);
          window.removeEventListener("pointerdown", onUserInteract);
          window.removeEventListener("keydown", onUserInteract);
          if (ro) ro.disconnect();
          clearTimeout(timer1);
          clearTimeout(timer2);
          clearTimeout(timer3);
        };

        window.addEventListener("wheel", onUserInteract, { passive: true });
        window.addEventListener("touchstart", onUserInteract, { passive: true });
        window.addEventListener("pointerdown", onUserInteract, { passive: true });
        window.addEventListener("keydown", onUserInteract, { passive: true });

        const timer1 = setTimeout(() => !userScrolled && alignNow(), 150);
        const timer2 = setTimeout(() => !userScrolled && alignNow(), 500);
        const timer3 = setTimeout(cleanup, 3000);
        activeScrollLock = cleanup;
      }

      links.forEach((link) => {
        link.addEventListener("click", (e) => {
          const href = link.getAttribute("href") || "";
          if (href.startsWith("#")) {
            e.preventDefault();
            scrollToSectionById(href, true);
          }
        });
      });

      window.addEventListener("hashchange", () => {
        if (window.location.hash) {
          scrollToSectionById(window.location.hash, false);
        }
      });

      if (window.location.hash) {
        scrollToSectionById(window.location.hash, false);
        window.addEventListener("load", () => {
          if (window.location.hash) scrollToSectionById(window.location.hash, false);
        }, { once: true });
      }
    }

    // --- Instant Global Search Modal (Ctrl+K / Cmd+K powered by Pagefind) ---
    initPagefindSearch();
  });

  function initPagefindSearch() {
    const siteRoot = document.documentElement.getAttribute("data-site-root") || "";
    let pagefindModule = null;
    let pagefindFailed = false;
    let modal = null;
    let input = null;
    let resultsBox = null;
    let statusBox = null;
    let activeIdx = -1;
    let debounceTimer = null;
    let aliases, previousFocus;
    const normalized = value => value.toLowerCase().replace(/^ui\./, "").replace(/[\s_-]+/g, "");

    function ensureModal() {
      if (modal && modal.lang === root.lang) return;
      modal?.remove();
      const en = root.lang === "en";
      modal = document.createElement("div");
      modal.lang = root.lang;
      modal.className = "qsearch-backdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", en ? "Search QuantumGUI documentation" : "Buscar en la documentación de QuantumGUI");
      modal.innerHTML = `
        <div class="qsearch-dialog">
          <div class="qsearch-header">
            <span class="qsearch-icon" aria-hidden="true">⌕</span>
            <input type="search" class="qsearch-input" placeholder="${en ? "Search components, parameters, properties or methods..." : "Buscar controles, parámetros, propiedades o métodos..."}" autocomplete="off" spellcheck="false" />
            <kbd class="qsearch-kbd">Esc</kbd>
          </div>
          <div class="qsearch-status">Escribe para buscar en toda la documentación (Material 3, Fluent 2, Quantum-SDK)</div>
          <div class="qsearch-results" role="listbox"></div>
          <div class="qsearch-footer">
            <span><kbd>↑</kbd><kbd>↓</kbd> ${en ? "navigate" : "navegar"}</span>
            <span><kbd>Enter</kbd> ${en ? "open" : "abrir"}</span>
            <span><kbd>Ctrl</kbd>+<kbd>K</kbd> ${en ? "search" : "buscar"}</span>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      input = modal.querySelector(".qsearch-input");
      resultsBox = modal.querySelector(".qsearch-results");
      statusBox = modal.querySelector(".qsearch-status");

      modal.addEventListener("keydown", e => {
        if (e.key === "Tab") {
          const last = [...resultsBox.querySelectorAll("a")].at(-1) || input;
          if (e.shiftKey && e.target === input || !e.shiftKey && e.target === last) {
            e.preventDefault();
            (e.shiftKey ? last : input).focus();
          }
        }
      });
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });

      input.addEventListener("input", () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => runQuery(input.value.trim()), 90);
      });

      input.addEventListener("keydown", (e) => {
        const items = Array.from(resultsBox.querySelectorAll(".qsearch-item"));
        if (e.key === "Escape") {
          e.preventDefault();
          closeModal();
        } else if (e.key === "ArrowDown" && items.length) {
          e.preventDefault();
          activeIdx = (activeIdx + 1) % items.length;
          updateActiveItem(items);
        } else if (e.key === "ArrowUp" && items.length) {
          e.preventDefault();
          activeIdx = (activeIdx - 1 + items.length) % items.length;
          updateActiveItem(items);
        } else if (e.key === "Enter" && activeIdx >= 0 && items[activeIdx]) {
          e.preventDefault();
          window.location.href = items[activeIdx].getAttribute("href");
        }
      });
    }

    function updateActiveItem(items) {
      items.forEach((el, idx) => {
        el.classList.toggle("active", idx === activeIdx);
        if (idx === activeIdx) el.scrollIntoView({ block: "nearest" });
      });
    }

    async function loadPagefind() {
      if (pagefindModule || pagefindFailed) return pagefindModule;
      try {
        const url = new URL(siteRoot + "pagefind/pagefind.js", window.location.href).href;
        pagefindModule = await import(url);
        if (pagefindModule && typeof pagefindModule.init === "function") {
          await pagefindModule.init();
        }
        return pagefindModule;
      } catch {
        pagefindFailed = true;
        return null;
      }
    }

    async function runQuery(q) {
      const en = root.lang === "en";
      activeIdx = -1;
      if (!q) {
        resultsBox.innerHTML = "";
        statusBox.textContent = en ? "Search Material 3, Fluent 2 and Quantum SDK documentation" : "Escribe para buscar en toda la documentación (Material 3, Fluent 2, Quantum-SDK)";
        return;
      }
      const pf = await loadPagefind();
      if (!pf) {
        statusBox.textContent = "Índice estático disponible al servir el sitio vía HTTP (quantumgui.dev o servidor local).";
        resultsBox.innerHTML = "";
        return;
      }
      const key = normalized(q);
      const names = await aliases;
      const search = await pf.search(Object.hasOwn(names, key) ? names[key] : q);
      const slice = search.results.slice(0, 14);
      const data = await Promise.all(slice.map((r) => r.data()));
      if (input.value.trim() !== q) return;
      function score(item) {
        const title = normalized((item.meta.title || "").split(" ")[0]);
        return (title === key ? 10 : title.startsWith(key) ? 5 : 0) +
          (item.meta.product?.includes(root.dataset.product === "fluent2" ? "Fluent 2" : "Material 3") ? 1 : 0);
      }
      data.sort((a,b) => score(b) - score(a));
      if (!data.length) {
        statusBox.textContent = en ? `No results for "${q}"` : `Sin resultados para "${q}"`;
        resultsBox.innerHTML = "";
        return;
      }
      statusBox.textContent = en ? search.results.length + (search.results.length === 1 ? " result" : " results") : `${search.results.length} resultado${search.results.length === 1 ? "" : "s"} encontrados`;
      resultsBox.innerHTML = data
        .map((item) => {
          const title = (item.meta && item.meta.title) || item.url;
          const badge = (item.meta && item.meta.product) || "";
          const rawUrl = item.url.replace(/^\//, "");
          const href = siteRoot + rawUrl;
          return `<a class="qsearch-item" href="${href}" role="option">
            <div class="qsearch-item-top">
              <strong>${title}</strong>
              ${badge ? `<span class="qsearch-badge">${badge}</span>` : ""}
            </div>
            <div class="qsearch-excerpt">${item.excerpt || ""}</div>
          </a>`;
        })
        .join("");
      const items = Array.from(resultsBox.querySelectorAll(".qsearch-item"));
      if (items.length) {
        activeIdx = 0;
        updateActiveItem(items);
      }
    }

    function openModal() {
      previousFocus = document.activeElement;
      aliases ??= fetch(siteRoot + "data/component-aliases.json").then(r => r.json()).catch(() => ({}));
      ensureModal();
      modal.classList.add("open");
      if (!input.value) runQuery("");
      loadPagefind();
      setTimeout(() => {
        input.focus();
        input.select();
      }, 20);
    }

    function closeModal() {
      if (modal) modal.classList.remove("open");
      previousFocus?.focus();
    }

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (modal && modal.classList.contains("open")) closeModal();
        else openModal();
      } else if (e.key === "Escape" && modal && modal.classList.contains("open")) {
        closeModal();
      }
    });

    document.querySelectorAll("#globalSearchBtn, [data-open-search]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openModal();
      });
    });
  }
})();

function setupStudio() {
  const studio = document.querySelector("#studio");
  const colors = [...studio.querySelectorAll(".colors button")];
  const themes = [...studio.querySelectorAll(".themes button")];
  const range = studio.querySelector("#strength");
  const auto = studio.querySelector("#systemTheme");
  const system = matchMedia("(prefers-color-scheme: dark)");
  const apply = studio.querySelector("#applyDemo");
  const saved = JSON.parse(localStorage.getItem("qgui_studio") || "{}") || {};
  let selected = colors[saved.color] || colors[0];
  let dark = saved.dark ?? (document.documentElement.dataset.mode === "dark");
  auto.checked = saved.auto ?? false;
  range.value = saved.strength ?? 75;

  function update() {
    const night = auto.checked ? system.matches : dark;
    studio.classList.toggle("night", night);
    themes.forEach((button, i) => button.setAttribute("aria-pressed", night === !!i));
    colors.forEach(button => button.setAttribute("aria-pressed", button === selected));
    const tint = 55 + range.valueAsNumber * .5;
    const swatch = selected.style.getPropertyValue("--pot");
    studio.style.setProperty("--accent", "color-mix(in srgb," + swatch + " " + Math.min(100,tint) + "%, white)");
    studio.style.setProperty("--fill", range.value + "%");
    studio.querySelector("output").value = range.value + " %";
    studio.style.setProperty("--contrast", tint < 86 || [2,3,4].includes(colors.indexOf(selected)) ? "#101016" : "#fff");
  }
  colors.forEach(button => button.onclick = () => { selected = button; update(); });
  themes.forEach((button, i) => button.onclick = () => {
    auto.checked = false;
    dark = !!i;
    update();
  });
  auto.onchange = range.oninput = update;
  system.addEventListener("change", update);
  update();
  apply.onclick = () => {
    localStorage.setItem("qgui_studio", JSON.stringify({
      color: colors.indexOf(selected), dark, auto: auto.checked, strength: range.value
    }));
    const label = apply.firstElementChild;
    apply.disabled = true;
    apply.textContent = document.documentElement.lang === "en" ? "Saved ✓" : "Guardado ✓";
    setTimeout(() => { apply.replaceChildren(label); apply.disabled = false; }, 1300);
  };

  const filters = [...document.querySelectorAll(".filters button")];
  filters.forEach((button, i) => button.onclick = () => {
    filters.forEach(item => item.setAttribute("aria-pressed", item === button));
    document.querySelectorAll(".gallery a").forEach(card => card.hidden = Number(card.dataset.group) !== i);
  });
}
