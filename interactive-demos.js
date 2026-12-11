/* QuantumGUI Live Interactive Demos Engine (Material Design 3 & Microsoft Fluent 2)
 * Upgrades `.preview-card` blocks in `docs.html` and `fluent-docs.html` with a
 * `[⚡ Interactivo | 📷 Captura GPU]` switcher and real interactive HTML/CSS/SVG demos.
 */
(function () {
  const isFluent = () => document.documentElement.dataset.product === "fluent2";

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (k === "class") node.className = v;
        else if (k === "style" && typeof v === "string") node.style.cssText = v;
        else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
        else if (v !== null && v !== undefined) node.setAttribute(k, String(v));
      }
    }
    for (const c of children) {
      if (c === null || c === undefined) continue;
      node.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
    }
    return node;
  }

  /* ---- Individual Interactive Builders ---- */
  function demoButtons(stage) {
    let clicks = 0;
    let fav = true;
    const status = el("div", { class: "idemo-status" }, "Hacé clic en cualquier botón para probarlo");
    const row = el("div", { class: "idemo-row" });
    const variants = isFluent()
      ? [["Acento", "primary"], ["Estándar", "outlined"], ["Sutil", "text"]]
      : [["Filled", "primary"], ["Tonal", "secondary"], ["Outlined", "outlined"], ["Text", "text"]];
    variants.forEach(([label, cls]) => {
      row.appendChild(
        el("button", {
          type: "button",
          class: `idemo-btn ${cls}`,
          onClick: () => {
            clicks++;
            status.textContent = `Clic #${clicks} → ${label}`;
          },
        }, label)
      );
    });
    const tog = el("button", {
      type: "button",
      class: "idemo-btn outlined toggled",
      onClick: () => {
        fav = !fav;
        tog.classList.toggle("toggled", fav);
        tog.textContent = fav ? "★ Favorito (ON)" : "☆ Favorito (OFF)";
        status.textContent = `Toggle → ${fav ? "activado" : "desactivado"}`;
      },
    }, "★ Favorito (ON)");
    row.appendChild(tog);
    stage.append(row, status);
  }

  function demoSplitDrop(stage) {
    let open = false;
    const status = el("div", { class: "idemo-status" }, "Acción principal o abrí el menú desplegable ▾");
    const wrap = el("div", { style: "position:relative;display:inline-flex;gap:2px;" });
    const menu = el("div", {
      style: "display:none;position:absolute;top:100%;left:0;margin-top:6px;min-width:190px;background:var(--md-surface);border:1px solid var(--md-outline-variant);border-radius:6px;box-shadow:var(--shadow-2);padding:4px;z-index:20;",
    });
    ["Exportar PDF", "Exportar Excel .xlsx", "Guardar borrador"].forEach((opt) => {
      menu.appendChild(
        el("button", {
          type: "button",
          class: "idemo-btn text",
          style: "width:100%;justify-content:flex-start;border-radius:4px;",
          onClick: () => {
            open = false;
            menu.style.display = "none";
            status.textContent = `Opción seleccionada: ${opt}`;
          },
        }, opt)
      );
    });
    wrap.append(
      el("button", {
        type: "button",
        class: "idemo-btn primary",
        onClick: () => { status.textContent = "Acción principal ejecutada ✓"; },
      }, "Publicar"),
      el("button", {
        type: "button",
        class: "idemo-btn primary",
        style: "padding:0 10px;",
        onClick: () => {
          open = !open;
          menu.style.display = open ? "block" : "none";
        },
      }, "▾"),
      menu
    );
    stage.append(wrap, status);
  }

  function demoCompound(stage) {
    const status = el("div", { class: "idemo-status" }, "Botones descriptivos con título y subtítulo");
    const row = el("div", { class: "idemo-row" });
    [
      ["🚀 Compilar .exe", "Generar ejecutable nativo", "primary"],
      ["💾 Respaldo SQL", "Copiar base de datos local", "outlined"],
    ].forEach(([t, sub, cls]) => {
      const b = el("button", {
        type: "button",
        class: `idemo-btn ${cls}`,
        style: "height:auto;padding:10px 16px;flex-direction:column;align-items:flex-start;gap:2px;border-radius:6px;",
        onClick: () => { status.textContent = `Ejecutado: ${t}`; },
      }, el("span", { style: "font-weight:700;" }, t), el("span", { style: "font-size:0.74rem;opacity:0.82;font-weight:400;" }, sub));
      row.appendChild(b);
    });
    stage.append(row, status);
  }

  function demoSegmented(stage) {
    const opts = ["Día", "Semana", "Mes", "Año"];
    let sel = 2;
    const status = el("div", { class: "idemo-status" }, `Período activo: ${opts[sel]}`);
    const grp = el("div", { style: "display:inline-flex;border:1px solid var(--md-outline);border-radius:6px;overflow:hidden;" });
    const btns = opts.map((o, i) =>
      el("button", {
        type: "button",
        style: "padding:7px 14px;border:none;cursor:pointer;font-weight:600;font-size:0.84rem;transition:background 0.15s;",
        onClick: () => {
          sel = i;
          paint();
          status.textContent = `Período activo: ${o}`;
        },
      }, o)
    );
    function paint() {
      btns.forEach((b, i) => {
        b.style.background = i === sel ? "var(--md-primary)" : "transparent";
        b.style.color = i === sel ? "var(--md-on-primary)" : "var(--md-on-surface)";
      });
    }
    paint();
    btns.forEach((b) => grp.appendChild(b));
    stage.append(grp, status);
  }

  function demoTextInput(stage) {
    let showPwd = false;
    const status = el("div", { class: "idemo-status" }, "Escribí en los campos para probar el foco y estado");
    const col = el("div", { class: "idemo-col" });
    const inp1 = el("input", {
      class: "idemo-input",
      placeholder: "Razón social (ej. Quantum CORP S.A.)",
      value: "Quantum CORP S.A.",
      onInput: () => { status.textContent = `Cliente: "${inp1.value}" (${inp1.value.length} caracteres)`; },
    });
    const pwdWrap = el("div", { style: "display:flex;gap:6px;align-items:center;" });
    const inp2 = el("input", { class: "idemo-input", type: "password", value: "secreto2026", placeholder: "Contraseña" });
    const eye = el("button", {
      type: "button",
      class: "idemo-btn outlined",
      onClick: () => {
        showPwd = !showPwd;
        inp2.type = showPwd ? "text" : "password";
        eye.textContent = showPwd ? "🙈" : "👁";
      },
    }, "👁");
    pwdWrap.append(inp2, eye);
    col.append(inp1, pwdWrap);
    stage.append(col, status);
  }

  function demoNumberBox(stage) {
    let val = 25;
    const status = el("div", { class: "idemo-status" }, `Cantidad: ${val} unidades`);
    const row = el("div", { class: "idemo-row" });
    const inp = el("input", {
      class: "idemo-input",
      style: "width:110px;text-align:center;font-weight:700;",
      value: String(val),
      onInput: () => {
        const n = parseFloat(inp.value);
        if (!Number.isNaN(n)) { val = n; status.textContent = `Cantidad: ${val} unidades`; }
      },
    });
    const upd = (d) => {
      val = Math.max(0, val + d);
      inp.value = String(val);
      status.textContent = `Cantidad: ${val} unidades`;
    };
    row.append(
      el("button", { type: "button", class: "idemo-btn outlined", onClick: () => upd(-1) }, "−"),
      inp,
      el("button", { type: "button", class: "idemo-btn outlined", onClick: () => upd(1) }, "+")
    );
    stage.append(row, status);
  }

  function demoAutoSuggest(stage) {
    const items = ["Uruguay", "Argentina", "Brasil", "Chile", "Paraguay", "Colombia", "España", "México"];
    const status = el("div", { class: "idemo-status" }, "Escribí para filtrar sugerencias en vivo");
    const col = el("div", { class: "idemo-col" });
    const inp = el("input", { class: "idemo-input", placeholder: "Buscar país (ej. Uru, Arg, Chi)..." });
    const list = el("div", { style: "display:flex;flex-wrap:wrap;gap:6px;" });
    function render() {
      const q = inp.value.trim().toLowerCase();
      list.innerHTML = "";
      items.filter((x) => !q || x.toLowerCase().includes(q)).forEach((x) => {
        list.appendChild(
          el("button", {
            type: "button",
            class: "idemo-btn outlined",
            style: "padding:4px 10px;font-size:0.78rem;height:28px;",
            onClick: () => {
              inp.value = x;
              status.textContent = `Seleccionado: ${x}`;
              render();
            },
          }, x)
        );
      });
    }
    inp.addEventListener("input", render);
    render();
    col.append(inp, list);
    stage.append(col, status);
  }

  function demoSelect(stage) {
    const opts = ["UYU — Peso Uruguayo", "USD — Dólar Estadounidense", "EUR — Euro", "ARS — Peso Argentino"];
    const status = el("div", { class: "idemo-status" }, `Moneda: ${opts[0]}`);
    const sel = el("select", {
      class: "idemo-input",
      style: "max-width:300px;cursor:pointer;",
      onChange: () => { status.textContent = `Moneda: ${sel.value}`; },
    }, ...opts.map((o) => el("option", { value: o }, o)));
    stage.append(sel, status);
  }

  function demoSwitch(stage) {
    let on1 = true, on2 = false;
    const firstLabel = isFluent() ? "Efecto Mica" : "Tema Dinámico M3";
    const firstKey = isFluent() ? "Mica" : "Tema M3";
    const status = el("div", { class: "idemo-status" }, `${firstKey}: ON · Auto-guardado: OFF`);
    const row = el("div", { class: "idemo-row", style: "gap:22px;" });
    function makeSw(label, init, onChange) {
      let state = init;
      const sw = el("div", { class: "idemo-switch" + (state ? " on" : "") },
        el("div", { class: "idemo-switch-track" }, el("div", { class: "idemo-switch-thumb" })),
        el("span", null, label)
      );
      sw.addEventListener("click", () => {
        state = !state;
        sw.classList.toggle("on", state);
        onChange(state);
      });
      return sw;
    }
    row.append(
      makeSw(firstLabel, on1, (v) => { on1 = v; status.textContent = `${firstKey}: ${on1 ? "ON" : "OFF"} · Auto-guardado: ${on2 ? "ON" : "OFF"}`; }),
      makeSw("Auto-guardado", on2, (v) => { on2 = v; status.textContent = `${firstKey}: ${on1 ? "ON" : "OFF"} · Auto-guardado: ${on2 ? "ON" : "OFF"}`; })
    );
    stage.append(row, status);
  }

  function demoCheckbox(stage) {
    const labels = ["Aceleración GPU", "Respaldo automático", "Enviar factura por correo"];
    const states = [true, true, false];
    const status = el("div", { class: "idemo-status" }, "2 de 3 opciones marcadas");
    const row = el("div", { class: "idemo-row", style: "gap:18px;" });
    labels.forEach((lbl, i) => {
      const cb = el("input", {
        type: "checkbox",
        ...(states[i] ? { checked: "checked" } : {}),
        style: "accent-color:var(--md-primary);width:16px;height:16px;cursor:pointer;",
        onChange: () => {
          states[i] = cb.checked;
          status.textContent = `${states.filter(Boolean).length} de ${states.length} opciones marcadas`;
        },
      });
      row.appendChild(el("label", { style: "display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:0.88rem;" }, cb, lbl));
    });
    stage.append(row, status);
  }

  function demoRadio(stage) {
    const opts = ["Factura A", "Factura B", "e-Ticket"];
    const status = el("div", { class: "idemo-status" }, "Seleccionado: Factura A");
    const row = el("div", { class: "idemo-row", style: "gap:18px;" });
    const name = "rad_" + Math.random().toString(36).slice(2, 7);
    opts.forEach((o, i) => {
      const r = el("input", {
        type: "radio",
        name,
        ...(i === 0 ? { checked: "checked" } : {}),
        style: "accent-color:var(--md-primary);width:16px;height:16px;cursor:pointer;",
        onChange: () => { status.textContent = `Seleccionado: ${o}`; },
      });
      row.appendChild(el("label", { style: "display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:0.88rem;" }, r, o));
    });
    stage.append(row, status);
  }

  function demoSlider(stage) {
    const status = el("div", { class: "idemo-status" }, "Valor actual: 72%");
    const rng = el("input", {
      type: "range",
      min: "0",
      max: "100",
      value: "72",
      style: "width:100%;max-width:360px;accent-color:var(--md-primary);cursor:pointer;",
      onInput: () => { status.textContent = `Valor actual: ${rng.value}%`; },
    });
    stage.append(rng, status);
  }

  function demoRating(stage) {
    let val = 4;
    const status = el("div", { class: "idemo-status" }, "Calificación: 4 / 5 estrellas");
    const row = el("div", { class: "idemo-row", style: "gap:4px;" });
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      const b = el("button", {
        type: "button",
        style: "border:none;background:transparent;font-size:26px;cursor:pointer;padding:2px;transition:transform 0.1s;",
        onClick: () => {
          val = i;
          paint();
          status.textContent = `Calificación: ${val} / 5 estrellas`;
        },
      }, "★");
      stars.push(b);
      row.appendChild(b);
    }
    function paint() {
      stars.forEach((b, idx) => {
        b.style.color = idx < val ? "#F59E0B" : "var(--md-outline)";
      });
    }
    paint();
    stage.append(row, status);
  }

  function demoTags(stage) {
    const tags = ["Python", "GPU", "ERP"];
    const status = el("div", { class: "idemo-status" }, "Escribí una etiqueta y presioná Enter");
    const col = el("div", { class: "idemo-col" });
    const chips = el("div", { style: "display:flex;flex-wrap:wrap;gap:6px;" });
    const inp = el("input", { class: "idemo-input", placeholder: "Agregar etiqueta + Enter..." });
    function paint() {
      chips.innerHTML = "";
      tags.forEach((t, i) => {
        chips.appendChild(
          el("span", { class: "api-sector-chip", style: "gap:6px;" },
            t,
            el("button", {
              type: "button",
              style: "border:none;background:transparent;cursor:pointer;color:inherit;font-weight:700;padding:0 2px;",
              onClick: () => { tags.splice(i, 1); paint(); status.textContent = `${tags.length} etiquetas`; },
            }, "×")
          )
        );
      });
    }
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && inp.value.trim()) {
        tags.push(inp.value.trim());
        inp.value = "";
        paint();
        status.textContent = `${tags.length} etiquetas`;
      }
    });
    paint();
    col.append(chips, inp);
    stage.append(col, status);
  }

  function demoOtp(stage) {
    const status = el("div", { class: "idemo-status" }, "Ingresá un código de 6 dígitos (auto-avance)");
    const row = el("div", { class: "idemo-row", style: "gap:8px;" });
    const boxes = [];
    for (let i = 0; i < 6; i++) {
      const b = el("input", {
        class: "idemo-input",
        maxlength: "1",
        style: "width:42px;height:44px;text-align:center;font-size:1.1rem;font-weight:700;padding:0;",
        onInput: () => {
          if (b.value && i < 5) boxes[i + 1].focus();
          const code = boxes.map((x) => x.value || "_").join("");
          status.textContent = code.includes("_") ? `Código: ${code}` : `Código completo ✓ ${code}`;
        },
      });
      boxes.push(b);
      row.appendChild(b);
    }
    stage.append(row, status);
  }

  function demoDateColorTime(stage, kind) {
    if (kind === "color") {
      const swatches = isFluent()
        ? ["#0067C0", "#0078D4", "#007867", "#C43E1C", "#6750A4"]
        : ["#6750A4", "#006D5B", "#0061A4", "#B3261E", "#7D5260"];
      let hex = swatches[0];
      const inp = el("input", { type: "color", value: hex, style: "width:48px;height:36px;border:1px solid var(--md-outline);border-radius:var(--idemo-radius-sm);cursor:pointer;" });
      const status = el("div", { class: "idemo-status" }, `Color seleccionado: ${hex.toUpperCase()}`);
      const row = el("div", { class: "idemo-row" }, inp);
      swatches.forEach((c) => {
        row.appendChild(el("button", {
          type: "button",
          style: `width:26px;height:26px;border-radius:999px;border:2px solid var(--md-surface);box-shadow:0 0 0 1.5px ${c};background:${c};cursor:pointer;`,
          onClick: () => { hex = c; inp.value = c; status.textContent = `Color seleccionado: ${c.toUpperCase()}`; },
        }));
      });
      inp.addEventListener("input", () => { hex = inp.value; status.textContent = `Color seleccionado: ${hex.toUpperCase()}`; });
      stage.append(row, status);
      return;
    }

    if (kind === "time") {
      let hour = 9;
      let minute = 30;
      let ampm = "AM";
      let mode = "hour"; // hour | minute

      if (isFluent()) {
        // WinUI 3 / Fluent 2 compact 3-column TimePicker
        const box = el("div", { style: "display:inline-flex;align-items:center;border:1px solid var(--md-outline);border-radius:4px;overflow:hidden;background:var(--md-surface);" });
        const status = el("div", { class: "idemo-status" }, "");
        function renderFl() {
          box.innerHTML = "";
          const pad = (n) => String(n).padStart(2, "0");
          const mkCol = (txt, fn) => el("button", {
            type: "button",
            style: "padding:6px 14px;border:none;border-right:1px solid var(--md-outline-variant);background:transparent;color:var(--md-on-surface);font-size:.86rem;font-weight:600;cursor:pointer;",
            onClick: fn,
          }, txt);
          box.append(
            mkCol(pad(hour), () => { hour = (hour % 12) + 1; renderFl(); }),
            mkCol(pad(minute), () => { minute = (minute + 5) % 60; renderFl(); }),
            el("button", {
              type: "button",
              style: "padding:6px 12px;border:none;background:transparent;color:var(--md-primary);font-size:.82rem;font-weight:700;cursor:pointer;",
              onClick: () => { ampm = ampm === "AM" ? "PM" : "AM"; renderFl(); },
            }, ampm)
          );
          status.textContent = `Fluent TimePicker: ${pad(hour)}:${pad(minute)} ${ampm} (clic para rotar)`;
        }
        stage.append(box, status);
        renderFl();
        return;
      }

      // Authentic Material Design 3 Time Picker with Tonal Tiles + Circular Clock Dial
      const card = el("div", { style: "width:100%;max-width:290px;padding:14px;border-radius:24px;background:var(--md-surface-container-low);border:1px solid var(--md-outline-variant);display:flex;flex-direction:column;align-items:center;gap:10px;" });
      const header = el("div", { style: "width:100%;font-size:.72rem;font-weight:600;color:var(--md-on-surface-variant);" }, "Seleccionar hora (Material 3)");
      const topRow = el("div", { style: "display:flex;align-items:center;gap:6px;" });
      const hTile = el("button", { type: "button", style: "width:58px;height:48px;border-radius:10px;border:none;font-size:1.5rem;font-weight:700;cursor:pointer;" });
      const mTile = el("button", { type: "button", style: "width:58px;height:48px;border-radius:10px;border:none;font-size:1.5rem;font-weight:700;cursor:pointer;" });
      const ampmCol = el("div", { style: "display:flex;flex-direction:column;border:1px solid var(--md-outline);border-radius:8px;overflow:hidden;margin-left:4px;" });
      const btnAm = el("button", { type: "button", style: "padding:4px 8px;border:none;font-size:.7rem;font-weight:700;cursor:pointer;" }, "AM");
      const btnPm = el("button", { type: "button", style: "padding:4px 8px;border:none;border-top:1px solid var(--md-outline);font-size:.7rem;font-weight:700;cursor:pointer;" }, "PM");
      ampmCol.append(btnAm, btnPm);
      topRow.append(hTile, el("span", { style: "font-size:1.4rem;font-weight:700;" }, ":"), mTile, ampmCol);

      const dial = el("div", { style: "position:relative;width:156px;height:156px;border-radius:999px;background:var(--md-surface-container-highest);" });
      const status = el("div", { class: "idemo-status" }, "");

      function renderM3Time() {
        const pad = (n) => String(n).padStart(2, "0");
        hTile.textContent = pad(hour);
        mTile.textContent = pad(minute);
        hTile.style.background = mode === "hour" ? "var(--md-primary-container)" : "var(--md-surface-container-highest)";
        hTile.style.color = mode === "hour" ? "var(--md-on-primary-container)" : "var(--md-on-surface)";
        mTile.style.background = mode === "minute" ? "var(--md-primary-container)" : "var(--md-surface-container-highest)";
        mTile.style.color = mode === "minute" ? "var(--md-on-primary-container)" : "var(--md-on-surface)";
        btnAm.style.background = ampm === "AM" ? "var(--md-primary-container)" : "transparent";
        btnAm.style.color = ampm === "AM" ? "var(--md-on-primary-container)" : "var(--md-on-surface-variant)";
        btnPm.style.background = ampm === "PM" ? "var(--md-primary-container)" : "transparent";
        btnPm.style.color = ampm === "PM" ? "var(--md-on-primary-container)" : "var(--md-on-surface-variant)";

        dial.innerHTML = "";
        const val = mode === "hour" ? hour : Math.round(minute / 5) % 12 || 12;
        const angleDeg = (val % 12) * 30 - 90;
        const hand = el("div", {
          style: `position:absolute;left:50%;top:50%;width:54px;height:2px;background:var(--md-primary);transform-origin:0 50%;transform:rotate(${angleDeg}deg);`,
        });
        const centerDot = el("div", { style: "position:absolute;left:calc(50% - 3px);top:calc(50% - 3px);width:6px;height:6px;border-radius:999px;background:var(--md-primary);" });
        dial.append(hand, centerDot);

        for (let i = 1; i <= 12; i += 1) {
          const rad = ((i * 30 - 90) * Math.PI) / 180;
          const x = 78 + Math.cos(rad) * 58 - 13;
          const y = 78 + Math.sin(rad) * 58 - 13;
          const numVal = mode === "hour" ? i : (i * 5) % 60;
          const active = (mode === "hour" && hour === i) || (mode === "minute" && minute === numVal);
          dial.appendChild(el("button", {
            type: "button",
            style: `position:absolute;left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:26px;height:26px;border-radius:999px;border:none;cursor:pointer;font-size:.72rem;font-weight:${active ? "700" : "500"};background:${active ? "var(--md-primary)" : "transparent"};color:${active ? "var(--md-on-primary)" : "var(--md-on-surface)"};`,
            onClick: () => {
              if (mode === "hour") { hour = i; mode = "minute"; }
              else { minute = numVal; }
              renderM3Time();
            },
          }, mode === "hour" ? String(i) : pad(numVal)));
        }
        status.textContent = `Hora M3: ${pad(hour)}:${pad(minute)} ${ampm}`;
      }

      hTile.addEventListener("click", () => { mode = "hour"; renderM3Time(); });
      mTile.addEventListener("click", () => { mode = "minute"; renderM3Time(); });
      btnAm.addEventListener("click", () => { ampm = "AM"; renderM3Time(); });
      btnPm.addEventListener("click", () => { ampm = "PM"; renderM3Time(); });
      card.append(header, topRow, dial);
      stage.append(card, status);
      renderM3Time();
      return;
    }

    // Date Picker: Authentic Material 3 Docked Calendar vs Fluent 2 CalendarDatePicker
    const months = ["Noviembre 2026", "Diciembre 2026", "Enero 2027"];
    let mIdx = 1;
    let selectedDay = 4;
    const radius = isFluent() ? "6px" : "24px";
    const card = el("div", { style: `width:100%;max-width:276px;padding:12px 14px;border-radius:${radius};background:var(--md-surface-container-low);border:1px solid var(--md-outline-variant);` });
    const status = el("div", { class: "idemo-status" }, "");

    function renderCal() {
      card.innerHTML = "";
      if (!isFluent()) {
        card.append(
          el("div", { style: "font-size:.7rem;color:var(--md-on-surface-variant);font-weight:600;" }, "Seleccionar fecha (M3)"),
          el("div", { style: "font-size:1.08rem;font-weight:700;padding:2px 0 8px;border-bottom:1px solid var(--md-outline-variant);margin-bottom:8px;" }, `${selectedDay} de ${months[mIdx]}`)
        );
      }
      const nav = el("div", { style: "display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;font-size:.8rem;font-weight:700;" },
        el("button", { type: "button", style: "border:none;background:none;cursor:pointer;color:var(--md-on-surface);padding:2px 6px;", onClick: () => { mIdx = (mIdx + months.length - 1) % months.length; renderCal(); } }, "‹"),
        el("span", {}, months[mIdx]),
        el("button", { type: "button", style: "border:none;background:none;cursor:pointer;color:var(--md-on-surface);padding:2px 6px;", onClick: () => { mIdx = (mIdx + 1) % months.length; renderCal(); } }, "›")
      );
      const grid = el("div", { style: "display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center;" });
      ["D", "L", "M", "X", "J", "V", "S"].forEach((d) => {
        grid.appendChild(el("div", { style: "font-size:.66rem;font-weight:700;color:var(--md-on-surface-variant);padding:2px 0;" }, d));
      });
      for (let d = 1; d <= 28; d += 1) {
        const active = d === selectedDay;
        const isToday = d === 4 && mIdx === 1;
        grid.appendChild(el("button", {
          type: "button",
          style: `height:26px;border-radius:999px;border:${isToday && !active ? "1px solid var(--md-primary)" : "none"};cursor:pointer;font-size:.72rem;background:${active ? "var(--md-primary)" : "transparent"};color:${active ? "var(--md-on-primary)" : "var(--md-on-surface)"};font-weight:${active ? "700" : "400"};`,
          onClick: () => { selectedDay = d; renderCal(); },
        }, String(d)));
      }
      card.append(nav, grid);
      status.textContent = `${isFluent() ? "Fluent" : "Material 3"} DatePicker: ${selectedDay} de ${months[mIdx]}`;
    }
    stage.append(card, status);
    renderCal();
  }

  function demoSignature(stage) {
    const status = el("div", { class: "idemo-status" }, "Dibujá tu firma con el mouse o dedo");
    const cv = el("canvas", {
      width: "420",
      height: "110",
      style: "border:1.5px dashed var(--md-outline);border-radius:6px;background:var(--md-surface-container-low);cursor:crosshair;max-width:100%;",
    });
    const ctx = cv.getContext("2d");
    let drawing = false;
    function pos(e) {
      const r = cv.getBoundingClientRect();
      return [(e.clientX - r.left) * (cv.width / r.width), (e.clientY - r.top) * (cv.height / r.height)];
    }
    cv.addEventListener("pointerdown", (e) => {
      drawing = true;
      const [x, y] = pos(e);
      ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--md-primary").trim() || "#0078D4";
      ctx.lineWidth = 2.4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x, y);
    });
    cv.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      const [x, y] = pos(e);
      ctx.lineTo(x, y);
      ctx.stroke();
      status.textContent = "Firma capturada ✓";
    });
    window.addEventListener("pointerup", () => { drawing = false; });
    const clr = el("button", {
      type: "button",
      class: "idemo-btn outlined",
      onClick: () => { ctx.clearRect(0, 0, cv.width, cv.height); status.textContent = "Lienzo limpio"; },
    }, "Limpiar firma");
    stage.append(cv, clr, status);
  }

  function demoNavView(stage) {
    let compact = false;
    let sel = 0;
    const items = [["🏠", "Inicio"], ["👥", "Clientes"], ["🧾", "Facturación"], ["📊", "Analítica"]];
    const shell = el("div", {
      style: "display:flex;width:100%;max-width:520px;height:185px;border:1px solid var(--md-outline-variant);border-radius:8px;overflow:hidden;background:var(--md-surface-container-low);",
    });
    const pane = el("div", {
      style: "width:170px;padding:8px;display:flex;flex-direction:column;gap:4px;border-right:1px solid var(--md-outline-variant);transition:width 0.2s;",
    });
    const content = el("div", { style: "flex:1;padding:16px;background:var(--md-surface);" });
    const toggleBtn = el("button", {
      type: "button",
      class: "idemo-btn text",
      style: "justify-content:flex-start;padding:4px 8px;height:30px;",
      onClick: () => {
        compact = !compact;
        pane.style.width = compact ? "52px" : "170px";
        render();
      },
    }, "☰");
    const listWrap = el("div", { style: "display:flex;flex-direction:column;gap:3px;" });
    pane.append(toggleBtn, listWrap);
    shell.append(pane, content);

    function render() {
      listWrap.innerHTML = "";
      items.forEach(([ic, lbl], i) => {
        const active = i === sel;
        const b = el("button", {
          type: "button",
          style: `position:relative;display:flex;align-items:center;gap:8px;padding:6px 10px;border:none;border-radius:4px;cursor:pointer;font-size:0.83rem;font-weight:${active ? 600 : 500};background:${active ? "var(--md-secondary-container)" : "transparent"};color:${active ? "var(--md-on-secondary-container)" : "var(--md-on-surface)"};text-align:left;`,
          onClick: () => { sel = i; render(); },
        },
          active ? el("span", { style: "position:absolute;left:0;top:7px;bottom:7px;width:3px;border-radius:2px;background:var(--md-primary);" }) : null,
          el("span", null, ic),
          compact ? null : el("span", null, lbl)
        );
        listWrap.appendChild(b);
      });
      content.innerHTML = `<strong style="font-size:0.98rem;">${items[sel][0]} ${items[sel][1]}</strong><p style="font-size:0.82rem;color:var(--md-on-surface-variant);margin-top:6px;">Hacé clic en ☰ para colapsar el panel o cambiá de sección.</p>`;
    }
    render();
    stage.append(shell);
  }

  function demoTabs(stage, closable) {
    const tabs = ["Resumen", "Factura #1042", "Clientes"];
    let sel = 0;
    const bar = el("div", { class: "idemo-tabs" });
    const body = el("div", { class: "idemo-card", style: "margin-top:6px;font-size:0.85rem;" });
    function render() {
      bar.innerHTML = "";
      tabs.forEach((t, i) => {
        const b = el("button", {
          type: "button",
          class: "idemo-tab" + (i === sel ? " active" : ""),
          onClick: () => { sel = i; render(); },
        }, t);
        if (closable && tabs.length > 1) {
          b.appendChild(
            el("span", {
              style: "margin-left:8px;opacity:0.65;font-size:0.78rem;",
              onClick: (e) => {
                e.stopPropagation();
                tabs.splice(i, 1);
                sel = Math.min(sel, tabs.length - 1);
                render();
              },
            }, "×")
          );
        }
        bar.appendChild(b);
      });
      if (closable) {
        bar.appendChild(
          el("button", {
            type: "button",
            class: "idemo-tab",
            onClick: () => {
              tabs.push(`Doc #${tabs.length + 1}`);
              sel = tabs.length - 1;
              render();
            },
          }, "+")
        );
      }
      body.textContent = `Vista activa: ${tabs[sel]} — Probá cambiar de pestaña${closable ? ", cerrar con × o crear una nueva con +" : ""}.`;
    }
    render();
    stage.append(bar, body);
  }

  function demoBreadcrumb(stage) {
    const path = ["Inicio", "Administración", "Clientes", "Factura #1042"];
    const status = el("div", { class: "idemo-status" }, "Hacé clic en cualquier nivel de la ruta");
    const row = el("div", { class: "idemo-row", style: "gap:6px;" });
    path.forEach((seg, i) => {
      row.appendChild(
        el("button", {
          type: "button",
          class: "idemo-btn text",
          style: "padding:4px 8px;height:28px;",
          onClick: () => { status.textContent = `Navegando a: ${path.slice(0, i + 1).join(" › ")}`; },
        }, seg)
      );
      if (i < path.length - 1) row.appendChild(el("span", { style: "opacity:0.5;" }, "›"));
    });
    stage.append(row, status);
  }

  function demoExpander(stage) {
    let open = true;
    const card = el("div", { class: "idemo-card", style: "padding:0;overflow:hidden;" });
    const chev = el("span", { style: "transition:transform 0.2s;display:inline-block;transform:rotate(180deg);" }, "▾");
    const hdr = el("button", {
      type: "button",
      style: "width:100%;display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border:none;background:transparent;color:var(--md-on-surface);cursor:pointer;font-weight:600;font-size:0.9rem;",
      onClick: () => {
        open = !open;
        body.style.display = open ? "block" : "none";
        chev.style.transform = open ? "rotate(180deg)" : "rotate(0deg)";
      },
    }, el("span", null, isFluent() ? "⚙ Renderizado GPU y Mica" : "⚙ Renderizado GPU y Material 3"), chev);
    const body = el("div", { style: "padding:12px 16px;border-top:1px solid var(--md-outline-variant);font-size:0.84rem;color:var(--md-on-surface-variant);" },
      "Aceleración por hardware Skia a 60–120 FPS activa. Hacé clic en la cabecera para contraer o expandir."
    );
    card.append(hdr, body);
    stage.append(card);
  }

  function demoDialog(stage) {
    let open = false;
    const status = el("div", { class: "idemo-status" }, "Hacé clic en el botón para abrir el diálogo modal");
    const backdrop = el("div", { class: "idemo-modal-backdrop", style: "display:none;" });
    const modal = el("div", { class: "idemo-modal" },
      el("strong", { style: "font-size:0.98rem;" }, "¿Confirmar eliminación?"),
      el("p", { style: "font-size:0.84rem;color:var(--md-on-surface-variant);margin:8px 0 14px;" }, "Se anulará el comprobante #1042 y quedará registrado en auditoría."),
      el("div", { style: "display:flex;justify-content:flex-end;gap:8px;" },
        el("button", { type: "button", class: "idemo-btn outlined", onClick: () => { open = false; backdrop.style.display = "none"; status.textContent = "Cancelado"; } }, "Cancelar"),
        el("button", { type: "button", class: "idemo-btn primary", onClick: () => { open = false; backdrop.style.display = "none"; status.textContent = "Confirmado ✓"; } }, "Eliminar")
      )
    );
    backdrop.appendChild(modal);
    const trig = el("button", {
      type: "button",
      class: "idemo-btn primary",
      onClick: () => { open = !open; backdrop.style.display = open ? "flex" : "none"; },
    }, "Abrir diálogo interactivo");
    stage.append(trig, backdrop, status);
  }

  function demoToast(stage) {
    let n = 0;
    const box = el("div", { style: "min-height:36px;display:flex;align-items:center;" });
    const btn = el("button", {
      type: "button",
      class: "idemo-btn primary",
      onClick: () => {
        n++;
        box.innerHTML = "";
        const toast = el("div", {
          style: "padding:8px 14px;border-radius:6px;background:var(--md-inverse-surface);color:var(--md-inverse-on-surface);font-size:0.83rem;font-weight:600;box-shadow:var(--shadow-2);",
        }, `✓ Notificación #${n}: Cambios guardados correctamente`);
        box.appendChild(toast);
      },
    }, "Disparar notificación");
    stage.append(btn, box);
  }

  function demoAlert(stage) {
    const card = el("div", {
      class: "idemo-card",
      style: "display:flex;align-items:center;justify-content:space-between;gap:12px;border-left:3px solid var(--md-primary);",
    },
      el("span", { style: "font-size:0.86rem;" }, "ℹ️ Sincronización al día: todos los comprobantes están actualizados."),
      el("button", {
        type: "button",
        class: "idemo-btn text",
        style: "padding:2px 8px;height:26px;",
        onClick: () => { card.style.opacity = card.style.opacity === "0.35" ? "1" : "0.35"; },
      }, "✕")
    );
    stage.append(card);
  }

  function demoProgress(stage) {
    let pct = 68;
    const track = el("div", { style: "width:100%;max-width:380px;height:8px;border-radius:999px;background:var(--md-surface-container-highest);overflow:hidden;" });
    const fill = el("div", { style: `width:${pct}%;height:100%;background:var(--md-primary);transition:width 0.15s;` });
    track.appendChild(fill);
    const rng = el("input", {
      type: "range",
      min: "0",
      max: "100",
      value: String(pct),
      style: "width:100%;max-width:380px;accent-color:var(--md-primary);",
      onInput: () => {
        pct = Number(rng.value);
        fill.style.width = pct + "%";
        status.textContent = `Progreso: ${pct}%`;
      },
    });
    const status = el("div", { class: "idemo-status" }, `Progreso: ${pct}% (mové el slider)`);
    stage.append(track, rng, status);
  }

  function demoDataGrid(stage) {
    const base = [
      { id: 1001, cliente: "Acme Corp", estado: "Pagado", total: 14500 },
      { id: 1002, cliente: "Quantum Labs", estado: "Pagado", total: 28900 },
      { id: 1003, cliente: "Nova Sistemas", estado: "Pendiente", total: 9250 },
      { id: 1004, cliente: "Sur Logística", estado: "Pagado", total: 18400 },
    ];
    let asc = true;
    const col = el("div", { class: "idemo-col" });
    const search = el("input", { class: "idemo-input", placeholder: "Filtrar registros en vivo..." });
    const tbl = el("table", { class: "idemo-table" });
    const thead = el("thead", null, el("tr", null,
      el("th", null, "ID"),
      el("th", null, "Cliente"),
      el("th", null, "Estado"),
      el("th", { onClick: () => { asc = !asc; render(); } }, "Importe ↕")
    ));
    const tbody = el("tbody");
    tbl.append(thead, tbody);
    const foot = el("div", { class: "idemo-status" });
    function render() {
      const q = search.value.trim().toLowerCase();
      const rows = base
        .filter((r) => !q || r.cliente.toLowerCase().includes(q) || r.estado.toLowerCase().includes(q))
        .sort((a, b) => (asc ? a.total - b.total : b.total - a.total));
      tbody.innerHTML = "";
      rows.forEach((r) => {
        tbody.appendChild(el("tr", null, el("td", null, r.id), el("td", null, r.cliente), el("td", null, r.estado), el("td", null, `$ ${r.total.toLocaleString()}`)));
      });
      const sum = rows.reduce((a, r) => a + r.total, 0);
      foot.textContent = `${rows.length} filas · Total: $ ${sum.toLocaleString()}`;
    }
    search.addEventListener("input", render);
    render();
    col.append(search, tbl, foot);
    stage.append(col);
  }

  function demoTreeView(stage) {
    const status = el("div", { class: "idemo-status" }, "Expandí/contraé nodos del árbol");
    const tree = el("div", { class: "idemo-card", style: "font-size:0.86rem;" });
    const det = el("details", { open: "open" },
      el("summary", { style: "cursor:pointer;font-weight:600;" }, "📁 Plan de Cuentas"),
      el("div", { style: "padding-left:18px;margin-top:6px;display:flex;flex-direction:column;gap:4px;" },
        ...["📄 1.1 Caja y Bancos", "📄 1.2 Créditos por Ventas", "📄 2.1 Proveedores"].map((n) =>
          el("button", {
            type: "button",
            class: "idemo-btn text",
            style: "justify-content:flex-start;height:26px;padding:0 6px;",
            onClick: () => { status.textContent = `Nodo seleccionado: ${n}`; },
          }, n)
        )
      )
    );
    tree.appendChild(det);
    stage.append(tree, status);
  }

  function demoKanban(stage) {
    const cols = [["Por hacer", ["Factura #1045"]], ["En proceso", ["Sync SQLite"]], ["Hecho", ["Deploy v1.3"]]];
    const wrap = el("div", { style: "display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;max-width:520px;" });
    function render() {
      wrap.innerHTML = "";
      cols.forEach(([title, cards], ci) => {
        const box = el("div", { style: "padding:8px;border:1px solid var(--md-outline-variant);border-radius:6px;background:var(--md-surface-container-low);" },
          el("div", { style: "font-size:0.76rem;font-weight:700;margin-bottom:6px;color:var(--md-on-surface-variant);" }, `${title} (${cards.length})`)
        );
        cards.forEach((c, idx) => {
          box.appendChild(
            el("button", {
              type: "button",
              style: "width:100%;text-align:left;padding:6px 8px;margin-bottom:5px;border:1px solid var(--md-outline-variant);border-radius:4px;background:var(--md-surface);color:var(--md-on-surface);font-size:0.78rem;cursor:pointer;",
              title: "Clic para mover a la siguiente columna",
              onClick: () => {
                cards.splice(idx, 1);
                cols[(ci + 1) % cols.length][1].push(c);
                render();
              },
            }, `${c} →`)
          );
        });
        wrap.appendChild(box);
      });
    }
    render();
    stage.append(wrap, el("div", { class: "idemo-status" }, "Hacé clic en una tarjeta para moverla de columna"));
  }

  function demoStepper(stage) {
    const steps = ["Cliente", "Ítems", "Confirmar"];
    let cur = 0;
    const row = el("div", { class: "idemo-row", style: "gap:14px;" });
    const btns = el("div", { class: "idemo-row" });
    const status = el("div", { class: "idemo-status" });
    function render() {
      row.innerHTML = "";
      steps.forEach((s, i) => {
        row.appendChild(
          el("span", {
            class: "api-sector-chip",
            style: i === cur ? "background:var(--md-primary);color:var(--md-on-primary);" : "",
          }, `${i < cur ? "✓" : i + 1}. ${s}`)
        );
      });
      status.textContent = `Paso ${cur + 1} de ${steps.length}: ${steps[cur]}`;
    }
    btns.append(
      el("button", { type: "button", class: "idemo-btn outlined", onClick: () => { cur = Math.max(0, cur - 1); render(); } }, "← Anterior"),
      el("button", { type: "button", class: "idemo-btn primary", onClick: () => { cur = Math.min(steps.length - 1, cur + 1); render(); } }, "Siguiente →")
    );
    render();
    stage.append(row, btns, status);
  }

  function demoBarChart(stage) {
    const data = [["Q1", 42], ["Q2", 68], ["Q3", 55], ["Q4", 89]];
    const status = el("div", { class: "idemo-status" }, "Pasá el mouse o hacé clic sobre cada barra");
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 360 130");
    svg.setAttribute("class", "idemo-chart-svg");
    data.forEach(([lbl, val], i) => {
      const h = (val / 100) * 90;
      const x = 35 + i * 80;
      const y = 104 - h;
      const rect = document.createElementNS(ns, "rect");
      rect.setAttribute("x", x);
      rect.setAttribute("y", y);
      rect.setAttribute("width", "44");
      rect.setAttribute("height", h);
      rect.setAttribute("rx", "4");
      rect.setAttribute("fill", "var(--md-primary)");
      rect.setAttribute("class", "idemo-chart-bar");
      rect.addEventListener("mouseenter", () => { status.textContent = `${lbl}: $${val}k en ventas`; });
      rect.addEventListener("click", () => { status.textContent = `Seleccionado ${lbl}: $${val}k`; });
      const txt = document.createElementNS(ns, "text");
      txt.setAttribute("x", x + 22);
      txt.setAttribute("y", "122");
      txt.setAttribute("text-anchor", "middle");
      txt.setAttribute("fill", "currentColor");
      txt.setAttribute("font-size", "11");
      txt.textContent = lbl;
      svg.append(rect, txt);
    });
    stage.append(svg, status);
  }

  function demoLineChart(stage) {
    const pts = [["Ene", 28], ["Feb", 44], ["Mar", 39], ["Abr", 65], ["May", 58], ["Jun", 86]];
    const status = el("div", { class: "idemo-status" }, "Pasá el mouse sobre los puntos de la serie");
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 360 125");
    svg.setAttribute("class", "idemo-chart-svg");
    const coords = pts.map(([, v], i) => [30 + i * 60, 100 - (v / 100) * 82]);
    const poly = document.createElementNS(ns, "polyline");
    poly.setAttribute("fill", "none");
    poly.setAttribute("stroke", "var(--md-primary)");
    poly.setAttribute("stroke-width", "2.6");
    poly.setAttribute("points", coords.map(([x, y]) => `${x},${y}`).join(" "));
    svg.appendChild(poly);
    coords.forEach(([x, y], i) => {
      const c = document.createElementNS(ns, "circle");
      c.setAttribute("cx", x);
      c.setAttribute("cy", y);
      c.setAttribute("r", "5");
      c.setAttribute("fill", "var(--md-primary)");
      c.style.cursor = "pointer";
      c.addEventListener("mouseenter", () => { status.textContent = `${pts[i][0]}: ${pts[i][1]}k usuarios activos`; });
      svg.appendChild(c);
    });
    stage.append(svg, status);
  }

  function demoGauge(stage) {
    let val = 74;
    const status = el("div", { class: "idemo-status" }, `Rendimiento: ${val}%`);
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 200 115");
    svg.style.width = "190px";
    const bg = document.createElementNS(ns, "path");
    bg.setAttribute("d", "M 20 100 A 80 80 0 0 1 180 100");
    bg.setAttribute("fill", "none");
    bg.setAttribute("stroke", "var(--md-outline-variant)");
    bg.setAttribute("stroke-width", "14");
    bg.setAttribute("stroke-linecap", "round");
    const arc = document.createElementNS(ns, "path");
    arc.setAttribute("d", "M 20 100 A 80 80 0 0 1 180 100");
    arc.setAttribute("fill", "none");
    arc.setAttribute("stroke", "var(--md-primary)");
    arc.setAttribute("stroke-width", "14");
    arc.setAttribute("stroke-linecap", "round");
    const len = 251.3;
    arc.setAttribute("stroke-dasharray", String(len));
    arc.setAttribute("stroke-dashoffset", String(len * (1 - val / 100)));
    svg.append(bg, arc);
    const rng = el("input", {
      type: "range", min: "0", max: "100", value: String(val),
      style: "width:200px;accent-color:var(--md-primary);",
      onInput: () => {
        val = Number(rng.value);
        arc.setAttribute("stroke-dashoffset", String(len * (1 - val / 100)));
        status.textContent = `Rendimiento: ${val}%`;
      },
    });
    stage.append(svg, rng, status);
  }

  function demoLayout(stage, initialMode) {
    let mode = initialMode || "row";
    let gap = 8;
    const box = el("div", {
      style: "width:100%;max-width:340px;padding:10px;border:1px dashed var(--md-outline);border-radius:var(--idemo-radius);background:var(--md-surface);",
    });
    const status = el("div", { class: "idemo-status" }, "");
    function render() {
      box.innerHTML = "";
      box.style.display = mode === "grid" ? "grid" : "flex";
      box.style.flexDirection = mode === "column" ? "column" : "row";
      box.style.gridTemplateColumns = mode === "grid" ? "repeat(3, 1fr)" : "";
      box.style.gap = `${gap}px`;
      ["A", "B", "C", "D", "E", "F"].slice(0, mode === "grid" ? 6 : 3).forEach((lbl) => {
        box.appendChild(el("div", {
          style: "flex:1;padding:8px;text-align:center;border-radius:var(--idemo-radius-sm);background:var(--md-primary-container);color:var(--md-on-primary-container);font-weight:700;font-size:.82rem;",
        }, lbl));
      });
      status.textContent = `Layout: ${mode.toUpperCase()} · gap=${gap}px`;
    }
    const ctrl = el("div", { class: "idemo-row" });
    ["row", "column", "grid"].forEach((m) => {
      ctrl.appendChild(el("button", {
        type: "button", class: `idemo-btn ${m === mode ? "primary" : "outlined"}`,
        style: "padding:4px 10px;font-size:.76rem;",
        onClick: () => { mode = m; render(); },
      }, m));
    });
    ctrl.appendChild(el("input", {
      type: "range", min: "2", max: "20", value: String(gap),
      style: "width:80px;accent-color:var(--md-primary);",
      onInput: (e) => { gap = Number(e.target.value); render(); },
    }));
    stage.append(ctrl, box, status);
    render();
  }

  function demoCard(stage) {
    let variant = "Elevated";
    let likes = 12;
    const card = el("div", { class: "idemo-card", style: "width:100%;max-width:320px;transition:box-shadow .18s,background .18s;" });
    const status = el("div", { class: "idemo-status" }, "");
    function render() {
      card.style.boxShadow = variant === "Elevated" ? "0 8px 24px rgba(0,0,0,.14)" : "none";
      card.style.background = variant === "Filled" ? "var(--md-surface-container-highest)" : "var(--md-surface)";
      card.style.border = variant === "Outlined" ? "1.5px solid var(--md-outline)" : "1px solid var(--md-outline-variant)";
      card.innerHTML = "";
      card.append(
        el("div", { style: "font-weight:700;font-size:.92rem;margin-bottom:4px;" }, `Quantum Card (${variant})`),
        el("div", { style: "font-size:.8rem;color:var(--md-on-surface-variant);margin-bottom:10px;" }, "Superficie interactiva con elevación y acciones."),
        el("div", { class: "idemo-row", style: "justify-content:flex-start;" },
          el("button", { type: "button", class: "idemo-btn primary", style: "padding:4px 12px;font-size:.78rem;", onClick: () => { likes += 1; render(); } }, `♥ Me gusta (${likes})`),
          el("button", { type: "button", class: "idemo-btn tonal", style: "padding:4px 12px;font-size:.78rem;", onClick: () => { variant = variant === "Elevated" ? "Filled" : variant === "Filled" ? "Outlined" : "Elevated"; render(); } }, "Cambiar variante")
        )
      );
      status.textContent = `Variante: ${variant} · Likes: ${likes}`;
    }
    stage.append(card, status);
    render();
  }

  function demoMasterDetail(stage) {
    const items = [
      { id: "INV-1042", title: "Factura Acme Corp", detail: "$4,820.00 · Estado: Pagada · Vencimiento: 15/12" },
      { id: "INV-1043", title: "Suscripción Cloud GPU", detail: "$1,250.00 · Estado: Pendiente · 4 nodos activos" },
      { id: "INV-1044", title: "Licencia Enterprise", detail: "$9,400.00 · Estado: Aprobada · 50 puestos" },
    ];
    let sel = 0;
    const wrap = el("div", { style: "display:flex;gap:10px;width:100%;max-width:420px;border:1px solid var(--md-outline-variant);border-radius:var(--idemo-radius);overflow:hidden;background:var(--md-surface);" });
    const left = el("div", { style: "width:44%;border-right:1px solid var(--md-outline-variant);display:flex;flex-direction:column;" });
    const right = el("div", { style: "flex:1;padding:12px;font-size:.82rem;" });
    function render() {
      left.innerHTML = "";
      items.forEach((it, idx) => {
        left.appendChild(el("button", {
          type: "button",
          style: `text-align:left;padding:8px 10px;border:none;cursor:pointer;font-size:.78rem;background:${idx === sel ? "var(--md-primary-container)" : "transparent"};color:${idx === sel ? "var(--md-on-primary-container)" : "var(--md-on-surface)"};font-weight:${idx === sel ? "700" : "500"};`,
          onClick: () => { sel = idx; render(); },
        }, it.title));
      });
      const cur = items[sel];
      right.innerHTML = `<div style="font-size:.72rem;color:var(--md-primary);font-weight:700;">${cur.id}</div><div style="font-weight:700;margin:2px 0 6px;">${cur.title}</div><div style="color:var(--md-on-surface-variant);">${cur.detail}</div>`;
    }
    wrap.append(left, right);
    stage.append(wrap);
    render();
  }

  function demoListView(stage) {
    const rows = ["Dashboard Analytics", "Clientes CRM", "Facturación AFIP", "Inventario Stock", "Reportes PDF", "Configuración"];
    let active = 0;
    const list = el("div", { style: "width:100%;max-width:300px;max-height:132px;overflow-y:auto;border:1px solid var(--md-outline-variant);border-radius:var(--idemo-radius);background:var(--md-surface);" });
    const status = el("div", { class: "idemo-status" }, "");
    function render() {
      list.innerHTML = "";
      rows.forEach((r, i) => {
        list.appendChild(el("div", {
          style: `padding:7px 12px;cursor:pointer;font-size:.82rem;display:flex;justify-content:space-between;background:${i === active ? "var(--md-primary-container)" : "transparent"};color:${i === active ? "var(--md-on-primary-container)" : "var(--md-on-surface)"};font-weight:${i === active ? "700" : "400"};border-bottom:1px solid var(--md-outline-variant);`,
          onClick: () => { active = i; render(); },
        }, r, el("span", { style: "opacity:.6;font-size:.72rem;" }, `#${i + 1}`)));
      });
      status.textContent = `Seleccionado: ${rows[active]} (scroll habilitado)`;
    }
    stage.append(list, status);
    render();
  }

  function demoTypography(stage) {
    const scales = [
      ["Display", "1.35rem", "800"],
      ["Headline", "1.12rem", "700"],
      ["Title", "0.96rem", "600"],
      ["Body", "0.84rem", "400"],
    ];
    let idx = 1;
    const sample = el("div", { style: "padding:10px 14px;border-radius:var(--idemo-radius);background:var(--md-surface);border:1px solid var(--md-outline-variant);width:100%;max-width:340px;text-align:center;" });
    const ctrl = el("div", { class: "idemo-row" });
    function render() {
      const [name, size, weight] = scales[idx];
      sample.innerHTML = `<div style="font-size:${size};font-weight:${weight};">QuantumGUI Typography</div><hr style="border:none;border-top:1px solid var(--md-outline-variant);margin:8px 0;"/><div style="font-size:.75rem;color:var(--md-on-surface-variant);">Escala activa: ${name} (${size} · w${weight})</div>`;
    }
    scales.forEach(([name], i) => {
      ctrl.appendChild(el("button", {
        type: "button", class: "idemo-btn outlined", style: "padding:4px 10px;font-size:.76rem;",
        onClick: () => { idx = i; render(); },
      }, name));
    });
    stage.append(ctrl, sample);
    render();
  }

  function demoWindowTheme(stage) {
    const accents = isFluent()
      ? [["#0067C0", "Fluent Blue"], ["#6750A4", "Purple"], ["#007867", "Emerald"], ["#C43E1C", "Amber Red"]]
      : [["#6750A4", "Material Purple"], ["#006D5B", "Teal M3"], ["#0061A4", "Ocean M3"], ["#B3261E", "Crimson M3"]];
    let cur = accents[0];
    const win = el("div", { style: "width:100%;max-width:360px;border:1px solid var(--md-outline-variant);border-radius:var(--idemo-radius);overflow:hidden;background:var(--md-surface);box-shadow:0 6px 18px rgba(0,0,0,.08);" });
    const bar = el("div", { style: "display:flex;align-items:center;justify-content:space-between;padding:6px 10px;font-size:.78rem;font-weight:700;color:#fff;" });
    const body = el("div", { style: "padding:12px;font-size:.8rem;color:var(--md-on-surface-variant);" });
    const swatches = el("div", { class: "idemo-row" });
    function render() {
      bar.style.background = cur[0];
      bar.innerHTML = `<span>QuantumGUI App — ${cur[1]}</span><span style="letter-spacing:4px;">─ □ ×</span>`;
      body.textContent = `Acento activo: ${cur[0]} · Barra de título y tema sincronizados en tiempo real.`;
    }
    accents.forEach((a) => {
      swatches.appendChild(el("button", {
        type: "button",
        style: `width:24px;height:24px;border-radius:999px;border:2px solid var(--md-surface);box-shadow:0 0 0 1.5px ${a[0]};background:${a[0]};cursor:pointer;`,
        title: a[1],
        onClick: () => { cur = a; render(); },
      }));
    });
    win.append(bar, body);
    stage.append(win, swatches);
    render();
  }

  function demoDropZone(stage) {
    const files = ["reporte_q4.xlsx (420 KB)", "logo_vector.svg (18 KB)"];
    const samples = ["contrato.pdf (1.2 MB)", "clientes.csv (85 KB)", "captura.png (310 KB)"];
    let nextIdx = 0;
    const zone = el("div", {
      style: "width:100%;max-width:360px;padding:12px;border:2px dashed var(--md-primary);border-radius:var(--idemo-radius);text-align:center;cursor:pointer;background:var(--md-surface);",
      onClick: () => {
        files.push(samples[nextIdx % samples.length]);
        nextIdx += 1;
        render();
      },
    }, "📁 Hacé clic para adjuntar un archivo de prueba");
    const list = el("div", { class: "idemo-row", style: "max-width:360px;" });
    function render() {
      list.innerHTML = "";
      files.forEach((f, i) => {
        list.appendChild(el("span", {
          style: "display:inline-flex;align-items:center;gap:6px;padding:3px 9px;border-radius:999px;background:var(--md-primary-container);color:var(--md-on-primary-container);font-size:.74rem;font-weight:600;",
        }, f, el("button", {
          type: "button", style: "border:none;background:none;color:inherit;cursor:pointer;font-weight:700;",
          onClick: () => { files.splice(i, 1); render(); },
        }, "×")));
      });
    }
    stage.append(zone, list);
    render();
  }

  function demoCarousel(stage) {
    const slides = [
      ["Renderizado GPU 120 FPS", "linear-gradient(135deg,#6750A4,#38BDF8)"],
      [isFluent() ? "Windows 11 Mica Nativo" : "Material Design 3 Expressive", isFluent() ? "linear-gradient(135deg,#0067C0,#00B4D8)" : "linear-gradient(135deg,#6750A4,#D0BCFF)"],
      ["18 Gráficos BI Interactivos", "linear-gradient(135deg,#007867,#10B981)"],
      ["DataGrid 100,000 Filas", "linear-gradient(135deg,#B45309,#F59E0B)"],
    ];
    let idx = 0;
    const card = el("div", { style: "width:100%;max-width:340px;height:86px;border-radius:var(--idemo-radius);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:.95rem;transition:background .25s;" });
    const nav = el("div", { class: "idemo-row" });
    function render() {
      card.style.background = slides[idx][1];
      card.textContent = `${idx + 1}/${slides.length} · ${slides[idx][0]}`;
    }
    nav.append(
      el("button", { type: "button", class: "idemo-btn outlined", style: "padding:4px 12px;font-size:.78rem;", onClick: () => { idx = (idx - 1 + slides.length) % slides.length; render(); } }, "← Anterior"),
      el("button", { type: "button", class: "idemo-btn primary", style: "padding:4px 12px;font-size:.78rem;", onClick: () => { idx = (idx + 1) % slides.length; render(); } }, "Siguiente →")
    );
    stage.append(card, nav);
    render();
  }

  function demoCodeMarkdown(stage) {
    const snippets = [
      ["Python", "from quantumgui import Window, Button\nButton('Guardar', on_click=save)"],
      ["Markdown", "# QuantumGUI v1.3\n- **GPU Skia** nativo\n- *122 controles* M3 + Fluent 2"],
    ];
    let idx = 0;
    const pre = el("pre", { style: "width:100%;max-width:380px;margin:0;padding:10px 12px;border-radius:var(--idemo-radius);background:#111827;color:#E5E7EB;font-size:.76rem;overflow-x:auto;font-family:monospace;" });
    const status = el("div", { class: "idemo-status" }, "");
    function render() {
      pre.textContent = snippets[idx][1];
      status.textContent = `Vista activa: ${snippets[idx][0]}`;
    }
    const ctrl = el("div", { class: "idemo-row" },
      el("button", { type: "button", class: "idemo-btn tonal", style: "padding:4px 10px;font-size:.76rem;", onClick: () => { idx = (idx + 1) % snippets.length; render(); } }, "Alternar Python / Markdown"),
      el("button", { type: "button", class: "idemo-btn outlined", style: "padding:4px 10px;font-size:.76rem;", onClick: () => { status.textContent = "✓ Código copiado al portapapeles"; } }, "Copiar")
    );
    stage.append(ctrl, pre, status);
    render();
  }

  function demoVectorCanvas(stage) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 340 100");
    svg.style.cssText = "width:100%;max-width:340px;height:100px;background:var(--md-surface);border:1px solid var(--md-outline-variant);border-radius:var(--idemo-radius);";
    let count = 0;
    const status = el("div", { class: "idemo-status" }, "Agregá primitivas vectoriales al lienzo SVG");
    function addShape(kind) {
      const x = 35 + ((count * 52) % 270);
      const y = 30 + ((count * 23) % 45);
      const colors = ["#6750A4", "#0067C0", "#007867", "#D97706"];
      const color = colors[count % colors.length];
      let node;
      if (kind === "circle") {
        node = document.createElementNS(ns, "circle");
        node.setAttribute("cx", x); node.setAttribute("cy", y); node.setAttribute("r", "16");
      } else {
        node = document.createElementNS(ns, "rect");
        node.setAttribute("x", x - 14); node.setAttribute("y", y - 12); node.setAttribute("width", "28"); node.setAttribute("height", "24"); node.setAttribute("rx", "5");
      }
      node.setAttribute("fill", color); node.setAttribute("opacity", "0.85");
      svg.appendChild(node);
      count += 1;
      status.textContent = `Objetos vectoriales en escena: ${count}`;
    }
    addShape("circle"); addShape("rect");
    const ctrl = el("div", { class: "idemo-row" },
      el("button", { type: "button", class: "idemo-btn primary", style: "padding:4px 10px;font-size:.76rem;", onClick: () => addShape("circle") }, "+ Círculo"),
      el("button", { type: "button", class: "idemo-btn tonal", style: "padding:4px 10px;font-size:.76rem;", onClick: () => addShape("rect") }, "+ Rectángulo"),
      el("button", { type: "button", class: "idemo-btn outlined", style: "padding:4px 10px;font-size:.76rem;", onClick: () => { svg.innerHTML = ""; count = 0; status.textContent = "Lienzo limpio"; } }, "Limpiar")
    );
    stage.append(svg, ctrl, status);
  }

  function demoBadgeAvatar(stage) {
    let unread = 3;
    const states = [["Online", "#10B981"], ["Ocupado", "#EF4444"], ["Ausente", "#F59E0B"]];
    let stIdx = 0;
    const row = el("div", { class: "idemo-row" });
    const status = el("div", { class: "idemo-status" }, "");
    function render() {
      row.innerHTML = "";
      const [label, color] = states[stIdx];
      const av = el("div", { style: "position:relative;width:42px;height:42px;border-radius:999px;background:var(--md-primary);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.9rem;" },
        "PL",
        el("span", { style: `position:absolute;right:0;bottom:0;width:12px;height:12px;border-radius:999px;background:${color};border:2px solid var(--md-surface);` })
      );
      const badge = el("span", { style: "padding:3px 9px;border-radius:999px;background:#EF4444;color:#fff;font-size:.75rem;font-weight:700;" }, `${unread} alertas`);
      row.append(
        av, badge,
        el("button", { type: "button", class: "idemo-btn tonal", style: "padding:4px 10px;font-size:.76rem;", onClick: () => { unread += 1; render(); } }, "+1 Badge"),
        el("button", { type: "button", class: "idemo-btn outlined", style: "padding:4px 10px;font-size:.76rem;", onClick: () => { stIdx = (stIdx + 1) % states.length; render(); } }, `Estado: ${label}`)
      );
      status.textContent = `Presencia: ${label} · Notificaciones: ${unread}`;
    }
    stage.append(row, status);
    render();
  }

  function demoEmptyStatus(stage) {
    let items = 0;
    const box = el("div", { style: "width:100%;max-width:340px;padding:12px;border:1px solid var(--md-outline-variant);border-radius:var(--idemo-radius);text-align:center;background:var(--md-surface);" });
    const bar = el("div", { style: "width:100%;max-width:340px;padding:5px 10px;border-radius:var(--idemo-radius-sm);background:var(--md-surface-container-highest);font-size:.74rem;display:flex;justify-content:space-between;color:var(--md-on-surface-variant);" });
    function render() {
      box.innerHTML = "";
      if (items === 0) {
        box.append(
          el("div", { style: "font-weight:700;font-size:.86rem;margin-bottom:4px;" }, "Sin registros todavía"),
          el("div", { style: "font-size:.76rem;color:var(--md-on-surface-variant);margin-bottom:8px;" }, "Creá el primer elemento para salir del estado vacío."),
          el("button", { type: "button", class: "idemo-btn primary", style: "padding:4px 12px;font-size:.78rem;", onClick: () => { items = 3; render(); } }, "+ Crear registro")
        );
      } else {
        box.append(
          el("div", { style: "font-weight:700;font-size:.86rem;color:var(--md-primary);margin-bottom:6px;" }, `✓ ${items} registros cargados`),
          el("button", { type: "button", class: "idemo-btn outlined", style: "padding:4px 10px;font-size:.76rem;", onClick: () => { items = 0; render(); } }, "Vaciar lista")
        );
      }
      bar.innerHTML = `<span>● Conectado · UTF-8</span><span>Registros: ${items} · GPU 60 FPS</span>`;
    }
    stage.append(box, bar);
    render();
  }

  function demoHeatmapGantt(stage) {
    const vals = [18, 42, 75, 92, 54, 29, 64, 88, 35, 70, 96, 48];
    const grid = el("div", { style: "display:grid;grid-template-columns:repeat(6,1fr);gap:5px;width:100%;max-width:320px;" });
    const status = el("div", { class: "idemo-status" }, "Pasá el mouse o hacé clic sobre cada celda de datos");
    vals.forEach((v, i) => {
      const alpha = (0.18 + (v / 100) * 0.82).toFixed(2);
      const cell = el("button", {
        type: "button",
        style: `height:34px;border:none;border-radius:6px;cursor:pointer;background:var(--md-primary);opacity:${alpha};color:#fff;font-weight:700;font-size:.74rem;`,
        onClick: () => { status.textContent = `Celda #${i + 1}: intensidad ${v}%`; },
      }, String(v));
      cell.addEventListener("mouseenter", () => { status.textContent = `Celda #${i + 1}: intensidad ${v}%`; });
      grid.appendChild(cell);
    });
    stage.append(grid, status);
  }

  function demoPropertyTimeline(stage) {
    let title = "Botón Principal";
    let width = 180;
    const preview = el("div", { style: "padding:8px 14px;border-radius:var(--idemo-radius);background:var(--md-primary);color:#fff;font-weight:700;font-size:.82rem;text-align:center;transition:width .15s;" });
    const form = el("div", { class: "idemo-row" });
    const inp = el("input", { class: "idemo-input", value: title, style: "width:150px;padding:4px 8px;font-size:.78rem;" });
    const rng = el("input", { type: "range", min: "110", max: "280", value: String(width), style: "width:100px;accent-color:var(--md-primary);" });
    function render() {
      preview.textContent = title || "Sin texto";
      preview.style.width = `${width}px`;
    }
    inp.addEventListener("input", () => { title = inp.value; render(); });
    rng.addEventListener("input", () => { width = Number(rng.value); render(); });
    form.append(inp, rng);
    stage.append(form, preview);
    render();
  }

  function demoState(stage) {
    let count = 3;
    let price = 25;
    const out = el("div", { style: "padding:10px 14px;border-radius:var(--idemo-radius);background:var(--md-surface);border:1px solid var(--md-outline-variant);font-size:.82rem;text-align:center;min-width:260px;" });
    const ctrl = el("div", { class: "idemo-row" });
    function render() {
      out.innerHTML = `<div><code>qty = Signal(${count})</code> · <code>price = $${price}</code></div><div style="margin-top:4px;font-weight:700;color:var(--md-primary);">Computed total: $${count * price}</div>`;
    }
    ctrl.append(
      el("button", { type: "button", class: "idemo-btn outlined", style: "padding:4px 10px;font-size:.78rem;", onClick: () => { if (count > 0) count -= 1; render(); } }, "−1"),
      el("button", { type: "button", class: "idemo-btn primary", style: "padding:4px 10px;font-size:.78rem;", onClick: () => { count += 1; render(); } }, "+1"),
      el("button", { type: "button", class: "idemo-btn tonal", style: "padding:4px 10px;font-size:.78rem;", onClick: () => { price = price === 25 ? 40 : 25; render(); } }, "Cambiar precio")
    );
    stage.append(out, ctrl);
    render();
  }

  function demoIcons(stage) {
    const icons = [["🏠", "home"], ["⚙️", "settings"], ["🔍", "search"], ["📊", "bar_chart"], ["🔒", "lock"], ["⚡", "bolt"], ["📁", "folder"], ["✉️", "mail"]];
    let size = 22;
    let selected = "bolt";
    const grid = el("div", { class: "idemo-row", style: "max-width:340px;" });
    const status = el("div", { class: "idemo-status" }, "");
    function render() {
      grid.innerHTML = "";
      icons.forEach(([glyph, name]) => {
        grid.appendChild(el("button", {
          type: "button",
          style: `width:42px;height:42px;border-radius:var(--idemo-radius-sm);border:1px solid ${selected === name ? "var(--md-primary)" : "var(--md-outline-variant)"};background:${selected === name ? "var(--md-primary-container)" : "var(--md-surface)"};font-size:${size}px;cursor:pointer;display:flex;align-items:center;justify-content:center;`,
          title: name,
          onClick: () => { selected = name; render(); },
        }, glyph));
      });
      status.textContent = `Icon("${selected}", size=${size})`;
    }
    const rng = el("input", { type: "range", min: "16", max: "28", value: String(size), style: "width:140px;accent-color:var(--md-primary);", onInput: (e) => { size = Number(e.target.value); render(); } });
    stage.append(grid, rng, status);
    render();
  }

  function demoMotion(stage) {
    const track = el("div", { style: "width:100%;max-width:320px;height:42px;border-radius:999px;background:var(--md-surface-container-highest);position:relative;padding:5px;border:1px solid var(--md-outline-variant);" });
    const ball = el("div", { style: "width:30px;height:30px;border-radius:999px;background:var(--md-primary);transition:transform 420ms cubic-bezier(0.34,1.56,0.64,1);transform:translateX(0px);" });
    track.appendChild(ball);
    let moved = false;
    let curve = "Spring Expressive";
    const status = el("div", { class: "idemo-status" }, `Curva activa: ${curve}`);
    const ctrl = el("div", { class: "idemo-row" },
      el("button", {
        type: "button", class: "idemo-btn primary", style: "padding:5px 12px;font-size:.78rem;",
        onClick: () => {
          moved = !moved;
          ball.style.transform = moved ? "translateX(276px)" : "translateX(0px)";
        },
      }, "▶ Animar"),
      el("button", {
        type: "button", class: "idemo-btn tonal", style: "padding:5px 12px;font-size:.78rem;",
        onClick: () => {
          const altCurve = isFluent() ? "Fluent Decelerate" : "Standard Decelerate";
          curve = curve === "Spring Expressive" ? altCurve : "Spring Expressive";
          ball.style.transition = curve === "Spring Expressive"
            ? "transform 420ms cubic-bezier(0.34,1.56,0.64,1)"
            : "transform 250ms cubic-bezier(0,0,0,1)";
          status.textContent = `Curva activa: ${curve}`;
        },
      }, "Cambiar curva")
    );
    stage.append(track, ctrl, status);
  }

  function demoRouter(stage) {
    const routes = [
      ["/dashboard", "Dashboard Principal · KPIs en vivo"],
      ["/clientes/42", "Cliente #42 · Acme Corp S.A."],
      ["/reportes", "Reportes · Exportación PDF/XLSX"],
    ];
    let idx = 0;
    const urlBar = el("div", { style: "width:100%;max-width:360px;padding:6px 10px;border-radius:var(--idemo-radius-sm);background:var(--md-surface-container-highest);font-family:monospace;font-size:.78rem;border:1px solid var(--md-outline-variant);" });
    const view = el("div", { style: "width:100%;max-width:360px;padding:10px 12px;border-radius:var(--idemo-radius);background:var(--md-surface);border:1px solid var(--md-outline-variant);font-size:.82rem;" });
    const nav = el("div", { class: "idemo-row" });
    function render() {
      urlBar.textContent = `app://${routes[idx][0]}`;
      view.textContent = routes[idx][1];
    }
    routes.forEach(([r], i) => {
      nav.appendChild(el("button", { type: "button", class: "idemo-btn outlined", style: "padding:4px 10px;font-size:.75rem;", onClick: () => { idx = i; render(); } }, r));
    });
    stage.append(nav, urlBar, view);
    render();
  }

  function demoEnterpriseForm(stage) {
    const nameInp = el("input", { class: "idemo-input", placeholder: "Nombre completo", value: "Ana García", style: "max-width:170px;" });
    const emailInp = el("input", { class: "idemo-input", placeholder: "Email", value: "ana@empresa.com", style: "max-width:170px;" });
    const status = el("div", { class: "idemo-status" }, "Completá y validá el formulario");
    const row = el("div", { class: "idemo-row" }, nameInp, emailInp);
    const btn = el("button", {
      type: "button", class: "idemo-btn primary", style: "padding:5px 14px;font-size:.8rem;",
      onClick: () => {
        if (!nameInp.value.trim()) status.textContent = "⚠ El nombre es obligatorio";
        else if (!emailInp.value.includes("@")) status.textContent = "⚠ Ingresá un email válido";
        else status.textContent = `✓ Formulario válido para ${nameInp.value.trim()}`;
      },
    }, "Validar y Guardar");
    stage.append(row, btn, status);
  }

  function demoNotificationDrawer(stage) {
    const items = [
      { txt: "Factura #1089 pagada ($3,400)", unread: true },
      { txt: "Backup SQLite completado", unread: true },
      { txt: "Nueva versión v1.3.1 lista", unread: false },
    ];
    const list = el("div", { style: "width:100%;max-width:340px;display:flex;flex-direction:column;gap:5px;" });
    const status = el("div", { class: "idemo-status" }, "");
    function render() {
      list.innerHTML = "";
      const unreadCount = items.filter((i) => i.unread).length;
      items.forEach((it) => {
        list.appendChild(el("div", {
          style: `padding:7px 10px;border-radius:var(--idemo-radius-sm);border:1px solid var(--md-outline-variant);background:${it.unread ? "var(--md-primary-container)" : "var(--md-surface)"};font-size:.78rem;display:flex;justify-content:space-between;cursor:pointer;`,
          onClick: () => { it.unread = !it.unread; render(); },
        }, it.txt, el("span", { style: "font-weight:700;font-size:.7rem;" }, it.unread ? "● Nuevo" : "✓ Leído")));
      });
      status.textContent = `Sin leer: ${unreadCount} · Hacé clic en una notificación para marcarla`;
    }
    stage.append(list, status);
    render();
  }

  function demoFilterBar(stage) {
    const data = [
      ["Laptop Pro", "Hardware"], ["Licencia Cloud", "Software"], ["Monitor 4K", "Hardware"],
      ["Soporte 24/7", "Servicios"], ["SDK Enterprise", "Software"],
    ];
    let cat = "Todos";
    const chips = el("div", { class: "idemo-row" });
    const out = el("div", { style: "width:100%;max-width:340px;display:flex;flex-wrap:wrap;gap:6px;justify-content:center;" });
    function render() {
      chips.innerHTML = "";
      ["Todos", "Hardware", "Software", "Servicios"].forEach((c) => {
        chips.appendChild(el("button", {
          type: "button", class: `idemo-btn ${c === cat ? "primary" : "outlined"}`, style: "padding:4px 10px;font-size:.76rem;",
          onClick: () => { cat = c; render(); },
        }, c));
      });
      out.innerHTML = "";
      data.filter(([, g]) => cat === "Todos" || g === cat).forEach(([n, g]) => {
        out.appendChild(el("span", { style: "padding:4px 10px;border-radius:var(--idemo-radius-sm);background:var(--md-surface);border:1px solid var(--md-outline-variant);font-size:.76rem;" }, `${n} (${g})`));
      });
    }
    stage.append(chips, out);
    render();
  }

  function demoTaskRunner(stage) {
    let pct = 0;
    let timer = null;
    const barWrap = el("div", { style: "width:100%;max-width:300px;height:10px;border-radius:999px;background:var(--md-surface-container-highest);overflow:hidden;" });
    const bar = el("div", { style: "height:100%;width:0%;background:var(--md-primary);transition:width .15s;" });
    barWrap.appendChild(bar);
    const status = el("div", { class: "idemo-status" }, "Listo para ejecutar tarea en segundo plano");
    const ctrl = el("div", { class: "idemo-row" },
      el("button", {
        type: "button", class: "idemo-btn primary", style: "padding:4px 12px;font-size:.78rem;",
        onClick: () => {
          if (timer) clearInterval(timer);
          pct = 0;
          bar.style.width = "0%";
          status.textContent = "Procesando lote en worker...";
          timer = setInterval(() => {
            pct = Math.min(100, pct + 20);
            bar.style.width = `${pct}%`;
            status.textContent = pct < 100 ? `Progreso: ${pct}%` : "✓ Tarea completada sin bloquear la UI";
            if (pct >= 100) { clearInterval(timer); timer = null; }
          }, 220);
        },
      }, "▶ Ejecutar Worker"),
      el("button", {
        type: "button", class: "idemo-btn outlined", style: "padding:4px 10px;font-size:.78rem;",
        onClick: () => { if (timer) { clearInterval(timer); timer = null; } pct = 0; bar.style.width = "0%"; status.textContent = "Cancelado"; },
      }, "Cancelar")
    );
    stage.append(barWrap, ctrl, status);
  }

  function demoExportReport(stage) {
    let fmt = "PDF";
    const status = el("div", { class: "idemo-status" }, "Elegí un formato y generá una vista previa");
    const ctrl = el("div", { class: "idemo-row" },
      el("button", { type: "button", class: "idemo-btn primary", style: "padding:5px 12px;font-size:.78rem;", onClick: () => { fmt = "PDF"; status.textContent = "✓ Reporte_Ventas_2026.pdf generado (4 páginas · 182 KB)"; } }, "📄 Exportar PDF"),
      el("button", { type: "button", class: "idemo-btn tonal", style: "padding:5px 12px;font-size:.78rem;", onClick: () => { fmt = "XLSX"; status.textContent = "✓ Ventas_2026.xlsx generado (1,240 filas · 3 hojas)"; } }, "📊 Exportar Excel")
    );
    stage.append(ctrl, status);
  }

  function demoRbac(stage) {
    const perms = {
      Admin: ["Leer", "Crear", "Editar", "Eliminar", "Auditar"],
      Editor: ["Leer", "Crear", "Editar"],
      Viewer: ["Leer"],
    };
    let role = "Admin";
    const btns = el("div", { class: "idemo-row" });
    const badges = el("div", { class: "idemo-row" });
    function render() {
      btns.innerHTML = "";
      Object.keys(perms).forEach((r) => {
        btns.appendChild(el("button", {
          type: "button", class: `idemo-btn ${r === role ? "primary" : "outlined"}`, style: "padding:4px 10px;font-size:.76rem;",
          onClick: () => { role = r; render(); },
        }, r));
      });
      badges.innerHTML = "";
      ["Leer", "Crear", "Editar", "Eliminar", "Auditar"].forEach((p) => {
        const ok = perms[role].includes(p);
        badges.appendChild(el("span", {
          style: `padding:3px 9px;border-radius:999px;font-size:.73rem;font-weight:700;background:${ok ? "var(--md-primary-container)" : "var(--md-surface-container-highest)"};color:${ok ? "var(--md-on-primary-container)" : "var(--md-on-surface-variant)"};opacity:${ok ? "1" : ".5"};`,
        }, `${ok ? "✓" : "✕"} ${p}`));
      });
    }
    stage.append(btns, badges);
    render();
  }

  function demoI18nPrefs(stage) {
    const locales = {
      ES: { greeting: "Bienvenido al panel", total: "$ 12.450,00 ARS" },
      EN: { greeting: "Welcome to dashboard", total: "$12,450.00 USD" },
      PT: { greeting: "Bem-vindo ao painel", total: "R$ 12.450,00 BRL" },
    };
    let loc = "ES";
    const ctrl = el("div", { class: "idemo-row" });
    const box = el("div", { style: "padding:9px 14px;border-radius:var(--idemo-radius);background:var(--md-surface);border:1px solid var(--md-outline-variant);font-size:.82rem;text-align:center;" });
    function render() {
      ctrl.innerHTML = "";
      Object.keys(locales).forEach((k) => {
        ctrl.appendChild(el("button", {
          type: "button", class: `idemo-btn ${k === loc ? "primary" : "outlined"}`, style: "padding:4px 10px;font-size:.76rem;",
          onClick: () => { loc = k; render(); },
        }, k));
      });
      box.innerHTML = `<strong>${locales[loc].greeting}</strong><div style="color:var(--md-primary);font-weight:700;margin-top:3px;">${locales[loc].total}</div>`;
    }
    stage.append(ctrl, box);
    render();
  }

  function demoRuleAudit(stage) {
    let amount = 1200;
    const log = ["19:30 · Regla evaluada: VIP 15% OFF"];
    const rng = el("input", { type: "range", min: "100", max: "2500", step: "100", value: String(amount), style: "width:180px;accent-color:var(--md-primary);" });
    const out = el("div", { style: "font-size:.8rem;font-weight:700;color:var(--md-primary);" });
    const hist = el("div", { style: "width:100%;max-width:340px;font-family:monospace;font-size:.72rem;background:var(--md-surface);border:1px solid var(--md-outline-variant);border-radius:var(--idemo-radius-sm);padding:6px 9px;" });
    function render() {
      const disc = amount >= 1000 ? 15 : amount >= 500 ? 5 : 0;
      out.textContent = `Pedido: $${amount} → Descuento automático: ${disc}%`;
      hist.innerHTML = log.slice(-3).map((l) => `<div>${l}</div>`).join("");
    }
    rng.addEventListener("input", () => {
      amount = Number(rng.value);
      const disc = amount >= 1000 ? 15 : amount >= 500 ? 5 : 0;
      log.push(`Audit · amount=$${amount} -> discount=${disc}%`);
      render();
    });
    stage.append(rng, out, hist);
    render();
  }

  function demoShortcutsCli(stage) {
    const cmds = [
      ["quantumgui new mi_app", "✓ Proyecto 'mi_app' creado con plantilla Material 3 + Fluent 2"],
      ["quantumgui doctor", "✓ Python 3.12 · Skia GPU OK · Direct3D/OpenGL 120 FPS"],
      ["Ctrl+K", "⚡ Command Palette abierto (24 acciones registradas)"],
    ];
    const term = el("div", { style: "width:100%;max-width:360px;padding:9px 12px;border-radius:var(--idemo-radius);background:#111827;color:#10B981;font-family:monospace;font-size:.75rem;" }, "$ Listo. Hacé clic en un comando o atajo.");
    const ctrl = el("div", { class: "idemo-row" });
    cmds.forEach(([cmd, res]) => {
      ctrl.appendChild(el("button", {
        type: "button", class: "idemo-btn outlined", style: "padding:4px 10px;font-size:.74rem;font-family:monospace;",
        onClick: () => { term.textContent = `$ ${cmd}\n${res}`; },
      }, cmd));
    });
    stage.append(ctrl, term);
  }

  function demoToolbar(stage) {
    let variant = "floating";
    let styleMode = "standard";
    const active = { bold: true, italic: false, underline: false };
    const status = el("div", { class: "idemo-status" }, "Toolbar M3 Expressive · Modo: floating (standard)");

    const bar = el("div", {});
    function render() {
      bar.innerHTML = "";
      const isFloating = variant === "floating";
      const isVibrant = styleMode === "vibrant";
      bar.style.cssText = [
        "display:flex;align-items:center;gap:4px;padding:6px 10px;transition:all .2s;",
        isFloating ? "border-radius:999px;box-shadow:0 6px 20px rgba(0,0,0,.14);" : "width:100%;max-width:420px;border-radius:var(--idemo-radius-sm);justify-content:space-between;",
        isVibrant
          ? "background:var(--md-primary-container);color:var(--md-on-primary-container);border:1px solid var(--md-primary);"
          : "background:var(--md-surface);color:var(--md-on-surface);border:1px solid var(--md-outline-variant);",
      ].join("");

      const tools = [
        ["bold", "B", "Negrita", "font-weight:800;"],
        ["italic", "I", "Cursiva", "font-style:italic;font-family:serif;"],
        ["underline", "U", "Subrayado", "text-decoration:underline;"],
      ];
      tools.forEach(([k, lbl, title, extra]) => {
        const on = active[k];
        bar.appendChild(el("button", {
          type: "button",
          title,
          style: `width:34px;height:34px;border-radius:999px;border:none;cursor:pointer;font-size:.86rem;${extra}background:${on ? "var(--md-primary)" : "transparent"};color:${on ? "var(--md-on-primary)" : "inherit"};`,
          onClick: () => {
            active[k] = !active[k];
            status.textContent = `${title}: ${active[k] ? "activada" : "desactivada"} · ${variant} (${styleMode})`;
            render();
          },
        }, lbl));
      });

      bar.appendChild(el("span", { style: "width:1px;height:20px;background:var(--md-outline-variant);margin:0 4px;" }));

      [["📎", "Adjuntar"], ["💬", "Comentar"], ["🔗", "Enlace"]].forEach(([ico, name]) => {
        bar.appendChild(el("button", {
          type: "button",
          title: name,
          style: "width:34px;height:34px;border-radius:999px;border:none;background:transparent;cursor:pointer;font-size:.9rem;color:inherit;",
          onClick: () => { status.textContent = `Acción ejecutada: ${name}`; },
        }, ico));
      });

      bar.appendChild(el("button", {
        type: "button",
        class: "idemo-btn primary",
        style: "padding:5px 14px;font-size:.78rem;border-radius:999px;margin-left:4px;",
        onClick: () => { status.textContent = "✓ Cambios publicados desde ui.toolbar"; },
      }, "Publicar"));
    }

    const ctrl = el("div", { class: "idemo-row" },
      el("button", {
        type: "button", class: "idemo-btn outlined", style: "padding:4px 10px;font-size:.75rem;",
        onClick: () => { variant = variant === "floating" ? "docked" : "floating"; status.textContent = `Variante: ${variant} (${styleMode})`; render(); },
      }, "Alternar Floating / Docked"),
      el("button", {
        type: "button", class: "idemo-btn tonal", style: "padding:4px 10px;font-size:.75rem;",
        onClick: () => { styleMode = styleMode === "standard" ? "vibrant" : "standard"; status.textContent = `Estilo: ${styleMode} (${variant})`; render(); },
      }, "Alternar Standard / Vibrant")
    );

    stage.append(bar, ctrl, status);
    render();
  }

  function demoCommandBar(stage) {
    const status = el("div", { class: "idemo-status" }, "CommandBar Win11 (40px) · Hacé clic en cualquier comando");
    let overflowOpen = false;
    const wrap = el("div", { style: "position:relative;width:100%;max-width:440px;" });
    const bar = el("div", {
      style: "display:flex;align-items:center;gap:2px;height:40px;padding:0 8px;border-radius:6px;background:var(--md-surface);border:1px solid var(--md-outline-variant);",
    });
    const menu = el("div", {
      style: "display:none;position:absolute;right:0;top:44px;min-width:150px;background:var(--md-surface);border:1px solid var(--md-outline-variant);border-radius:6px;box-shadow:0 8px 20px rgba(0,0,0,.14);padding:4px;z-index:10;",
    });

    const actions = [
      ["＋", "Nuevo"], ["✎", "Editar"], "|", ["↓", "Exportar"], ["🗑", "Eliminar"],
    ];
    actions.forEach((item) => {
      if (item === "|") {
        bar.appendChild(el("span", { style: "width:1px;height:20px;background:var(--md-outline-variant);margin:0 4px;" }));
      } else {
        const [ico, lbl] = item;
        bar.appendChild(el("button", {
          type: "button",
          style: "display:inline-flex;align-items:center;gap:5px;padding:5px 9px;border:none;border-radius:4px;background:transparent;color:var(--md-on-surface);font-size:.78rem;cursor:pointer;",
          onClick: () => { overflowOpen = false; menu.style.display = "none"; status.textContent = `Comando ejecutado: ${lbl}`; },
        }, el("span", {}, ico), el("span", {}, lbl)));
      }
    });

    const moreBtn = el("button", {
      type: "button",
      style: "margin-left:auto;padding:4px 8px;border:none;border-radius:4px;background:transparent;color:var(--md-on-surface);font-weight:700;cursor:pointer;",
      onClick: () => { overflowOpen = !overflowOpen; menu.style.display = overflowOpen ? "block" : "none"; },
    }, "⋯");
    bar.appendChild(moreBtn);

    ["Imprimir (Ctrl+P)", "Preferencias", "Historial"].forEach((lbl) => {
      menu.appendChild(el("button", {
        type: "button",
        style: "display:block;width:100%;text-align:left;padding:6px 10px;border:none;border-radius:4px;background:transparent;color:var(--md-on-surface);font-size:.78rem;cursor:pointer;",
        onClick: () => { overflowOpen = false; menu.style.display = "none"; status.textContent = `Overflow: ${lbl}`; },
      }, lbl));
    });

    wrap.append(bar, menu);
    stage.append(wrap, status);
  }

  function demoIconButton(stage) {
    const state = { fav: true, pin: false, bell: true, edit: false };
    const status = el("div", { class: "idemo-status" }, "4 variantes circulares 40×40dp · Hacé clic para alternar");
    const row = el("div", { class: "idemo-row" });
    const defs = [
      ["fav", "★", "Filled", "filled"],
      ["pin", "📌", "Tonal", "tonal"],
      ["bell", "🔔", "Outlined", "outlined"],
      ["edit", "✎", "Standard", "standard"],
    ];
    function render() {
      row.innerHTML = "";
      defs.forEach(([k, ico, name, variant]) => {
        const on = state[k];
        const styles = {
          filled: on ? "background:var(--md-primary);color:var(--md-on-primary);border:none;" : "background:var(--md-surface-container-highest);color:var(--md-on-surface);border:none;",
          tonal: on ? "background:var(--md-primary-container);color:var(--md-on-primary-container);border:none;" : "background:var(--md-surface-container-highest);color:var(--md-on-surface);border:none;",
          outlined: `background:${on ? "var(--md-primary-container)" : "transparent"};color:var(--md-on-surface);border:1.5px solid var(--md-outline);`,
          standard: `background:${on ? "var(--md-surface-container-highest)" : "transparent"};color:var(--md-on-surface);border:none;`,
        };
        row.appendChild(el("button", {
          type: "button",
          title: `${name} (${on ? "ON" : "OFF"})`,
          style: `width:40px;height:40px;border-radius:999px;cursor:pointer;font-size:1rem;display:flex;align-items:center;justify-content:center;transition:transform .12s;${styles[variant]}`,
          onClick: () => {
            state[k] = !state[k];
            status.textContent = `IconButton (${name}): ${state[k] ? "Activo" : "Inactivo"}`;
            render();
          },
        }, ico));
      });
    }
    stage.append(row, status);
    render();
  }

  function demoFab(stage) {
    let extended = false;
    let clicks = 0;
    const status = el("div", { class: "idemo-status" }, "FAB Material 3 · Elevación nivel 3");
    const fabBtn = el("button", {
      type: "button",
      style: "height:56px;min-width:56px;padding:0 18px;border-radius:16px;border:none;background:var(--md-primary-container);color:var(--md-on-primary-container);font-size:1rem;font-weight:700;cursor:pointer;box-shadow:0 6px 16px rgba(0,0,0,.18);display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:all .18s;",
      onClick: () => { clicks += 1; status.textContent = `FAB presionado (${clicks}) · ${extended ? "Extended FAB" : "Standard FAB"}`; },
    }, "＋");
    const toggle = el("button", {
      type: "button", class: "idemo-btn outlined", style: "padding:4px 10px;font-size:.76rem;",
      onClick: () => {
        extended = !extended;
        fabBtn.textContent = extended ? "＋ Nuevo documento" : "＋";
        status.textContent = extended ? "Modo: Extended FAB (con label)" : "Modo: Standard FAB (56×56dp)";
      },
    }, "Alternar Standard / Extended");
    stage.append(fabBtn, toggle, status);
  }

  function demoFabMenu(stage) {
    let open = false;
    const status = el("div", { class: "idemo-status" }, "Hacé clic en el FAB ＋ para desplegar el Speed Dial");
    const box = el("div", { style: "display:flex;flex-direction:column;align-items:flex-end;gap:8px;min-height:142px;justify-content:flex-end;" });
    const itemsBox = el("div", { style: "display:none;flex-direction:column;align-items:flex-end;gap:6px;" });
    const actions = [["📄 Nuevo documento", "Documento"], ["📁 Subir archivo", "Archivo"], ["✉️ Enviar mensaje", "Mensaje"]];
    actions.forEach(([lbl, name]) => {
      itemsBox.appendChild(el("button", {
        type: "button",
        style: "padding:6px 14px;border-radius:999px;border:1px solid var(--md-outline-variant);background:var(--md-primary-container);color:var(--md-on-primary-container);font-size:.78rem;font-weight:600;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.12);",
        onClick: () => {
          open = false;
          render();
          status.textContent = `Acción seleccionada: ${name}`;
        },
      }, lbl));
    });
    const fab = el("button", {
      type: "button",
      style: "width:48px;height:48px;border:none;background:var(--md-primary);color:var(--md-on-primary);font-size:1.3rem;font-weight:700;cursor:pointer;box-shadow:0 6px 16px rgba(0,0,0,.2);transition:all .18s;",
      onClick: () => { open = !open; render(); },
    }, "＋");
    function render() {
      itemsBox.style.display = open ? "flex" : "none";
      fab.textContent = open ? "×" : "＋";
      fab.style.borderRadius = open ? "999px" : "16px";
    }
    box.append(itemsBox, fab);
    stage.append(box, status);
    render();
  }

  function demoThemeStudio(stage) {
    const isFluent = document.documentElement.dataset.product === "fluent2";
    const palettes = [
      ["#6750A4", "M3 Purple", "#EADDFF"],
      ["#0067C0", "Fluent Blue", "#CFE4FA"],
      ["#006D5B", "Emerald", "#C2EFE4"],
      ["#B3261E", "Crimson", "#FFDAD6"],
    ];
    let pIdx = isFluent ? 1 : 0;
    let dark = false;
    let surface = isFluent ? "Mica" : "Tonal";
    const card = el("div", { style: "width:100%;max-width:360px;padding:12px;border-radius:var(--idemo-radius);border:1px solid var(--md-outline-variant);transition:all .2s;" });
    const swatches = el("div", { class: "idemo-row" });
    const ctrl = el("div", { class: "idemo-row" });
    function render() {
      const [pri, name, cont] = palettes[pIdx];
      card.style.background = dark ? "#1C1B1F" : (surface === "Mica" ? "#F3F6FB" : "#FFFFFF");
      card.style.color = dark ? "#E6E1E5" : "#1C1B1F";
      card.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><strong>${name} · ${dark ? "Dark" : "Light"}</strong><span style="padding:2px 8px;border-radius:999px;font-size:.7rem;font-weight:700;background:${pri};color:#fff;">${surface}</span></div><div style="display:flex;gap:6px;"><span style="flex:1;padding:6px;border-radius:6px;background:${pri};color:#fff;font-size:.72rem;text-align:center;font-weight:700;">Primary</span><span style="flex:1;padding:6px;border-radius:6px;background:${cont};color:#1C1B1F;font-size:.72rem;text-align:center;font-weight:700;">Container</span><span style="flex:1;padding:6px;border-radius:6px;background:${dark ? "#2B2930" : "#ECE6F0"};color:${dark ? "#E6E1E5" : "#1C1B1F"};font-size:.72rem;text-align:center;font-weight:700;">Surface</span></div>`;
    }
    palettes.forEach(([hex, name], i) => {
      swatches.appendChild(el("button", {
        type: "button", title: name,
        style: `width:22px;height:22px;border-radius:999px;border:2px solid var(--md-surface);box-shadow:0 0 0 1.5px ${hex};background:${hex};cursor:pointer;`,
        onClick: () => { pIdx = i; render(); },
      }));
    });
    ctrl.append(
      el("button", { type: "button", class: "idemo-btn outlined", style: "padding:4px 10px;font-size:.75rem;", onClick: () => { dark = !dark; render(); } }, "Alternar Light / Dark"),
      el("button", { type: "button", class: "idemo-btn tonal", style: "padding:4px 10px;font-size:.75rem;", onClick: () => { surface = isFluent ? (surface === "Mica" ? "Acrylic" : "Mica") : (surface === "Tonal" ? "High Contrast" : "Tonal"); render(); } }, isFluent ? "Mica / Acrylic" : "Contraste")
    );
    stage.append(card, swatches, ctrl);
    render();
  }

  function demoTopAppBar(stage) {
    let style = "Small";
    const status = el("div", { class: "idemo-status" }, "TopAppBar M3 · Estilo: Small");
    const bar = el("div", { style: "width:100%;max-width:390px;border:1px solid var(--md-outline-variant);border-radius:var(--idemo-radius);background:var(--md-surface);overflow:hidden;" });
    function render() {
      const tall = style === "Medium" || style === "Large";
      const centered = style === "Center";
      bar.innerHTML = "";
      const topRow = el("div", { style: "display:flex;align-items:center;gap:8px;padding:8px 12px;" },
        el("button", { type: "button", style: "border:none;background:none;cursor:pointer;font-size:1rem;color:var(--md-on-surface);", onClick: () => { status.textContent = "Menú de navegación abierto"; } }, "☰"),
        el("span", { style: `flex:1;font-weight:700;font-size:.92rem;text-align:${centered ? "center" : "left"};` }, tall ? "" : "Proyectos"),
        el("button", { type: "button", style: "border:none;background:none;cursor:pointer;font-size:.92rem;", onClick: () => { status.textContent = "Búsqueda activada"; } }, "🔍"),
        el("button", { type: "button", style: "border:none;background:none;cursor:pointer;font-size:.92rem;", onClick: () => { status.textContent = "Opciones de vista"; } }, "⋮")
      );
      bar.appendChild(topRow);
      if (tall) {
        bar.appendChild(el("div", { style: `padding:${style === "Large" ? "14px" : "6px"} 14px 10px;font-weight:800;font-size:${style === "Large" ? "1.2rem" : "1.05rem"};` }, "Proyectos"));
      }
    }
    const ctrl = el("div", { class: "idemo-row" });
    ["Small", "Center", "Medium", "Large"].forEach((s) => {
      ctrl.appendChild(el("button", { type: "button", class: "idemo-btn outlined", style: "padding:3px 9px;font-size:.74rem;", onClick: () => { style = s; status.textContent = `TopAppBar M3 · Estilo: ${s}`; render(); } }, s));
    });
    stage.append(bar, ctrl, status);
    render();
  }

  function demoDockManager(stage) {
    const panels = { left: true, right: true, bottom: true };
    const grid = el("div", { style: "width:100%;max-width:410px;border:1px solid var(--md-outline-variant);border-radius:var(--idemo-radius);overflow:hidden;background:var(--md-surface);font-size:.74rem;" });
    const ctrl = el("div", { class: "idemo-row" });
    function render() {
      grid.innerHTML = "";
      const mid = el("div", { style: "display:flex;min-height:76px;" });
      if (panels.left) mid.appendChild(el("div", { style: "width:92px;padding:7px;background:var(--md-surface-container-highest);border-right:1px solid var(--md-outline-variant);" }, "📁 Explorer\n• main.py\n• ui.py"));
      mid.appendChild(el("div", { style: "flex:1;padding:7px;font-family:monospace;" }, "📝 Editor (Center)\nui.dock_manager(...)"));
      if (panels.right) mid.appendChild(el("div", { style: "width:92px;padding:7px;background:var(--md-surface-container-highest);border-left:1px solid var(--md-outline-variant);" }, "⚙ Inspector\nwidth: 1280"));
      grid.appendChild(mid);
      if (panels.bottom) grid.appendChild(el("div", { style: "padding:5px 8px;background:#111827;color:#10B981;font-family:monospace;font-size:.7rem;border-top:1px solid var(--md-outline-variant);" }, "❯ Terminal · Ready (120 FPS)"));
    }
    [["left", "Explorer (Izq)"], ["right", "Inspector (Der)"], ["bottom", "Terminal (Inf)"]].forEach(([k, lbl]) => {
      ctrl.appendChild(el("button", {
        type: "button", class: "idemo-btn tonal", style: "padding:3px 9px;font-size:.73rem;",
        onClick: () => { panels[k] = !panels[k]; render(); },
      }, `Toggle ${lbl}`));
    });
    stage.append(grid, ctrl);
    render();
  }

  function demoNavigationBar(stage) {
    const items = [["🏠", "Inicio", 0], ["🧭", "Explorar", 0], ["💬", "Mensajes", 3], ["👤", "Perfil", 0]];
    let active = 0;
    const bar = el("div", { style: "display:flex;justify-content:space-around;width:100%;max-width:360px;padding:8px 6px;border-radius:var(--idemo-radius);background:var(--md-surface);border:1px solid var(--md-outline-variant);" });
    const status = el("div", { class: "idemo-status" }, "");
    function render() {
      bar.innerHTML = "";
      items.forEach(([ico, lbl, badge], i) => {
        const on = i === active;
        bar.appendChild(el("button", {
          type: "button",
          style: "display:flex;flex-direction:column;align-items:center;gap:3px;border:none;background:none;cursor:pointer;color:var(--md-on-surface);",
          onClick: () => { active = i; render(); },
        },
          el("span", { style: `position:relative;padding:3px 14px;border-radius:999px;background:${on ? "var(--md-primary-container)" : "transparent"};font-size:.95rem;` },
            ico,
            badge ? el("span", { style: "position:absolute;top:-3px;right:4px;background:#EF4444;color:#fff;font-size:.62rem;padding:0 4px;border-radius:999px;font-weight:700;" }, String(badge)) : ""
          ),
          el("span", { style: `font-size:.7rem;font-weight:${on ? "700" : "500"};` }, lbl)
        ));
      });
      status.textContent = `Destino inferior activo: ${items[active][1]}`;
    }
    stage.append(bar, status);
    render();
  }

  function demoBottomSheet(stage) {
    let open = true;
    const frame = el("div", { style: "position:relative;width:100%;max-width:340px;height:132px;border-radius:var(--idemo-radius);border:1px solid var(--md-outline-variant);background:var(--md-surface-container-highest);overflow:hidden;display:flex;align-items:flex-start;justify-content:center;padding-top:14px;" });
    const trigger = el("button", { type: "button", class: "idemo-btn primary", style: "padding:5px 12px;font-size:.78rem;", onClick: () => { open = true; render(); } }, "Abrir BottomSheet");
    const sheet = el("div", { style: "position:absolute;left:0;right:0;bottom:0;background:var(--md-surface);border-top-left-radius:16px;border-top-right-radius:16px;padding:8px 14px 12px;box-shadow:0 -6px 20px rgba(0,0,0,.18);transition:transform .2s;" });
    function render() {
      sheet.style.transform = open ? "translateY(0)" : "translateY(110%)";
      sheet.innerHTML = "";
      sheet.append(
        el("div", { style: "width:34px;height:4px;border-radius:999px;background:var(--md-outline-variant);margin:0 auto 8px;" }),
        el("div", { style: "display:flex;justify-content:space-between;align-items:center;font-size:.8rem;font-weight:700;margin-bottom:6px;" }, "Compartir archivo", el("button", { type: "button", style: "border:none;background:none;cursor:pointer;font-weight:700;color:var(--md-on-surface);", onClick: () => { open = false; render(); } }, "×")),
        el("div", { class: "idemo-row", style: "justify-content:flex-start;" },
          el("span", { style: "font-size:.75rem;padding:4px 8px;border-radius:6px;background:var(--md-primary-container);" }, "🔗 Copiar enlace"),
          el("span", { style: "font-size:.75rem;padding:4px 8px;border-radius:6px;background:var(--md-surface-container-highest);" }, "📧 Enviar email")
        )
      );
    }
    frame.append(trigger, sheet);
    stage.append(frame);
    render();
  }

  function demoRichCallout(stage) {
    let open = true;
    const wrap = el("div", { style: "display:flex;flex-direction:column;align-items:center;gap:8px;" });
    const tip = el("div", { style: "max-width:300px;padding:10px 12px;border-radius:var(--idemo-radius);background:var(--md-surface);border:1px solid var(--md-outline-variant);box-shadow:0 8px 22px rgba(0,0,0,.14);font-size:.78rem;" },
      el("div", { style: "font-weight:700;margin-bottom:3px;" }, "💡 Sugerencia contextual"),
      el("div", { style: "color:var(--md-on-surface-variant);margin-bottom:8px;" }, "Este popover anclado explica una acción sin bloquear toda la ventana."),
      el("button", { type: "button", class: "idemo-btn tonal", style: "padding:3px 10px;font-size:.73rem;", onClick: () => { open = false; tip.style.display = "none"; } }, "Entendido")
    );
    const btn = el("button", { type: "button", class: "idemo-btn outlined", style: "padding:5px 12px;font-size:.78rem;", onClick: () => { open = !open; tip.style.display = open ? "block" : "none"; } }, "Mostrar / Ocultar Callout");
    wrap.append(tip, btn);
    stage.append(wrap);
  }

  function demoMenuBar(stage) {
    const menus = {
      Archivo: ["Nuevo (Ctrl+N)", "Abrir (Ctrl+O)", "Guardar (Ctrl+S)"],
      Editar: ["Deshacer (Ctrl+Z)", "Copiar (Ctrl+C)", "Pegar (Ctrl+V)"],
      Ver: ["Zoom +", "Modo Oscuro", "Pantalla completa"],
    };
    let openMenu = null;
    const status = el("div", { class: "idemo-status" }, "Barra de menú desktop · Hacé clic en Archivo, Editar o Ver");
    const bar = el("div", { style: "position:relative;display:flex;gap:4px;width:100%;max-width:360px;padding:4px 8px;border-radius:6px;background:var(--md-surface);border:1px solid var(--md-outline-variant);" });
    const drop = el("div", { style: "display:none;position:absolute;top:36px;left:8px;min-width:170px;background:var(--md-surface);border:1px solid var(--md-outline-variant);border-radius:6px;box-shadow:0 8px 20px rgba(0,0,0,.14);padding:4px;z-index:10;" });
    function render() {
      bar.querySelectorAll("button[data-m]").forEach((b) => b.remove());
      Object.keys(menus).forEach((name, idx) => {
        const b = el("button", {
          type: "button", "data-m": name,
          style: `padding:4px 10px;border:none;border-radius:4px;cursor:pointer;font-size:.78rem;background:${openMenu === name ? "var(--md-primary-container)" : "transparent"};color:var(--md-on-surface);`,
          onClick: () => {
            openMenu = openMenu === name ? null : name;
            drop.style.left = `${8 + idx * 64}px`;
            render();
          },
        }, name);
        bar.insertBefore(b, drop);
      });
      if (openMenu) {
        drop.style.display = "block";
        drop.innerHTML = "";
        menus[openMenu].forEach((it) => {
          drop.appendChild(el("button", {
            type: "button",
            style: "display:block;width:100%;text-align:left;padding:5px 9px;border:none;border-radius:4px;background:transparent;color:var(--md-on-surface);font-size:.76rem;cursor:pointer;",
            onClick: () => { status.textContent = `${openMenu} → ${it}`; openMenu = null; render(); },
          }, it));
        });
      } else {
        drop.style.display = "none";
      }
    }
    bar.appendChild(drop);
    stage.append(bar, status);
    render();
  }

  function demoAvatarGroup(stage) {
    const members = [["PL", "#6750A4"], ["AG", "#0067C0"], ["MR", "#007867"], ["CS", "#D97706"], ["LD", "#BE123C"]];
    let visible = 4;
    const row = el("div", { style: "display:flex;align-items:center;" });
    const status = el("div", { class: "idemo-status" }, "");
    function render() {
      row.innerHTML = "";
      members.slice(0, visible).forEach(([ini, bg], i) => {
        row.appendChild(el("div", {
          style: `width:38px;height:38px;border-radius:999px;background:${bg};color:#fff;font-weight:700;font-size:.78rem;display:flex;align-items:center;justify-content:center;border:2.5px solid var(--md-surface);margin-left:${i === 0 ? "0" : "-10px"};`,
        }, ini));
      });
      const overflow = Math.max(0, 8 - visible);
      if (overflow > 0) {
        row.appendChild(el("div", {
          style: "width:38px;height:38px;border-radius:999px;background:var(--md-surface-container-highest);color:var(--md-on-surface);font-weight:700;font-size:.75rem;display:flex;align-items:center;justify-content:center;border:2.5px solid var(--md-surface);margin-left:-10px;",
        }, `+${overflow}`));
      }
      status.textContent = `Equipo: ${visible} visibles · +${overflow} en overflow`;
    }
    const ctrl = el("div", { class: "idemo-row" },
      el("button", { type: "button", class: "idemo-btn outlined", style: "padding:3px 10px;font-size:.74rem;", onClick: () => { if (visible > 2) visible -= 1; render(); } }, "− Menos"),
      el("button", { type: "button", class: "idemo-btn primary", style: "padding:3px 10px;font-size:.74rem;", onClick: () => { if (visible < members.length) visible += 1; render(); } }, "+ Mostrar más")
    );
    stage.append(row, ctrl, status);
    render();
  }

  function demoPagination(stage) {
    let page = 2;
    const total = 6;
    const bar = el("div", { class: "idemo-row" });
    const status = el("div", { class: "idemo-status" }, "");
    function render() {
      bar.innerHTML = "";
      bar.appendChild(el("button", { type: "button", class: "idemo-btn outlined", style: "padding:4px 9px;font-size:.76rem;", onClick: () => { if (page > 1) page -= 1; render(); } }, "‹"));
      for (let i = 1; i <= total; i += 1) {
        bar.appendChild(el("button", {
          type: "button", class: `idemo-btn ${i === page ? "primary" : "outlined"}`, style: "padding:4px 10px;font-size:.76rem;",
          onClick: () => { page = i; render(); },
        }, String(i)));
      }
      bar.appendChild(el("button", { type: "button", class: "idemo-btn outlined", style: "padding:4px 9px;font-size:.76rem;", onClick: () => { if (page < total) page += 1; render(); } }, "›"));
      status.textContent = `Página ${page} de ${total} · Mostrando ${(page - 1) * 20 + 1}–${page * 20} de 120 registros`;
    }
    stage.append(bar, status);
    render();
  }

  function demoTimeline(stage) {
    const events = [
      ["09:15", "Pedido #4821 creado", "#10B981"],
      ["10:40", "Pago verificado con tarjeta", "#0067C0"],
      ["14:05", "Despachado por correo", "#6750A4"],
    ];
    const list = el("div", { style: "width:100%;max-width:340px;display:flex;flex-direction:column;gap:7px;border-left:2px solid var(--md-outline-variant);padding-left:12px;" });
    function render() {
      list.innerHTML = "";
      events.forEach(([t, txt, c]) => {
        list.appendChild(el("div", { style: "position:relative;font-size:.78rem;" },
          el("span", { style: `position:absolute;left:-18px;top:3px;width:10px;height:10px;border-radius:999px;background:${c};` }),
          el("strong", { style: "margin-right:6px;color:var(--md-on-surface-variant);" }, t),
          txt
        ));
      });
    }
    const btn = el("button", {
      type: "button", class: "idemo-btn tonal", style: "padding:4px 10px;font-size:.75rem;",
      onClick: () => { events.push(["16:30", `Entrega confirmada (#${events.length + 1})`, "#10B981"]); render(); },
    }, "+ Agregar hito");
    stage.append(list, btn);
    render();
  }

  function demoDivider(stage) {
    let inset = false;
    const box = el("div", { style: "width:100%;max-width:320px;padding:10px 12px;border-radius:var(--idemo-radius);background:var(--md-surface);border:1px solid var(--md-outline-variant);font-size:.8rem;" });
    function render() {
      box.innerHTML = `<div>Sección superior</div><hr style="border:none;border-top:1px solid var(--md-outline);margin:10px ${inset ? "28px" : "0"};"/><div>Sección inferior (${inset ? "Inset Divider" : "Full-width Divider"})</div>`;
    }
    const btn = el("button", { type: "button", class: "idemo-btn outlined", style: "padding:4px 10px;font-size:.75rem;", onClick: () => { inset = !inset; render(); } }, "Alternar Full / Inset");
    stage.append(box, btn);
    render();
  }

  function demoRadarChart(stage) {
    const ns = "http://www.w3.org/2000/svg";
    const labels = ["Velocidad", "Memoria", "UI", "Seguridad", "API"];
    const vals = [92, 84, 96, 88, 90];
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 200 150");
    svg.style.width = "190px";
    const cx = 100, cy = 75, r = 52;
    [0.4, 0.7, 1].forEach((k) => {
      const pts = labels.map((_, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / labels.length;
        return `${(cx + Math.cos(a) * r * k).toFixed(1)},${(cy + Math.sin(a) * r * k).toFixed(1)}`;
      }).join(" ");
      const poly = document.createElementNS(ns, "polygon");
      poly.setAttribute("points", pts); poly.setAttribute("fill", "none"); poly.setAttribute("stroke", "var(--md-outline-variant)");
      svg.appendChild(poly);
    });
    const dataPts = vals.map((v, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / labels.length;
      return `${(cx + Math.cos(a) * r * (v / 100)).toFixed(1)},${(cy + Math.sin(a) * r * (v / 100)).toFixed(1)}`;
    }).join(" ");
    const area = document.createElementNS(ns, "polygon");
    area.setAttribute("points", dataPts); area.setAttribute("fill", "var(--md-primary)"); area.setAttribute("fill-opacity", "0.28"); area.setAttribute("stroke", "var(--md-primary)"); area.setAttribute("stroke-width", "2");
    svg.appendChild(area);
    const status = el("div", { class: "idemo-status" }, "Radar 5 ejes · Pasá el mouse sobre los vértices");
    vals.forEach((v, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / labels.length;
      const c = document.createElementNS(ns, "circle");
      c.setAttribute("cx", (cx + Math.cos(a) * r * (v / 100)).toFixed(1));
      c.setAttribute("cy", (cy + Math.sin(a) * r * (v / 100)).toFixed(1));
      c.setAttribute("r", "4.5"); c.setAttribute("fill", "var(--md-primary)"); c.style.cursor = "pointer";
      c.addEventListener("mouseenter", () => { status.textContent = `${labels[i]}: ${v}/100`; });
      svg.appendChild(c);
    });
    stage.append(svg, status);
  }

  function demoGanttChart(stage) {
    const tasks = [
      ["Diseño UI", 0, 38, "#6750A4"],
      ["Motor GPU", 22, 48, "#0067C0"],
      ["QA & Docs", 58, 36, "#007867"],
    ];
    const box = el("div", { style: "width:100%;max-width:360px;display:flex;flex-direction:column;gap:6px;" });
    const status = el("div", { class: "idemo-status" }, "Gantt S1–S6 · Hacé clic en una tarea");
    tasks.forEach(([name, left, width, color]) => {
      const row = el("div", { style: "display:flex;align-items:center;gap:8px;font-size:.75rem;" },
        el("span", { style: "width:70px;font-weight:600;" }, name),
        el("div", { style: "flex:1;height:20px;background:var(--md-surface-container-highest);border-radius:4px;position:relative;" },
          el("button", {
            type: "button",
            style: `position:absolute;left:${left}%;width:${width}%;top:2px;bottom:2px;border:none;border-radius:4px;background:${color};cursor:pointer;`,
            onClick: () => { status.textContent = `Tarea '${name}' · Duración relativa: ${width}% del sprint`; },
          })
        )
      );
      box.appendChild(row);
    });
    stage.append(box, status);
  }

  function demoSankeyChart(stage) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 320 110");
    svg.style.cssText = "width:100%;max-width:320px;height:110px;";
    const status = el("div", { class: "idemo-status" }, "Flujo Sankey · Pasá el mouse sobre los canales");
    const paths = [
      ["M 30 25 C 140 25, 160 35, 290 35", 16, "#6750A4", "Orgánico → Registro (58%)"],
      ["M 30 75 C 140 75, 160 45, 290 45", 10, "#0067C0", "Ads → Registro (27%)"],
      ["M 30 85 C 140 85, 160 88, 290 88", 8, "#007867", "Referidos → Compra (15%)"],
    ];
    paths.forEach(([d, w, color, info]) => {
      const p = document.createElementNS(ns, "path");
      p.setAttribute("d", d); p.setAttribute("fill", "none"); p.setAttribute("stroke", color);
      p.setAttribute("stroke-width", String(w)); p.setAttribute("stroke-opacity", "0.55"); p.style.cursor = "pointer";
      p.addEventListener("mouseenter", () => { status.textContent = info; });
      svg.appendChild(p);
    });
    stage.append(svg, status);
  }

  function demoDonutChart(stage) {
    const ns = "http://www.w3.org/2000/svg";
    const slices = [["Desktop", 48, "#6750A4"], ["Cloud", 32, "#0067C0"], ["Mobile", 20, "#007867"]];
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 120 120");
    svg.style.width = "110px";
    const status = el("div", { class: "idemo-status" }, "Donut Chart · Pasá el mouse sobre cada segmento");
    const circ = 2 * Math.PI * 42;
    let offset = 0;
    slices.forEach(([lbl, pct, color]) => {
      const seg = document.createElementNS(ns, "circle");
      const dash = (pct / 100) * circ;
      seg.setAttribute("cx", "60"); seg.setAttribute("cy", "60"); seg.setAttribute("r", "42");
      seg.setAttribute("fill", "none"); seg.setAttribute("stroke", color); seg.setAttribute("stroke-width", "18");
      seg.setAttribute("stroke-dasharray", `${dash} ${circ}`);
      seg.setAttribute("stroke-dashoffset", String(-offset));
      seg.style.cursor = "pointer";
      seg.addEventListener("mouseenter", () => { status.textContent = `${lbl}: ${pct}% del total`; });
      svg.appendChild(seg);
      offset += dash;
    });
    stage.append(svg, status);
  }

  function demoKpiCard(stage) {
    const metrics = [
      ["Ingresos Mensuales", "$48,920", "+14.2% ▲", "#10B981"],
      ["Usuarios Activos", "12,480", "+8.7% ▲", "#0067C0"],
      ["Tiempo de Respuesta", "42 ms", "−11.0% ▼", "#6750A4"],
    ];
    let idx = 0;
    const card = el("div", { style: "width:100%;max-width:280px;padding:12px 14px;border-radius:var(--idemo-radius);background:var(--md-surface);border:1px solid var(--md-outline-variant);cursor:pointer;" });
    function render() {
      const [lbl, val, delta, col] = metrics[idx];
      card.innerHTML = `<div style="font-size:.75rem;color:var(--md-on-surface-variant);">${lbl}</div><div style="display:flex;align-items:baseline;justify-content:space-between;margin-top:4px;"><span style="font-size:1.35rem;font-weight:800;">${val}</span><span style="font-size:.75rem;font-weight:700;color:${col};">${delta}</span></div><div style="font-size:.7rem;color:var(--md-on-surface-variant);margin-top:4px;">Hacé clic para rotar KPI (${idx + 1}/${metrics.length})</div>`;
    }
    card.addEventListener("click", () => { idx = (idx + 1) % metrics.length; render(); });
    stage.append(card);
    render();
  }

  function demoHorizontalFunnel(stage) {
    const rows = [["Visitas", 100], ["Registros", 64], ["Pruebas", 38], ["Clientes", 21]];
    const box = el("div", { style: "width:100%;max-width:340px;display:flex;flex-direction:column;gap:6px;" });
    const status = el("div", { class: "idemo-status" }, "Conversión horizontal · Pasá el mouse sobre cada etapa");
    rows.forEach(([lbl, pct]) => {
      const r = el("div", { style: "display:flex;align-items:center;gap:8px;font-size:.75rem;cursor:pointer;" },
        el("span", { style: "width:66px;font-weight:600;" }, lbl),
        el("div", { style: "flex:1;height:18px;background:var(--md-surface-container-highest);border-radius:4px;overflow:hidden;" },
          el("div", { style: `width:${pct}%;height:100%;background:var(--md-primary);` })
        ),
        el("span", { style: "width:34px;text-align:right;font-weight:700;" }, `${pct}%`)
      );
      r.addEventListener("mouseenter", () => { status.textContent = `${lbl}: ${pct}% de conversión`; });
      box.appendChild(r);
    });
    stage.append(box, status);
  }

  function demoTextArea(stage) {
    const ta = el("textarea", {
      class: "idemo-input",
      rows: "3",
      style: "width:100%;max-width:360px;resize:vertical;font-family:inherit;line-height:1.45;",
      placeholder: "Escribí comentarios multilínea...",
    });
    ta.value = "Primera línea de notas.\nSegunda línea con detalles del cliente.";
    const status = el("div", { class: "idemo-status" }, "");
    function update() {
      const lines = ta.value ? ta.value.split("\n").length : 0;
      status.textContent = `${lines} líneas · ${ta.value.length} caracteres`;
    }
    ta.addEventListener("input", update);
    stage.append(ta, status);
    update();
  }

  function demoMaskedInput(stage) {
    let mode = "phone";
    const inp = el("input", { class: "idemo-input", style: "max-width:240px;font-family:monospace;", placeholder: "(011) 4555-1234" });
    const status = el("div", { class: "idemo-status" }, "Máscara activa: Teléfono (###) ####-####");
    function format(raw) {
      const d = raw.replace(/\D/g, "");
      if (mode === "phone") {
        const s = d.slice(0, 11);
        if (s.length <= 3) return s ? `(${s}` : "";
        if (s.length <= 7) return `(${s.slice(0, 3)}) ${s.slice(3)}`;
        return `(${s.slice(0, 3)}) ${s.slice(3, 7)}-${s.slice(7)}`;
      }
      const s = d.slice(0, 8);
      if (s.length <= 2) return s;
      if (s.length <= 4) return `${s.slice(0, 2)}/${s.slice(2)}`;
      return `${s.slice(0, 2)}/${s.slice(2, 4)}/${s.slice(4)}`;
    }
    inp.value = format("01145551234");
    inp.addEventListener("input", () => { inp.value = format(inp.value); });
    const ctrl = el("div", { class: "idemo-row" },
      el("button", { type: "button", class: "idemo-btn outlined", style: "padding:3px 10px;font-size:.74rem;", onClick: () => { mode = "phone"; inp.value = format("01145551234"); status.textContent = "Máscara activa: Teléfono (###) ####-####"; } }, "Teléfono"),
      el("button", { type: "button", class: "idemo-btn outlined", style: "padding:3px 10px;font-size:.74rem;", onClick: () => { mode = "date"; inp.value = format("17111988"); status.textContent = "Máscara activa: Fecha DD/MM/AAAA"; } }, "Fecha")
    );
    stage.append(ctrl, inp, status);
  }

  function demoCurrencyInput(stage) {
    const currencies = [["USD", "$"], ["EUR", "€"], ["ARS", "$"]];
    let cIdx = 0;
    let val = 1250.5;
    const inp = el("input", { class: "idemo-input", type: "number", step: "10", value: String(val), style: "max-width:150px;" });
    const out = el("div", { class: "idemo-status" }, "");
    function render() {
      const [code, sym] = currencies[cIdx];
      out.textContent = `Importe formateado: ${sym} ${Number(val || 0).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${code}`;
    }
    inp.addEventListener("input", () => { val = Number(inp.value); render(); });
    const row = el("div", { class: "idemo-row" },
      el("button", { type: "button", class: "idemo-btn tonal", style: "padding:5px 10px;font-size:.78rem;", onClick: () => { cIdx = (cIdx + 1) % currencies.length; render(); } }, "Cambiar moneda"),
      inp
    );
    stage.append(row, out);
    render();
  }

  function demoHyperlinkButton(stage) {
    let clicks = 0;
    const status = el("div", { class: "idemo-status" }, "Hacé clic en un HyperlinkButton");
    const row = el("div", { class: "idemo-row" },
      el("button", {
        type: "button",
        style: "border:none;background:none;color:var(--md-primary);text-decoration:underline;cursor:pointer;font-size:.86rem;font-weight:600;padding:4px 8px;",
        onClick: () => { clicks += 1; status.textContent = `Enlace abierto: https://quantumgui.dev (${clicks})`; },
      }, "Visitar quantumgui.dev ↗"),
      el("button", {
        type: "button",
        style: "border:none;background:none;color:var(--md-primary);cursor:pointer;font-size:.86rem;font-weight:500;padding:4px 8px;",
        onClick: () => { clicks += 1; status.textContent = `Navegación interna: Documentación (${clicks})`; },
      }, "Ver ejemplos →")
    );
    stage.append(row, status);
  }

  function demoRangeSlider(stage) {
    let lo = 200;
    let hi = 750;
    const rLo = el("input", { type: "range", min: "0", max: "1000", step: "10", value: String(lo), style: "width:150px;accent-color:var(--md-primary);" });
    const rHi = el("input", { type: "range", min: "0", max: "1000", step: "10", value: String(hi), style: "width:150px;accent-color:var(--md-primary);" });
    const status = el("div", { class: "idemo-status" }, "");
    function render() {
      if (lo > hi) { const t = lo; lo = hi; hi = t; }
      status.textContent = `Rango seleccionado: $${lo} — $${hi} (amplitud: $${hi - lo})`;
    }
    rLo.addEventListener("input", () => { lo = Number(rLo.value); render(); });
    rHi.addEventListener("input", () => { hi = Number(rHi.value); render(); });
    stage.append(el("div", { class: "idemo-row" }, el("span", { style: "font-size:.75rem;" }, "Mín"), rLo, el("span", { style: "font-size:.75rem;" }, "Máx"), rHi), status);
    render();
  }

  function demoDateRange(stage) {
    let startDay = 4;
    let endDay = 11;
    let pickingEnd = false;
    const card = el("div", { style: "width:100%;max-width:276px;padding:12px 14px;border-radius:24px;background:var(--md-surface-container-low);border:1px solid var(--md-outline-variant);" });
    const status = el("div", { class: "idemo-status" }, "");
    function render() {
      card.innerHTML = "";
      card.append(
        el("div", { style: "font-size:.7rem;color:var(--md-on-surface-variant);font-weight:600;" }, "Rango de fechas (Material 3)"),
        el("div", { style: "font-size:.98rem;font-weight:700;padding:2px 0 8px;border-bottom:1px solid var(--md-outline-variant);margin-bottom:8px;" }, `${startDay} dic – ${endDay} dic 2026`)
      );
      const grid = el("div", { style: "display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center;" });
      ["D", "L", "M", "X", "J", "V", "S"].forEach((d) => {
        grid.appendChild(el("div", { style: "font-size:.66rem;font-weight:700;color:var(--md-on-surface-variant);" }, d));
      });
      for (let d = 1; d <= 21; d += 1) {
        const isEdge = d === startDay || d === endDay;
        const inRange = d > startDay && d < endDay;
        grid.appendChild(el("button", {
          type: "button",
          style: `height:26px;border-radius:${isEdge ? "999px" : "4px"};border:none;cursor:pointer;font-size:.72rem;background:${isEdge ? "var(--md-primary)" : (inRange ? "var(--md-primary-container)" : "transparent")};color:${isEdge ? "var(--md-on-primary)" : (inRange ? "var(--md-on-primary-container)" : "var(--md-on-surface)")};font-weight:${isEdge ? "700" : "400"};`,
          onClick: () => {
            if (!pickingEnd || d < startDay) { startDay = d; endDay = d; pickingEnd = true; }
            else { endDay = d; pickingEnd = false; }
            render();
          },
        }, String(d)));
      }
      card.appendChild(grid);
      status.textContent = `Rango M3: ${startDay}–${endDay} dic (${endDay - startDay + 1} días) · Hacé clic para elegir inicio y fin`;
    }
    stage.append(card, status);
    render();
  }

  function demoCalendarView(stage) {
    let selected = 14;
    const grid = el("div", { style: "display:grid;grid-template-columns:repeat(7,30px);gap:3px;padding:8px;border-radius:var(--idemo-radius);background:var(--md-surface);border:1px solid var(--md-outline-variant);" });
    const status = el("div", { class: "idemo-status" }, "");
    function render() {
      grid.innerHTML = "";
      ["L", "M", "X", "J", "V", "S", "D"].forEach((d) => {
        grid.appendChild(el("div", { style: "text-align:center;font-size:.68rem;font-weight:700;color:var(--md-on-surface-variant);" }, d));
      });
      for (let day = 1; day <= 21; day += 1) {
        const on = day === selected;
        grid.appendChild(el("button", {
          type: "button",
          style: `height:26px;border-radius:999px;border:none;cursor:pointer;font-size:.74rem;background:${on ? "var(--md-primary)" : "transparent"};color:${on ? "var(--md-on-primary)" : "var(--md-on-surface)"};font-weight:${on ? "700" : "400"};`,
          onClick: () => { selected = day; render(); },
        }, String(day)));
      }
      status.textContent = `Fecha seleccionada: ${selected} de Diciembre 2026`;
    }
    stage.append(grid, status);
    render();
  }

  function demoCommandPalette(stage) {
    const cmds = [
      ["Nuevo archivo", "Ctrl+N"], ["Buscar en proyecto", "Ctrl+Shift+F"],
      ["Alternar modo oscuro", "Ctrl+Shift+D"], ["Exportar reporte PDF", "Ctrl+E"],
    ];
    const box = el("div", { style: "width:100%;max-width:340px;border-radius:var(--idemo-radius);background:var(--md-surface);border:1px solid var(--md-outline-variant);box-shadow:0 8px 22px rgba(0,0,0,.14);overflow:hidden;" });
    const inp = el("input", { style: "width:100%;padding:8px 10px;border:none;border-bottom:1px solid var(--md-outline-variant);background:transparent;color:var(--md-on-surface);font-size:.8rem;outline:none;", placeholder: "⌘ Escribí un comando..." });
    const list = el("div", { style: "display:flex;flex-direction:column;" });
    const status = el("div", { class: "idemo-status" }, "Command Palette (Ctrl+K)");
    function render() {
      const q = inp.value.trim().toLowerCase();
      list.innerHTML = "";
      cmds.filter(([n]) => !q || n.toLowerCase().includes(q)).forEach(([n, k]) => {
        list.appendChild(el("button", {
          type: "button",
          style: "display:flex;justify-content:space-between;padding:6px 10px;border:none;background:transparent;color:var(--md-on-surface);font-size:.76rem;cursor:pointer;text-align:left;",
          onClick: () => { status.textContent = `⚡ Comando ejecutado: ${n}`; },
        }, n, el("kbd", { style: "font-size:.68rem;padding:1px 5px;border-radius:4px;background:var(--md-surface-container-highest);" }, k)));
      });
    }
    inp.addEventListener("input", render);
    box.append(inp, list);
    stage.append(box, status);
    render();
  }

  function demoFilterChips(stage) {
    const opts = ["Python", "Skia GPU", "Material 3", "Fluent 2", "Enterprise"];
    const sel = new Set(["Python", "Skia GPU"]);
    const row = el("div", { class: "idemo-row" });
    const status = el("div", { class: "idemo-status" }, "");
    function render() {
      row.innerHTML = "";
      opts.forEach((o) => {
        const on = sel.has(o);
        row.appendChild(el("button", {
          type: "button",
          style: `padding:4px 12px;border-radius:999px;font-size:.78rem;font-weight:600;cursor:pointer;border:1px solid ${on ? "var(--md-primary)" : "var(--md-outline)"};background:${on ? "var(--md-primary-container)" : "transparent"};color:${on ? "var(--md-on-primary-container)" : "var(--md-on-surface)"};`,
          onClick: () => { if (on) sel.delete(o); else sel.add(o); render(); },
        }, `${on ? "✓ " : ""}${o}`));
      });
      status.textContent = `Chips activos (${sel.size}): ${[...sel].join(", ") || "Ninguno"}`;
    }
    stage.append(row, status);
    render();
  }

  function demoSkeleton(stage) {
    let loading = true;
    const card = el("div", { style: "width:100%;max-width:320px;padding:12px;border-radius:var(--idemo-radius);background:var(--md-surface);border:1px solid var(--md-outline-variant);" });
    function render() {
      if (loading) {
        card.innerHTML = `<div style="display:flex;gap:10px;align-items:center;"><div style="width:36px;height:36px;border-radius:999px;background:var(--md-surface-container-highest);"></div><div style="flex:1;display:flex;flex-direction:column;gap:6px;"><div style="height:10px;width:65%;border-radius:4px;background:var(--md-surface-container-highest);"></div><div style="height:8px;width:90%;border-radius:4px;background:var(--md-surface-container-highest);"></div></div></div>`;
      } else {
        card.innerHTML = `<div style="display:flex;gap:10px;align-items:center;"><div style="width:36px;height:36px;border-radius:999px;background:var(--md-primary);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;">PL</div><div><div style="font-weight:700;font-size:.84rem;">Pablo L.</div><div style="font-size:.75rem;color:var(--md-on-surface-variant);">Datos cargados correctamente</div></div></div>`;
      }
    }
    const btn = el("button", { type: "button", class: "idemo-btn tonal", style: "padding:4px 12px;font-size:.76rem;", onClick: () => { loading = !loading; render(); } }, "Alternar Skeleton / Contenido");
    stage.append(card, btn);
    render();
  }

  function demoStatusBar(stage) {
    let branch = "main";
    let encoding = "UTF-8";
    const bar = el("div", { style: "width:100%;max-width:420px;display:flex;justify-content:space-between;align-items:center;padding:5px 10px;border-radius:6px;background:var(--md-primary);color:var(--md-on-primary);font-size:.74rem;font-family:monospace;" });
    function render() {
      bar.innerHTML = "";
      bar.append(
        el("button", { type: "button", style: "border:none;background:none;color:inherit;cursor:pointer;font-family:inherit;font-weight:700;", onClick: () => { branch = branch === "main" ? "feat/ui" : "main"; render(); } }, `⎇ ${branch}`),
        el("span", {}, "Ln 42, Col 12"),
        el("button", { type: "button", style: "border:none;background:none;color:inherit;cursor:pointer;font-family:inherit;", onClick: () => { encoding = encoding === "UTF-8" ? "Latin-1" : "UTF-8"; render(); } }, encoding),
        el("span", {}, "● 120 FPS")
      );
    }
    stage.append(bar, el("div", { class: "idemo-status" }, "Hacé clic en la rama o codificación para alternar"));
    render();
  }

  function demoImageControl(stage) {
    let fit = "cover";
    let radius = 12;
    const box = el("div", { style: "width:180px;height:96px;background:linear-gradient(135deg,#6750A4,#0067C0,#10B981);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:.82rem;transition:all .2s;" }, "1920×1080 GPU");
    const ctrl = el("div", { class: "idemo-row" });
    function render() {
      box.style.borderRadius = `${radius}px`;
      box.style.width = fit === "circle" ? "96px" : "180px";
      box.textContent = fit === "circle" ? "Avatar" : `fit="${fit}"`;
    }
    [["cover", 12], ["contain", 4], ["circle", 999]].forEach(([m, r]) => {
      ctrl.appendChild(el("button", { type: "button", class: "idemo-btn outlined", style: "padding:3px 9px;font-size:.74rem;", onClick: () => { fit = m; radius = r; render(); } }, m));
    });
    stage.append(box, ctrl);
    render();
  }

  function demoMarkdownView(stage) {
    const inp = el("textarea", { class: "idemo-input", rows: "2", style: "width:100%;max-width:360px;font-family:monospace;font-size:.76rem;" });
    inp.value = "**QuantumGUI** soporta *Markdown* nativo y `código inline`.";
    const out = el("div", { style: "width:100%;max-width:360px;padding:8px 10px;border-radius:var(--idemo-radius-sm);background:var(--md-surface);border:1px solid var(--md-outline-variant);font-size:.8rem;" });
    function render() {
      const safe = inp.value.replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\*([^*]+)\*/g, "<em>$1</em>")
        .replace(/`([^`]+)`/g, "<code style='padding:1px 4px;border-radius:3px;background:var(--md-surface-container-highest);'>$1</code>");
      out.innerHTML = safe;
    }
    inp.addEventListener("input", render);
    stage.append(inp, out);
    render();
  }

  function demoDetailDrawer(stage) {
    let open = true;
    const frame = el("div", { style: "position:relative;width:100%;max-width:360px;height:122px;border-radius:var(--idemo-radius);border:1px solid var(--md-outline-variant);background:var(--md-surface-container-highest);overflow:hidden;padding:12px;" });
    const trigger = el("button", { type: "button", class: "idemo-btn primary", style: "padding:5px 12px;font-size:.76rem;", onClick: () => { open = true; render(); } }, "Abrir DetailDrawer");
    const drawer = el("div", { style: "position:absolute;top:0;right:0;bottom:0;width:195px;background:var(--md-surface);border-left:1px solid var(--md-outline-variant);padding:10px;box-shadow:-6px 0 18px rgba(0,0,0,.14);transition:transform .2s;font-size:.76rem;" });
    function render() {
      drawer.style.transform = open ? "translateX(0)" : "translateX(105%)";
      drawer.innerHTML = "";
      drawer.append(
        el("div", { style: "display:flex;justify-content:space-between;font-weight:700;margin-bottom:6px;" }, "Detalle #1042", el("button", { type: "button", style: "border:none;background:none;cursor:pointer;font-weight:700;", onClick: () => { open = false; render(); } }, "×")),
        el("div", { style: "color:var(--md-on-surface-variant);" }, "Cliente: Acme Corp\nTotal: $4,820.00\nEstado: Aprobado")
      );
    }
    frame.append(trigger, drawer);
    stage.append(frame);
    render();
  }

  function demoFilePicker(stage) {
    let filter = "*.pdf";
    let picked = "C:/Docs/Factura_2026.pdf";
    const status = el("div", { class: "idemo-status" }, "");
    const row = el("div", { class: "idemo-row" });
    function render() {
      row.innerHTML = "";
      ["*.pdf", "*.xlsx", "*.png"].forEach((f) => {
        row.appendChild(el("button", {
          type: "button", class: `idemo-btn ${f === filter ? "primary" : "outlined"}`, style: "padding:3px 9px;font-size:.74rem;",
          onClick: () => { filter = f; picked = `C:/Docs/archivo.${f.slice(2)}`; render(); },
        }, f));
      });
      status.textContent = `Archivo seleccionado (${filter}): ${picked}`;
    }
    stage.append(row, status);
    render();
  }

  function demoLoadingIndicator(stage) {
    let spinning = true;
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 48 48");
    svg.style.cssText = "width:44px;height:44px;";
    const c = document.createElementNS(ns, "circle");
    c.setAttribute("cx", "24"); c.setAttribute("cy", "24"); c.setAttribute("r", "18");
    c.setAttribute("fill", "none"); c.setAttribute("stroke", "var(--md-primary)");
    c.setAttribute("stroke-width", "4.5"); c.setAttribute("stroke-dasharray", "75 40");
    c.setAttribute("stroke-linecap", "round");
    svg.appendChild(c);
    let angle = 0;
    setInterval(() => { if (spinning) { angle = (angle + 18) % 360; svg.style.transform = `rotate(${angle}deg)`; } }, 50);
    const btn = el("button", { type: "button", class: "idemo-btn outlined", style: "padding:4px 10px;font-size:.75rem;", onClick: () => { spinning = !spinning; btn.textContent = spinning ? "Pausar spinner" : "Reanudar spinner"; } }, "Pausar spinner");
    stage.append(svg, btn);
  }

  function demoMultiLineChart(stage) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 320 110");
    svg.className.baseVal = "idemo-chart-svg";
    const s1 = "20,85 80,68 140,72 200,42 260,35 300,20";
    const s2 = "20,95 80,82 140,60 200,66 260,50 300,45";
    [[s1, "#6750A4"], [s2, "#10B981"]].forEach(([pts, col]) => {
      const p = document.createElementNS(ns, "polyline");
      p.setAttribute("fill", "none"); p.setAttribute("stroke", col); p.setAttribute("stroke-width", "2.6"); p.setAttribute("points", pts);
      svg.appendChild(p);
    });
    stage.append(svg, el("div", { class: "idemo-status" }, "● 2026 (violeta) vs ● 2025 (verde) · Multi-serie SVG"));
  }

  function demoSparkline(stage) {
    const items = [["CPU", "38%", "0,22 20,18 40,20 60,12 80,14"], ["RAM", "62%", "0,18 20,16 40,15 60,12 80,9"], ["GPU", "24%", "0,24 20,20 40,22 60,19 80,17"]];
    const box = el("div", { style: "width:100%;max-width:300px;display:flex;flex-direction:column;gap:5px;" });
    const ns = "http://www.w3.org/2000/svg";
    items.forEach(([k, v, pts]) => {
      const svg = document.createElementNS(ns, "svg");
      svg.setAttribute("viewBox", "0 0 80 28");
      svg.style.cssText = "width:80px;height:24px;";
      const p = document.createElementNS(ns, "polyline");
      p.setAttribute("fill", "none"); p.setAttribute("stroke", "var(--md-primary)"); p.setAttribute("stroke-width", "2"); p.setAttribute("points", pts);
      svg.appendChild(p);
      box.appendChild(el("div", { style: "display:flex;align-items:center;justify-content:space-between;padding:4px 10px;border-radius:6px;background:var(--md-surface);border:1px solid var(--md-outline-variant);font-size:.76rem;" }, el("strong", {}, k), svg, el("span", {}, v)));
    });
    stage.append(box);
  }

  function demoScatterChart(stage) {
    const ns = "http://www.w3.org/2000/svg";
    const pts = [[40, 82], [75, 65], [110, 74], [145, 45], [190, 52], [230, 30], [275, 22]];
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 320 110");
    svg.className.baseVal = "idemo-chart-svg";
    const status = el("div", { class: "idemo-status" }, "Scatter Plot · Pasá el mouse sobre los puntos");
    pts.forEach(([x, y], i) => {
      const c = document.createElementNS(ns, "circle");
      c.setAttribute("cx", x); c.setAttribute("cy", y); c.setAttribute("r", "5.5");
      c.setAttribute("fill", "var(--md-primary)"); c.setAttribute("opacity", "0.8"); c.style.cursor = "pointer";
      c.addEventListener("mouseenter", () => { status.textContent = `Muestra #${i + 1}: X=${x}, Y=${100 - y}`; });
      svg.appendChild(c);
    });
    stage.append(svg, status);
  }

  function demoCandlestick(stage) {
    const ns = "http://www.w3.org/2000/svg";
    const candles = [[40, 20, 75, 35, 62, true], [90, 30, 82, 42, 70, false], [140, 25, 72, 32, 58, true], [190, 15, 65, 24, 52, true], [240, 22, 78, 36, 66, false]];
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 290 100");
    svg.className.baseVal = "idemo-chart-svg";
    const status = el("div", { class: "idemo-status" }, "Velas OHLC · Pasá el mouse sobre cada vela");
    candles.forEach(([x, hi, lo, o, c, up], i) => {
      const col = up ? "#10B981" : "#EF4444";
      const wick = document.createElementNS(ns, "line");
      wick.setAttribute("x1", x); wick.setAttribute("x2", x); wick.setAttribute("y1", hi); wick.setAttribute("y2", lo); wick.setAttribute("stroke", col); wick.setAttribute("stroke-width", "2");
      const body = document.createElementNS(ns, "rect");
      body.setAttribute("x", x - 9); body.setAttribute("y", Math.min(o, c)); body.setAttribute("width", "18"); body.setAttribute("height", Math.abs(c - o)); body.setAttribute("fill", col); body.setAttribute("rx", "2"); body.style.cursor = "pointer";
      body.addEventListener("mouseenter", () => { status.textContent = `Sesión #${i + 1} (${up ? "Alcista" : "Bajista"}) · H:${100 - hi} L:${100 - lo}`; });
      svg.append(wick, body);
    });
    stage.append(svg, status);
  }

  function demoTreemapWaterfall(stage, kind) {
    const status = el("div", { class: "idemo-status" }, kind === "treemap" ? "Treemap proporcional · Hacé clic en un bloque" : "Waterfall acumulado · Ingresos vs Costos");
    if (kind === "treemap") {
      const grid = el("div", { style: "display:grid;grid-template-columns:2fr 1fr;gap:4px;width:100%;max-width:320px;height:94px;" });
      [["Cloud 45%", "#6750A4"], ["Desktop 28%", "#0067C0"], ["Mobile 17%", "#007867"], ["SDK 10%", "#D97706"]].forEach(([lbl, bg]) => {
        grid.appendChild(el("button", { type: "button", style: `border:none;border-radius:6px;background:${bg};color:#fff;font-weight:700;font-size:.74rem;cursor:pointer;`, onClick: () => { status.textContent = `Bloque seleccionado: ${lbl}`; } }, lbl));
      });
      stage.append(grid, status);
    } else {
      const steps = [["Base", "+100", "#0067C0"], ["Ventas", "+45", "#10B981"], ["Costos", "-30", "#EF4444"], ["Neto", "=115", "#6750A4"]];
      const row = el("div", { class: "idemo-row" });
      steps.forEach(([l, v, c]) => {
        row.appendChild(el("div", { style: `padding:8px 12px;border-radius:6px;background:${c};color:#fff;font-size:.76rem;font-weight:700;text-align:center;` }, `${l}\n${v}`));
      });
      stage.append(row, status);
    }
  }

  function demoBoxPlot(stage) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 300 90");
    svg.className.baseVal = "idemo-chart-svg";
    const status = el("div", { class: "idemo-status" }, "BoxPlot · Min: 12 · Q1: 28 · Mediana: 45 · Q3: 68 · Max: 89");
    const line = document.createElementNS(ns, "line");
    line.setAttribute("x1", "40"); line.setAttribute("x2", "260"); line.setAttribute("y1", "45"); line.setAttribute("y2", "45"); line.setAttribute("stroke", "var(--md-primary)"); line.setAttribute("stroke-width", "2");
    const box = document.createElementNS(ns, "rect");
    box.setAttribute("x", "95"); box.setAttribute("y", "24"); box.setAttribute("width", "110"); box.setAttribute("height", "42"); box.setAttribute("rx", "4"); box.setAttribute("fill", "var(--md-primary-container)"); box.setAttribute("stroke", "var(--md-primary)"); box.setAttribute("stroke-width", "2");
    const med = document.createElementNS(ns, "line");
    med.setAttribute("x1", "148"); med.setAttribute("x2", "148"); med.setAttribute("y1", "24"); med.setAttribute("y2", "66"); med.setAttribute("stroke", "var(--md-primary)"); med.setAttribute("stroke-width", "3");
    svg.append(line, box, med);
    stage.append(svg, status);
  }

  /* ---- 18 dedicated demos so EVERY Material 3 section has a unique interactive demo ---- */

  function demoButtonGroup(stage) {
    let multi = false;
    const selected = new Set([0]);
    const items = [
      { ico: "format_bold", lbl: "Negrita" },
      { ico: "format_italic", lbl: "Cursiva" },
      { ico: "format_underlined", lbl: "Subrayado" },
      { ico: "code", lbl: "Código" },
    ];
    const modeRow = el("div", { class: "idemo-row", style: "margin-bottom:8px;" });
    const grp = el("div", { class: "idemo-row", style: "gap:4px;" });
    const status = el("div", { class: "idemo-status" }, "ButtonGroup (single) · Seleccionado: Negrita");

    function render() {
      grp.innerHTML = "";
      items.forEach((it, idx) => {
        const active = selected.has(idx);
        const btn = el("button", {
          type: "button",
          class: active ? "idemo-btn primary" : "idemo-btn outlined",
          style: `border-radius:${active ? "18px" : "8px"};transition:border-radius .18s ease;`,
        }, it.lbl);
        btn.addEventListener("click", () => {
          if (multi) {
            if (selected.has(idx)) selected.delete(idx); else selected.add(idx);
          } else {
            selected.clear(); selected.add(idx);
          }
          render();
        });
        grp.append(btn);
      });
      const names = [...selected].sort().map((i) => items[i].lbl).join(", ") || "Ninguno";
      status.textContent = `ButtonGroup (${multi ? "multi-select" : "single-select"}) · Activos: ${names}`;
    }

    const toggleMulti = el("button", { type: "button", class: "idemo-btn tonal" }, "Cambiar a Multi-Select");
    toggleMulti.addEventListener("click", () => {
      multi = !multi;
      toggleMulti.textContent = multi ? "Cambiar a Single-Select" : "Cambiar a Multi-Select";
      if (!multi && selected.size > 1) { const first = [...selected][0]; selected.clear(); selected.add(first); }
      render();
    });
    modeRow.append(toggleMulti);
    render();
    stage.append(modeRow, grp, status);
  }

  function demoContextMenu(stage) {
    let open = true;
    const trigger = el("button", { type: "button", class: "idemo-btn tonal" }, "Abrir Menú Contextual ▾");
    const menu = el("div", {
      style: "margin-top:8px;min-width:220px;border:1px solid var(--md-outline-variant);border-radius:12px;background:var(--md-surface);box-shadow:0 4px 14px rgba(0,0,0,.12);padding:6px;",
    });
    const status = el("div", { class: "idemo-status" }, "Menú abierto · Hacé clic en una acción");
    const entries = [
      ["Copiar", "Ctrl+C"],
      ["Duplicar fila", "Ctrl+D"],
      ["Exportar selección", "Ctrl+E"],
      ["Eliminar", "Supr"],
    ];
    entries.forEach(([lbl, sc]) => {
      const row = el("button", {
        type: "button",
        style: "width:100%;display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border:none;background:transparent;border-radius:8px;cursor:pointer;color:var(--md-on-surface);font-size:.86rem;",
      });
      row.append(el("span", {}, lbl), el("span", { style: "opacity:.6;font-size:.75rem;font-family:var(--font-mono);" }, sc));
      row.addEventListener("mouseenter", () => { row.style.background = "var(--md-surface-container-high)"; });
      row.addEventListener("mouseleave", () => { row.style.background = "transparent"; });
      row.addEventListener("click", () => {
        status.textContent = `Acción ejecutada: ${lbl} (${sc})`;
        open = false;
        menu.style.display = "none";
      });
      menu.append(row);
    });
    trigger.addEventListener("click", () => {
      open = !open;
      menu.style.display = open ? "block" : "none";
      status.textContent = open ? "Menú contextual desplegado" : "Menú cerrado";
    });
    stage.append(trigger, menu, status);
  }

  function demoAutocomplete(stage) {
    const options = ["Argentina", "Brasil", "Chile", "Colombia", "España", "México", "Perú", "Uruguay"];
    const inp = el("input", { class: "idemo-input", type: "text", placeholder: "Escribí un país (ej. Ar, Ur, Me)..." });
    const list = el("div", { style: "display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;" });
    const status = el("div", { class: "idemo-status" }, "Autocomplete · 8 sugerencias disponibles");

    function update() {
      const q = inp.value.trim().toLowerCase();
      const hits = options.filter((o) => o.toLowerCase().includes(q));
      list.innerHTML = "";
      hits.slice(0, 6).forEach((o) => {
        const b = el("button", { type: "button", class: "idemo-btn outlined", style: "height:28px;font-size:.8rem;" }, o);
        b.addEventListener("click", () => {
          inp.value = o;
          status.textContent = `Seleccionado: ${o}`;
          update();
        });
        list.append(b);
      });
      if (!hits.length) list.append(el("span", { style: "font-size:.82rem;opacity:.7;" }, "Sin coincidencias"));
    }
    inp.addEventListener("input", () => {
      update();
      status.textContent = `Filtrando por "${inp.value}"`;
    });
    update();
    stage.append(inp, list, status);
  }

  function demoNavigationDrawer(stage) {
    let open = true;
    let active = 0;
    const items = [
      ["Bandeja de entrada", "12"],
      ["Enviados", ""],
      ["Borradores", "3"],
      ["Papelera", ""],
    ];
    const toggle = el("button", { type: "button", class: "idemo-btn tonal" }, "Ocultar Drawer");
    const frame = el("div", {
      style: "margin-top:8px;display:flex;border:1px solid var(--md-outline-variant);border-radius:12px;overflow:hidden;min-height:132px;background:var(--md-surface-container-low);",
    });
    const drawer = el("div", {
      style: "width:185px;padding:8px;background:var(--md-surface);border-right:1px solid var(--md-outline-variant);display:flex;flex-direction:column;gap:4px;",
    });
    const body = el("div", { style: "flex:1;padding:12px;font-size:.85rem;color:var(--md-on-surface-variant);" });
    const status = el("div", { class: "idemo-status" }, "NavigationDrawer modal · Bandeja de entrada");

    function render() {
      drawer.style.display = open ? "flex" : "none";
      toggle.textContent = open ? "Ocultar Drawer" : "Abrir Drawer";
      drawer.innerHTML = "";
      items.forEach(([lbl, badge], idx) => {
        const b = el("button", {
          type: "button",
          style: `display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border:none;border-radius:999px;cursor:pointer;font-size:.82rem;background:${idx === active ? "var(--md-secondary-container)" : "transparent"};color:${idx === active ? "var(--md-on-secondary-container)" : "var(--md-on-surface)"};font-weight:${idx === active ? "600" : "400"};`,
        });
        b.append(el("span", {}, lbl));
        if (badge) b.append(el("span", { style: "font-size:.72rem;font-weight:700;" }, badge));
        b.addEventListener("click", () => { active = idx; render(); });
        drawer.append(b);
      });
      body.textContent = `Vista activa: ${items[active][0]}`;
      status.textContent = `NavigationDrawer (${open ? "abierto" : "cerrado"}) · Sección: ${items[active][0]}`;
    }
    toggle.addEventListener("click", () => { open = !open; render(); });
    frame.append(drawer, body);
    render();
    stage.append(toggle, frame, status);
  }

  function demoDataTableSimple(stage) {
    let asc = true;
    const rows = [
      ["SKU-101", "Scanner 2D", 42, "Óptimo"],
      ["SKU-102", "Impresora Térmica", 8, "Bajo"],
      ["SKU-103", "Etiquetas 100x50", 120, "Óptimo"],
      ["SKU-104", "Terminal WiFi", 3, "Crítico"],
    ];
    const sortBtn = el("button", { type: "button", class: "idemo-btn outlined", style: "margin-bottom:8px;" }, "Ordenar por Stock ↑");
    const tbl = el("table", { style: "width:100%;border-collapse:collapse;font-size:.82rem;" });
    const status = el("div", { class: "idemo-status" }, "DataTable · Clic en una fila para seleccionar");

    function render() {
      const sorted = [...rows].sort((a, b) => (asc ? a[2] - b[2] : b[2] - a[2]));
      tbl.innerHTML = "<thead><tr style='text-align:left;border-bottom:1px solid var(--md-outline-variant);'><th style='padding:6px;'>SKU</th><th style='padding:6px;'>Producto</th><th style='padding:6px;'>Stock</th><th style='padding:6px;'>Estado</th></tr></thead>";
      const tb = el("tbody");
      sorted.forEach((r) => {
        const tr = el("tr", { style: "border-bottom:1px solid var(--md-outline-variant);cursor:pointer;" });
        const bg = r[3] === "Óptimo" ? "#DFF6DD" : (r[3] === "Bajo" ? "#FFF4CE" : "#FDE7E9");
        const fg = r[3] === "Óptimo" ? "#107C10" : (r[3] === "Bajo" ? "#7A5400" : "#A4262C");
        tr.innerHTML = `<td style="padding:6px;font-family:var(--font-mono);">${r[0]}</td><td style="padding:6px;">${r[1]}</td><td style="padding:6px;font-weight:600;">${r[2]}</td><td style="padding:6px;"><span style="padding:2px 8px;border-radius:999px;font-size:.74rem;font-weight:600;background:${bg};color:${fg};">${r[3]}</span></td>`;
        tr.addEventListener("click", () => { status.textContent = `Fila seleccionada: ${r[0]} — ${r[1]} (Stock: ${r[2]})`; });
        tb.append(tr);
      });
      tbl.append(tb);
    }
    sortBtn.addEventListener("click", () => {
      asc = !asc;
      sortBtn.textContent = asc ? "Ordenar por Stock ↑" : "Ordenar por Stock ↓";
      render();
    });
    render();
    stage.append(sortBtn, tbl, status);
  }

  function demoWizardFlow(stage) {
    let step = 0;
    const steps = [
      { title: "1. Datos de Empresa", placeholder: "Nombre de la empresa...", val: "Quantum CORP" },
      { title: "2. Base de Datos", placeholder: "Motor (SQLite / PostgreSQL)", val: "PostgreSQL 16" },
      { title: "3. Confirmar Instalación", placeholder: "Listo para desplegar", val: "Confirmado" },
    ];
    const head = el("div", { style: "font-weight:600;font-size:.9rem;margin-bottom:6px;" });
    const barWrap = el("div", { style: "height:6px;border-radius:999px;background:var(--md-surface-container-highest);overflow:hidden;margin-bottom:10px;" });
    const barFill = el("div", { style: "height:100%;background:var(--md-primary);transition:width .2s ease;" });
    barWrap.append(barFill);
    const inp = el("input", { class: "idemo-input", type: "text" });
    const nav = el("div", { class: "idemo-row", style: "margin-top:8px;" });
    const prev = el("button", { type: "button", class: "idemo-btn outlined" }, "← Anterior");
    const next = el("button", { type: "button", class: "idemo-btn primary" }, "Siguiente →");
    const status = el("div", { class: "idemo-status" });

    function render() {
      const s = steps[step];
      head.textContent = s.title;
      barFill.style.width = `${Math.round(((step + 1) / steps.length) * 100)}%`;
      inp.placeholder = s.placeholder;
      inp.value = s.val;
      prev.disabled = step === 0;
      next.textContent = step === steps.length - 1 ? "Finalizar ✓" : "Siguiente →";
      status.textContent = `Wizard · Paso ${step + 1} de ${steps.length}`;
    }
    inp.addEventListener("input", () => { steps[step].val = inp.value; });
    prev.addEventListener("click", () => { if (step > 0) { step--; render(); } });
    next.addEventListener("click", () => {
      if (step < steps.length - 1) { step++; render(); }
      else { status.textContent = `Wizard completado: ${steps[0].val} (${steps[1].val})`; }
    });
    nav.append(prev, next);
    render();
    stage.append(head, barWrap, inp, nav, status);
  }

  function demoFunnelChart(stage) {
    const stages = [
      ["Visitas Web", 10000, 100],
      ["Leads Calificados", 4200, 74],
      ["Propuestas", 1650, 52],
      ["Ventas Cerradas", 680, 34],
    ];
    const box = el("div", { style: "display:flex;flex-direction:column;align-items:center;gap:5px;width:100%;" });
    const status = el("div", { class: "idemo-status" }, "FunnelChart · Conversión total: 6.8% (680 / 10,000)");
    stages.forEach(([lbl, val, pct]) => {
      const bar = el("button", {
        type: "button",
        style: `width:${pct}%;padding:6px 10px;border:none;border-radius:6px;background:var(--md-primary);color:var(--md-on-primary);font-size:.78rem;font-weight:600;cursor:pointer;display:flex;justify-content:space-between;`,
      });
      bar.append(el("span", {}, lbl), el("span", {}, val.toLocaleString()));
      bar.addEventListener("click", () => {
        status.textContent = `Etapa "${lbl}": ${val.toLocaleString()} registros (${((val / 10000) * 100).toFixed(1)}% del embudo)`;
      });
      box.append(bar);
    });
    stage.append(box, status);
  }

  function demoWidgetModifiers(stage) {
    let pad = 14, rad = 12, elev = 2;
    const preview = el("div", {
      style: "border:1px solid var(--md-outline-variant);background:var(--md-primary-container);color:var(--md-on-primary-container);font-weight:600;font-size:.86rem;transition:all .15s;",
    }, "Widget con modificadores encadenados");
    const row = el("div", { class: "idemo-row", style: "margin-top:8px;" });
    const status = el("div", { class: "idemo-status" });
    function sync() {
      preview.style.padding = `${pad}px`;
      preview.style.borderRadius = `${rad}px`;
      preview.style.boxShadow = `0 ${elev * 2}px ${elev * 5}px rgba(0,0,0,${0.06 * elev})`;
      status.textContent = `.padding(${pad}).radius(${rad}).elevation(${elev})`;
    }
    const bPad = el("button", { type: "button", class: "idemo-btn outlined" }, "Padding +");
    const bRad = el("button", { type: "button", class: "idemo-btn outlined" }, "Radius +");
    const bElev = el("button", { type: "button", class: "idemo-btn tonal" }, "Elevation +");
    bPad.addEventListener("click", () => { pad = pad >= 26 ? 6 : pad + 6; sync(); });
    bRad.addEventListener("click", () => { rad = rad >= 28 ? 0 : rad + 8; sync(); });
    bElev.addEventListener("click", () => { elev = (elev + 1) % 5; sync(); });
    row.append(bPad, bRad, bElev);
    sync();
    stage.append(preview, row, status);
  }

  function demoSplitView(stage) {
    let ratio = 35;
    const wrap = el("div", {
      style: "display:flex;height:90px;border:1px solid var(--md-outline-variant);border-radius:10px;overflow:hidden;",
    });
    const left = el("div", { style: "padding:10px;background:var(--md-surface-container);font-size:.82rem;font-weight:600;" });
    const sep = el("div", { style: "width:4px;background:var(--md-primary);cursor:col-resize;" });
    const right = el("div", { style: "flex:1;padding:10px;background:var(--md-surface);font-size:.82rem;" });
    const slider = el("input", { type: "range", min: "20", max: "75", value: "35", style: "width:100%;margin-top:8px;" });
    const status = el("div", { class: "idemo-status" });
    function sync() {
      left.style.width = `${ratio}%`;
      left.textContent = `Panel Izq (${ratio}%)`;
      right.textContent = `Panel Derecho (${100 - ratio}%)`;
      status.textContent = `SplitView · ratio=${(ratio / 100).toFixed(2)}`;
    }
    slider.addEventListener("input", () => { ratio = Number(slider.value); sync(); });
    wrap.append(left, sep, right);
    sync();
    stage.append(wrap, slider, status);
  }

  function demoScrollView(stage) {
    const sc = el("div", {
      style: "height:96px;overflow-y:auto;border:1px solid var(--md-outline-variant);border-radius:10px;padding:8px;background:var(--md-surface);",
    });
    for (let i = 1; i <= 14; i++) {
      sc.append(el("div", { style: "padding:5px 8px;border-bottom:1px solid var(--md-outline-variant);font-size:.82rem;" }, `Elemento desplazable #${i}`));
    }
    const row = el("div", { class: "idemo-row", style: "margin-top:6px;" });
    const bTop = el("button", { type: "button", class: "idemo-btn outlined" }, "↑ Inicio");
    const bBot = el("button", { type: "button", class: "idemo-btn outlined" }, "↓ Final");
    const status = el("div", { class: "idemo-status" }, "ScrollView · scroll_y: 0px");
    sc.addEventListener("scroll", () => { status.textContent = `ScrollView · scroll_y: ${Math.round(sc.scrollTop)}px`; });
    bTop.addEventListener("click", () => { sc.scrollTop = 0; });
    bBot.addEventListener("click", () => { sc.scrollTop = sc.scrollHeight; });
    row.append(bTop, bBot);
    stage.append(sc, row, status);
  }

  function demoPageTransitions(stage) {
    let view = 0;
    let mode = "fade_through";
    const box = el("div", {
      style: "padding:16px;border-radius:12px;background:var(--md-secondary-container);color:var(--md-on-secondary-container);font-weight:600;text-align:center;transition:all .24s ease;",
    }, "Vista A — Resumen General");
    const row = el("div", { class: "idemo-row", style: "margin-top:8px;" });
    const status = el("div", { class: "idemo-status" }, "Transición: fade_through");
    ["fade_through", "slide", "scale"].forEach((m) => {
      const b = el("button", { type: "button", class: "idemo-btn tonal" }, m);
      b.addEventListener("click", () => {
        mode = m;
        view = 1 - view;
        box.style.opacity = "0";
        if (mode === "slide") box.style.transform = "translateX(18px)";
        if (mode === "scale") box.style.transform = "scale(0.92)";
        setTimeout(() => {
          box.textContent = view === 0 ? "Vista A — Resumen General" : "Vista B — Detalle Factura #1042";
          box.style.opacity = "1";
          box.style.transform = "none";
        }, 120);
        status.textContent = `Transición ejecutada: ${mode}`;
      });
      row.append(b);
    });
    stage.append(box, row, status);
  }

  function demoDataSource(stage) {
    let src = "sqlite";
    const row = el("div", { class: "idemo-row" });
    const out = el("div", {
      style: "margin-top:8px;padding:10px;border-radius:8px;background:var(--md-surface-container);font-family:var(--font-mono);font-size:.78rem;",
    });
    const status = el("div", { class: "idemo-status" });
    function sync() {
      if (src === "sqlite") {
        out.textContent = 'SQLDataSource("inventario.db", table="productos") -> 14 filas · PK: id · auto_commit=True';
        status.textContent = "Fuente SQLite conectada";
      } else {
        out.textContent = 'CSVDataSource("clientes.csv", delimiter=",") -> 2,450 filas · UTF-8 BOM';
        status.textContent = "Fuente CSV cargada en memoria";
      }
    }
    const bSql = el("button", { type: "button", class: "idemo-btn primary" }, "SQLDataSource");
    const bCsv = el("button", { type: "button", class: "idemo-btn outlined" }, "CSVDataSource");
    bSql.addEventListener("click", () => { src = "sqlite"; sync(); });
    bCsv.addEventListener("click", () => { src = "csv"; sync(); });
    row.append(bSql, bCsv);
    sync();
    stage.append(row, out, status);
  }

  function demoBackgroundWorker(stage) {
    let running = false;
    let pct = 0;
    const btn = el("button", { type: "button", class: "idemo-btn primary" }, "Lanzar ui.background()");
    const bar = el("div", { style: "height:8px;border-radius:999px;background:var(--md-surface-container-highest);overflow:hidden;margin-top:8px;" });
    const fill = el("div", { style: "height:100%;width:0%;background:var(--md-primary);transition:width .12s;" });
    bar.append(fill);
    const status = el("div", { class: "idemo-status" }, "Hilo UI libre (60 FPS) · Esperando tarea");
    btn.addEventListener("click", () => {
      if (running) return;
      running = true; pct = 0;
      const timer = setInterval(() => {
        pct += 20;
        fill.style.width = `${pct}%`;
        status.textContent = `Worker en segundo plano: ${pct}% · UI 100% responsiva`;
        if (pct >= 100) {
          clearInterval(timer);
          running = false;
          status.textContent = "ui.call_later() actualizó el estado en el hilo principal ✓";
        }
      }, 180);
    });
    stage.append(btn, bar, status);
  }

  function demoPdfReport(stage) {
    let orient = "landscape";
    const row = el("div", { class: "idemo-row" });
    const sheet = el("div", {
      style: "margin-top:8px;padding:12px;border:1px solid var(--md-outline-variant);border-radius:8px;background:#fff;color:#111;font-size:.78rem;box-shadow:0 2px 8px rgba(0,0,0,.08);",
    });
    const status = el("div", { class: "idemo-status" });
    function sync() {
      sheet.style.maxWidth = orient === "landscape" ? "100%" : "230px";
      sheet.innerHTML = `<div style="font-weight:700;border-bottom:2px solid #0078D4;padding-bottom:4px;margin-bottom:6px;">Reporte Vectorial Skia PDF (${orient === "landscape" ? "A4 Horizontal" : "A4 Vertical"})</div><div>SKU-1001 · Scanner 2D · $2,037.00</div><div>SKU-1002 · Impresora Térmica · $1,160.00</div><div style="margin-top:6px;text-align:right;font-size:.7rem;opacity:.65;">Página 1 de 1</div>`;
      status.textContent = `ui.pdf_report(orientation="${orient}") · Anchos proporcionales + elipsis`;
    }
    const bL = el("button", { type: "button", class: "idemo-btn primary" }, "A4 Horizontal");
    const bP = el("button", { type: "button", class: "idemo-btn outlined" }, "A4 Vertical");
    bL.addEventListener("click", () => { orient = "landscape"; sync(); });
    bP.addEventListener("click", () => { orient = "portrait"; sync(); });
    row.append(bL, bP);
    sync();
    stage.append(row, sheet, status);
  }

  function demoExportXlsx(stage) {
    const btn = el("button", { type: "button", class: "idemo-btn primary" }, "Generar ventas_2026.xlsx");
    const preview = el("div", {
      style: "margin-top:8px;padding:8px 10px;border-radius:8px;border:1px solid var(--md-outline-variant);font-family:var(--font-mono);font-size:.78rem;background:var(--md-surface-container-low);",
    }, "Hoja 'Ventas' · 3 columnas · 1,250 filas · Zero-dep OOXML (.xlsx)");
    const status = el("div", { class: "idemo-status" }, "Listo para exportar sin openpyxl ni pandas");
    btn.addEventListener("click", () => {
      status.textContent = "ventas_2026.xlsx generado (42.8 KB) · Encabezados estilizados + auto-ancho ✓";
    });
    stage.append(btn, preview, status);
  }

  function demoPreferences(stage) {
    const prefs = { theme: "light", density: "standard", autosave: true };
    const row = el("div", { class: "idemo-row" });
    const jsonBox = el("pre", {
      style: "margin:8px 0 0;padding:10px;border-radius:8px;background:var(--md-surface-container);font-size:.76rem;overflow:auto;",
    });
    const status = el("div", { class: "idemo-status" }, "PreferencesStore persistido en JSON");
    function sync() { jsonBox.textContent = JSON.stringify(prefs, null, 2); }
    const bTheme = el("button", { type: "button", class: "idemo-btn tonal" }, "Alternar theme");
    const bAuto = el("button", { type: "button", class: "idemo-btn outlined" }, "Alternar autosave");
    bTheme.addEventListener("click", () => { prefs.theme = prefs.theme === "light" ? "dark" : "light"; sync(); });
    bAuto.addEventListener("click", () => { prefs.autosave = !prefs.autosave; sync(); });
    row.append(bTheme, bAuto);
    sync();
    stage.append(row, jsonBox, status);
  }

  function demoAuditLog(stage) {
    const logs = [
      "10:12:04 · admin · UPDATE · Producto #104 (stock 12 -> 20)",
      "10:14:21 · laura · CREATE · Pedido #2026-088",
    ];
    const btn = el("button", { type: "button", class: "idemo-btn primary" }, "+ Registrar evento de auditoría");
    const box = el("div", {
      style: "margin-top:8px;display:flex;flex-direction:column;gap:4px;font-family:var(--font-mono);font-size:.76rem;",
    });
    const status = el("div", { class: "idemo-status" }, "AuditLog inmutable · 2 eventos");
    function render() {
      box.innerHTML = "";
      logs.slice(0, 4).forEach((ln) => box.append(el("div", { style: "padding:5px 8px;border-radius:6px;background:var(--md-surface-container-low);" }, ln)));
      status.textContent = `AuditLog · ${logs.length} eventos registrados`;
    }
    btn.addEventListener("click", () => {
      const ts = new Date().toTimeString().slice(0, 8);
      logs.unshift(`${ts} · admin · EXPORT · reporte_inventario.pdf`);
      render();
    });
    render();
    stage.append(btn, box, status);
  }

  function demoCliTool(stage) {
    const cmds = {
      "quantumgui doctor": "✓ Python 3.11 · ✓ Skia GPU · ✓ GLFW 3.4 · ✓ 4,304 Material Symbols OK",
      "quantumgui init mi_erp": "✓ Creado mi_erp/app.py · ✓ mi_erp/pyproject.toml · Listo para ejecutar",
      "quantumgui build": "✓ Empaquetado dist/MiApp.exe (standalone) en 8.4s",
    };
    const row = el("div", { class: "idemo-row" });
    const term = el("div", {
      style: "margin-top:8px;padding:10px;border-radius:8px;background:#16181d;color:#a7f3d0;font-family:var(--font-mono);font-size:.78rem;",
    }, "$ quantumgui doctor\n✓ Python 3.11 · ✓ Skia GPU · ✓ GLFW 3.4 · ✓ 4,304 Material Symbols OK");
    Object.keys(cmds).forEach((c) => {
      const b = el("button", { type: "button", class: "idemo-btn outlined", style: "font-family:var(--font-mono);font-size:.76rem;" }, c);
      b.addEventListener("click", () => { term.textContent = `$ ${c}\n${cmds[c]}`; });
      row.append(b);
    });
    stage.append(row, term);
  }

  function demoFontsAndIcons(stage) {
    const inp = el("input", { class: "idemo-input", type: "text", placeholder: "ui.search_icons(...) ej: chart, home, lock" });
    const catalog = ["home", "bar_chart", "pie_chart", "lock", "settings", "shopping_cart", "calendar_today", "cloud_upload"];
    const pills = el("div", { class: "idemo-row", style: "margin-top:8px;" });
    const status = el("div", { class: "idemo-status" }, "ui.list_icons() -> 4,304 Material Symbols + ui.load_font()");
    function render() {
      const q = inp.value.trim().toLowerCase();
      pills.innerHTML = "";
      catalog.filter((n) => n.includes(q)).forEach((n) => {
        pills.append(el("span", { style: "padding:3px 9px;border-radius:999px;background:var(--md-secondary-container);font-family:var(--font-mono);font-size:.76rem;" }, n));
      });
    }
    inp.addEventListener("input", render);
    render();
    stage.append(inp, pills, status);
  }

  function demoFixedLayout(stage) {
    let x = 24, y = 18;
    const area = el("div", {
      style: "position:relative;height:105px;border:1px dashed var(--md-outline);border-radius:10px;background:var(--md-surface-container-low);",
    });
    const box = el("div", {
      style: "position:absolute;padding:6px 12px;border-radius:8px;background:var(--md-primary);color:var(--md-on-primary);font-size:.8rem;font-weight:600;transition:all .15s;",
    }, ".pos(24, 18)");
    area.append(box);
    const row = el("div", { class: "idemo-row", style: "margin-top:8px;" });
    const status = el("div", { class: "idemo-status" }, "ui.fixed() · Posicionamiento absoluto + .anchor()");
    function sync() {
      box.style.left = `${x}px`; box.style.top = `${y}px`;
      box.textContent = `.pos(${x}, ${y})`;
      status.textContent = `Coordenadas absolutas: x=${x}dp, y=${y}dp`;
    }
    const b1 = el("button", { type: "button", class: "idemo-btn outlined" }, "Mover Derecha →");
    const b2 = el("button", { type: "button", class: "idemo-btn outlined" }, "Mover Abajo ↓");
    const b3 = el("button", { type: "button", class: "idemo-btn tonal" }, "Reset (24, 18)");
    b1.addEventListener("click", () => { x = Math.min(220, x + 40); sync(); });
    b2.addEventListener("click", () => { y = Math.min(58, y + 20); sync(); });
    b3.addEventListener("click", () => { x = 24; y = 18; sync(); });
    row.append(b1, b2, b3);
    sync();
    stage.append(area, row, status);
  }

  /* ---- 5 dedicated Fluent 2 demos so 0 Fluent 2 sections repeat or lack a demo ---- */

  function demoFluentColorIcons(stage) {
    let sz = 28;
    const samples = [
      ["home-24", "🏠", "#0078D4"],
      ["chart-multiple", "📊", "#107C10"],
      ["calendar-24", "📅", "#D83B01"],
      ["document-folder", "📁", "#FFB900"],
      ["shield-checkmark", "🛡️", "#008272"],
      ["coin-multiple", "🪙", "#CA5010"],
      ["settings", "⚙️", "#5C2D91"],
      ["mail", "✉️", "#0078D4"],
    ];
    const row = el("div", { class: "idemo-row", style: "margin-bottom:8px;" });
    const grid = el("div", { class: "idemo-row", style: "gap:8px;flex-wrap:wrap;" });
    const status = el("div", { class: "idemo-status" }, 'ui.color_icon("home-24", size=28) · 890 Microsoft Fluent Color SVGs');

    function render() {
      grid.innerHTML = "";
      samples.forEach(([name, glyph, col]) => {
        const card = el("button", {
          type: "button",
          style: `display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:6px;border:1px solid var(--md-outline-variant);background:var(--md-surface);cursor:pointer;color:var(--md-on-surface);font-size:.78rem;`,
        });
        card.append(
          el("span", { style: `font-size:${Math.round(sz * 0.72)}px;line-height:1;filter:drop-shadow(0 1px 2px ${col}55);` }, glyph),
          el("span", { style: "font-family:var(--font-mono);" }, name)
        );
        card.addEventListener("click", () => {
          status.textContent = `ui.color_icon("${name}", size=${sz}) · Listo para NavigationView / CommandBar / Button`;
        });
        grid.append(card);
      });
    }
    [20, 28, 36].forEach((s) => {
      const b = el("button", { type: "button", class: "idemo-btn outlined", style: "height:28px;font-size:.78rem;" }, `${s}px`);
      b.addEventListener("click", () => { sz = s; render(); });
      row.append(b);
    });
    render();
    stage.append(row, grid, status);
  }

  function demoDropDownButton(stage) {
    let open = true;
    const btn = el("button", { type: "button", class: "idemo-btn outlined" }, "Exportar reporte ▾");
    const fly = el("div", {
      style: "margin-top:6px;max-width:210px;padding:4px;border-radius:8px;border:1px solid var(--md-outline-variant);background:var(--md-surface);box-shadow:0 6px 18px rgba(0,0,0,.14);",
    });
    const status = el("div", { class: "idemo-status" }, "DropDownButton · Menú Acrylic desplegado");
    ["Excel (.xlsx)", "PDF Vectorial (.pdf)", "CSV UTF-8 (.csv)"].forEach((opt) => {
      const it = el("button", {
        type: "button",
        style: "width:100%;text-align:left;padding:6px 10px;border:none;border-radius:4px;background:transparent;cursor:pointer;color:var(--md-on-surface);font-size:.84rem;",
      }, opt);
      it.addEventListener("mouseenter", () => { it.style.background = "var(--md-surface-container-high)"; });
      it.addEventListener("mouseleave", () => { it.style.background = "transparent"; });
      it.addEventListener("click", () => {
        status.textContent = `DropDownButton -> Seleccionado: ${opt}`;
        open = false; fly.style.display = "none";
      });
      fly.append(it);
    });
    btn.addEventListener("click", () => {
      open = !open;
      fly.style.display = open ? "block" : "none";
    });
    stage.append(btn, fly, status);
  }

  function demoFluentFlyout(stage) {
    let open = true;
    const trigger = el("button", { type: "button", class: "idemo-btn outlined" }, "Vaciar caché...");
    const pop = el("div", {
      style: "margin-top:8px;max-width:280px;padding:12px 14px;border-radius:8px;border:1px solid var(--md-outline-variant);background:var(--md-surface);box-shadow:0 8px 22px rgba(0,0,0,.16);",
    });
    const status = el("div", { class: "idemo-status" }, "Flyout Acrylic abierto · Confirmación rápida sin bloquear ventana");
    const msg = el("div", { style: "font-size:.84rem;margin-bottom:10px;" }, "¿Eliminar 128 MB de caché temporal de GPU?");
    const okBtn = el("button", { type: "button", class: "idemo-btn primary", style: "background:#C42B1C;border-color:#C42B1C;height:30px;" }, "Sí, vaciar ahora");
    okBtn.addEventListener("click", () => {
      open = false; pop.style.display = "none";
      status.textContent = "Flyout confirmado: caché limpiado ✓";
    });
    pop.append(msg, okBtn);
    trigger.addEventListener("click", () => {
      open = !open; pop.style.display = open ? "block" : "none";
    });
    stage.append(trigger, pop, status);
  }

  function demoWin11TitleBar(stage) {
    let maximized = false;
    const bar = el("div", {
      style: "display:flex;align-items:center;justify-content:space-between;height:38px;border-radius:8px;border:1px solid var(--md-outline-variant);background:var(--md-surface-container-low);overflow:hidden;",
    });
    const left = el("div", { style: "display:flex;align-items:center;gap:8px;padding-left:12px;font-size:.84rem;font-weight:600;" }, "🪟 Quantum ERP ", el("span", { style: "font-weight:400;opacity:.65;font-size:.76rem;" }, "WinUI 3 Desktop"));
    const caps = el("div", { style: "display:flex;height:100%;" });
    const status = el("div", { class: "idemo-status" }, "TitleBar 40px · Botones nativos — □ ×");
    [["—", "Minimizar", ""], ["□", "Maximizar", ""], ["×", "Cerrar", "#C42B1C"]].forEach(([sym, lbl, hoverRed]) => {
      const b = el("button", {
        type: "button",
        style: "width:42px;height:100%;border:none;background:transparent;cursor:pointer;color:var(--md-on-surface);font-size:.9rem;",
      }, sym);
      b.addEventListener("mouseenter", () => {
        b.style.background = hoverRed || "var(--md-surface-container-high)";
        if (hoverRed) b.style.color = "#fff";
      });
      b.addEventListener("mouseleave", () => {
        b.style.background = "transparent";
        b.style.color = "var(--md-on-surface)";
      });
      b.addEventListener("click", () => {
        if (lbl === "Maximizar") { maximized = !maximized; status.textContent = maximized ? "Ventana maximizada (□)" : "Ventana restaurada (❐)"; }
        else { status.textContent = `Caption button pulsado: ${lbl}`; }
      });
      caps.append(b);
    });
    bar.append(left, caps);
    stage.append(bar, status);
  }

  function demoFluentMotionBank(stage) {
    let pos = 0;
    const track = el("div", { style: "position:relative;height:36px;border-radius:8px;background:var(--md-surface-container);padding:4px;overflow:hidden;" });
    const pill = el("div", { style: "width:76px;height:28px;border-radius:4px;background:var(--md-primary);color:var(--md-on-primary);display:grid;place-items:center;font-size:.75rem;font-weight:600;transition:transform .25s cubic-bezier(0.1,0.9,0.2,1);" }, "Fluent 2");
    track.append(pill);
    const row = el("div", { class: "idemo-row", style: "margin-top:8px;" });
    const status = el("div", { class: "idemo-status" }, "FluentMotionBank · DECELERATE_MID (150ms) / FluentSpring");
    [
      ["DECELERATE_MID (150ms)", "cubic-bezier(0.1,0.9,0.2,1)", "150ms"],
      ["ACCELERATE_MID (100ms)", "cubic-bezier(0.7,0,1,0.5)", "100ms"],
      ["FluentSpring (460/36)", "cubic-bezier(0.34,1.56,0.64,1)", "320ms"],
    ].forEach(([lbl, ease, dur]) => {
      const b = el("button", { type: "button", class: "idemo-btn tonal", style: "font-size:.76rem;" }, lbl);
      b.addEventListener("click", () => {
        pos = pos === 0 ? 180 : 0;
        pill.style.transition = `transform ${dur} ${ease}`;
        pill.style.transform = `translateX(${pos}px)`;
        status.textContent = `Canal animado con ${lbl}`;
      });
      row.append(b);
    });
    stage.append(track, row, status);
  }

  /* ---- Map every control ID to its interactive builder ---- */
  const BUILDERS = {
    button: demoButtons, fluent_button: demoButtons, icon_button: demoIconButton, fab: demoFab,
    fab_menu: demoFabMenu, split_button: demoSplitDrop, fluent_split_button: demoSplitDrop,
    drop_down_button: demoDropDownButton, menu: demoContextMenu, menu_flyout: demoContextMenu,
    compound_button: demoCompound, hyperlink_button: demoHyperlinkButton,
    segmented_button: demoSegmented, button_group: demoButtonGroup, toolbar: demoToolbar,
    command_bar: demoCommandBar, menu_bar: demoMenuBar,
    text_field: demoTextInput, text_box: demoTextInput,
    text_area: demoTextArea, fluent_text_area: demoTextArea,
    masked_input: demoMaskedInput, currency_input: demoCurrencyInput,
    number_input: demoNumberBox, number_box: demoNumberBox,
    search_bar: demoAutoSuggest, auto_suggest_box: demoAutoSuggest, autocomplete: demoAutocomplete,
    command_palette: demoCommandPalette,
    select: demoSelect, combo_box: demoSelect,
    switch: demoSwitch, toggle_switch: demoSwitch,
    checkbox: demoCheckbox, fluent_checkbox: demoCheckbox,
    radio_group: demoRadio, fluent_radio_group: demoRadio,
    slider: demoSlider, fluent_slider: demoSlider, range_slider: demoRangeSlider,
    rating: demoRating, fluent_rating: demoRating,
    chip: demoFilterChips, tag_input: demoTags,
    otp_input: demoOtp,
    date_picker: (s) => demoDateColorTime(s, "date"),
    calendar_date_picker: (s) => demoDateColorTime(s, "date"),
    date_range_picker: demoDateRange,
    calendar_view: demoCalendarView,
    time_picker: (s) => demoDateColorTime(s, "time"),
    fluent_time_picker: (s) => demoDateColorTime(s, "time"),
    color_picker: (s) => demoDateColorTime(s, "color"),
    fluent_color_picker: (s) => demoDateColorTime(s, "color"),
    signature_pad: demoSignature,
    navigation_view: demoNavView, navigation_rail: demoNavView, navigation_drawer: demoNavigationDrawer,
    navigation_bar: demoNavigationBar,
    tabs: (s) => demoTabs(s, false), pivot: (s) => demoTabs(s, false),
    tab_view: (s) => demoTabs(s, true), dock_manager: demoDockManager,
    breadcrumbs: demoBreadcrumb, breadcrumb_bar: demoBreadcrumb,
    expander: demoExpander, expansion_panel: demoExpander,
    dialog: demoDialog, content_dialog: demoDialog,
    bottom_sheet: demoBottomSheet,
    flyout: demoFluentFlyout, teaching_tip: demoRichCallout, rich_tooltip: demoRichCallout,
    snackbar: demoToast, toast: demoToast,
    alert: demoAlert, info_bar: demoAlert,
    progress: demoProgress, progress_bar_ring: demoProgress, loading_indicator: demoLoadingIndicator,
    data_grid: demoDataGrid, data_table: demoDataTableSimple,
    tree_view: demoTreeView, fluent_tree_view: demoTreeView,
    kanban_board: demoKanban,
    stepper: demoStepper, wizard: demoWizardFlow, pagination: demoPagination,
    bar_chart: demoBarChart,
    waterfall_chart: (s) => demoTreemapWaterfall(s, "waterfall"),
    treemap_chart: (s) => demoTreemapWaterfall(s, "treemap"),
    horizontal_bar_chart: demoHorizontalFunnel, funnel_chart: demoFunnelChart,
    line_chart: demoLineChart, multi_line_chart: demoMultiLineChart, sparkline: demoSparkline,
    scatter_chart: demoScatterChart, candlestick_chart: demoCandlestick,
    gauge_chart: demoGauge, donut_chart: demoDonutChart, kpi_card: demoKpiCard,
    modifiers: demoWidgetModifiers, widget_modifiers: demoWidgetModifiers, fluent_widget_modifiers: demoWidgetModifiers,
    column: (s) => demoLayout(s, "column"),
    row: (s) => demoLayout(s, "row"), grid: (s) => demoLayout(s, "grid"),
    fixed_layout: demoFixedLayout,
    card: demoCard, fluent_card: demoCard,
    split_view: demoSplitView, master_detail: demoMasterDetail,
    scroll_view: demoScrollView, list_view: demoListView, fluent_list_view: demoListView,
    divider: demoDivider, text: demoTypography, fluent_text: demoTypography,
    top_app_bar: demoTopAppBar, title_bar: demoWin11TitleBar, window: demoWindowTheme,
    fluent_window: demoWindowTheme, theme: demoThemeStudio, fluent_theme: demoThemeStudio,
    file_picker: demoFilePicker, drop_zone: demoDropZone,
    image: demoImageControl, carousel: demoCarousel,
    code_block: demoCodeMarkdown, markdown_view: demoMarkdownView,
    vector_canvas: demoVectorCanvas,
    skeleton: demoSkeleton, badge: demoBadgeAvatar,
    avatar: demoAvatarGroup, persona_avatar_group: demoAvatarGroup, fluent_badge_tag_skeleton: demoBadgeAvatar,
    empty_state: demoEmptyStatus, status_bar: demoStatusBar,
    heatmap: demoHeatmapGantt, box_plot_chart: demoBoxPlot,
    radar_chart: demoRadarChart, gantt_chart: demoGanttChart, sankey_chart: demoSankeyChart,
    timeline: demoTimeline, property_grid: demoPropertyTimeline,
    state: demoState,
    "icons-material-symbols": demoIcons,
    fluent_color_icons: demoFluentColorIcons,
    fonts_and_icons: demoFontsAndIcons, fluent_fonts_and_icons: demoFontsAndIcons,
    "motion-system": demoMotion, fluent_motion: demoFluentMotionBank, transitions: demoPageTransitions,
    enterprise_router: demoRouter,
    enterprise_form: demoEnterpriseForm,
    detail_drawer: demoDetailDrawer, notification_center: demoNotificationDrawer,
    data_source: demoDataSource, filter_bar: demoFilterBar,
    enterprise_background: demoBackgroundWorker, task_runner: demoTaskRunner,
    enterprise_export_pdf: demoExportReport, pdf_report: demoPdfReport, export_xlsx: demoExportXlsx,
    enterprise_rbac: demoRbac,
    enterprise_i18n: demoI18nPrefs, enterprise_preferences: demoPreferences,
    rule_engine: demoRuleAudit, audit_log: demoAuditLog,
    enterprise_shortcuts_errors: demoShortcutsCli, cli: demoCliTool,
  };

  function createStandaloneCard(sec, secId) {
    const title = sec.querySelector("h2") ? sec.querySelector("h2").textContent.trim() : secId;
    const card = el("div", { class: "preview-card", "data-standalone-demo": "1" },
      el("div", { class: "preview-header" },
        el("span", {}, `Demo interactivo — ${title}`),
        el("span", {}, "")
      )
    );
    const sig = sec.querySelector(".api-sig");
    if (sig && sig.parentNode === sec) {
      sig.insertAdjacentElement("afterend", card);
    } else {
      sec.appendChild(card);
    }
    return card;
  }

  function upgradeCard(card, secId) {
    const builder = BUILDERS[secId];
    if (!builder || card.dataset.idemoUpgraded) return;
    card.dataset.idemoUpgraded = "1";

    const header = card.querySelector(".preview-header");
    const imgStage = card.querySelector(".preview-stage");
    if (!header) return;

    const liveStage = el("div", { class: "idemo-stage" });
    let built = false;
    function ensureBuilt() {
      if (!built) {
        built = true;
        builder(liveStage);
      }
    }

    const isEn = () => (document.documentElement.lang || "es").toLowerCase().startsWith("en");
    const tabs = el("div", { class: "demo-mode-tabs" });
    const btnLive = el("button", { type: "button", class: "demo-mode-btn active", "data-mode-btn": "live" }, isEn() ? "⚡ Interactive" : "⚡ Interactivo");

    if (imgStage) {
      const btnGpu = el("button", { type: "button", class: "demo-mode-btn", "data-mode-btn": "gpu" }, isEn() ? "📷 GPU Capture" : "📷 Captura GPU");
      function setMode(live) {
        btnLive.classList.toggle("active", live);
        btnGpu.classList.toggle("active", !live);
        if (live) ensureBuilt();
        liveStage.style.display = live ? "flex" : "none";
        imgStage.style.display = live ? "none" : "";
      }
      btnLive.addEventListener("click", () => setMode(true));
      btnGpu.addEventListener("click", () => setMode(false));
      tabs.append(btnLive, btnGpu);
      card.insertBefore(liveStage, imgStage);
      setMode(true);
    } else {
      tabs.append(btnLive);
      card.appendChild(liveStage);
      ensureBuilt();
      liveStage.style.display = "flex";
    }

    const rightSpan = header.querySelector("span:last-child");
    if (rightSpan) rightSpan.replaceWith(tabs);
    else header.appendChild(tabs);
  }

  function syncLangLabels() {
    const en = (document.documentElement.lang || "es").toLowerCase().startsWith("en");
    document.querySelectorAll('[data-mode-btn="live"]').forEach((b) => {
      b.textContent = en ? "⚡ Interactive" : "⚡ Interactivo";
    });
    document.querySelectorAll('[data-mode-btn="gpu"]').forEach((b) => {
      b.textContent = en ? "📷 GPU Capture" : "📷 Captura GPU";
    });
  }

  function init() {
    if ("MutationObserver" in window) {
      new MutationObserver(syncLangLabels).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"],
      });
    }
    const cards = [];
    document.querySelectorAll(".api-section[id]").forEach((sec) => {
      if (!BUILDERS[sec.id]) return;
      let card = sec.querySelector(".preview-card");
      if (!card) card = createStandaloneCard(sec, sec.id);
      cards.push([card, sec.id]);
    });
    if (!cards.length) return;

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              const secId = en.target.closest(".api-section").id;
              upgradeCard(en.target, secId);
              io.unobserve(en.target);
            }
          });
        },
        { rootMargin: "300px" }
      );
      cards.forEach(([card]) => io.observe(card));
    } else {
      cards.forEach(([card, secId]) => upgradeCard(card, secId));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
