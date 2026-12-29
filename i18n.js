/* QuantumGUI Website — Bilingual i18n Engine (ES / EN) */

(function () {
  const EN_KEYS = {
    // Navbar & shared chrome
    "nav.home": "Home",
    "nav.labs": "Ecosystem / Labs",
    "nav.tutorials": "Tutorials",
    "stab.title": "Ecosystem Stability Matrix",
    "stab.sub": "Official status, published version, and API compatibility policy for each QuantumGUI package.",
    "stab.col_prod": "Product",
    "stab.col_pkg": "Package",
    "stab.col_ver": "Version",
    "stab.col_status": "Status",
    "stab.col_prod_ready": "Production Readiness",
    "stab.col_policy": "API Stability Policy",
    "stab.m3_ready": "Yes (recommended)",
    "stab.m3_policy": "Strict SemVer; no breaking changes in 1.x",
    "stab.fl_ready": "Evaluation / internal pilots",
    "stab.fl_policy": "Controlled API evolution during 0.x",
    "stab.sdk_ready": "Suitable for internal apps & RAD prototypes",
    "stab.sdk_policy": "Helpers stabilizing; advance notice before changes",
    "stab.go_ready": "Not available yet (in design)",
    "stab.go_policy": "Pre-release spec subject to change before v0.1",
    "nav.docs": "API Docs",
    "nav.resources": "Palettes & Icons",
    "nav.roadmap": "Roadmap",
    "nav.donate": "Donate",
    "nav.pypi": "PyPI",
    "btn.copy": "Copy",
    "btn.copied": "Copied ✓",

    // Index page
    "idx.title": "QuantumGUI — Native GPU Material Design 3 for Python",
    "idx.pill": "v1.3.0 · Skia GPU + GLFW · Apache-2.0 (100% Free) · 100% Material Design 3 Expressive",
    "idx.h1": "Native GPU <span>Material Design 3</span> interfaces for Python.",
    "idx.hero_p": "QuantumGUI renders every pixel directly on the GPU using <strong>Skia</strong>, with no browser or WebView, featuring dynamic HCT palettes and a clean, reactive <code>with</code> syntax.",
    "idx.cta_docs": "Explore API",
    "idx.cta_install": "How to install",
    "idx.cta_pypi": "View on PyPI ↗",
    "idx.install_title": "Quick installation",
    "idx.install_sub": "Requires Python 3.11+ · Zero dependencies on Tkinter, Qt, GTK, or WebView.",
    "idx.inst1_chip": "Recommended · PyPI",
    "idx.inst1_h3": "Standard installation",
    "idx.inst1_p": "Installs QuantumGUI with the Skia + GLFW GPU engine and all 4,304 Material Symbols icons bundled.",
    "idx.inst2_chip": ".EXE Packaging",
    "idx.inst2_h3": "With PyInstaller support",
    "idx.inst2_p": "Includes optional tools to compile your QuantumGUI apps into standalone native executables.",
    "idx.feat_title": "Designed from scratch for Material Design 3",
    "idx.feat_sub": "No improvised CSS or heavy wrappers: official tokens, native GPU rendering, and a Pythonic API.",
    "idx.f1_chip": "Native GPU",
    "idx.f1_h3": "Skia + GLFW Engine",
    "idx.f1_p": "The same GPU-accelerated 2D engine powering Flutter and Android. ~15 MB dependencies, 60–120 FPS, and HiDPI support.",
    "idx.f2_chip": "Dynamic Color",
    "idx.f2_h3": "Automatic HCT Palettes",
    "idx.f2_p": "From a single <code>seed</code> color, generates all 30+ official M3 roles (including <code>surface_container_*</code>) in light and dark mode.",
    "idx.f3_chip": "with Syntax",
    "idx.f3_h3": "Pythonic & Reactive",
    "idx.f3_p": "Declarative tree with <code>with</code> blocks, typed chainable modifiers (<code>.padding()</code>, <code>.fill_width()</code>), and <code>ui.state()</code>.",
    "idx.f4_chip": "M3 Catalog",
    "idx.f4_h3": "97 Components + 4,304 Variable Icons",
    "idx.f4_p": "Virtualized DataGrid (100k rows), GPU Charts, AppBar, NavigationDrawer, FAB, Scrim Dialogs, DatePicker, PDF/Excel export, and more.",
    "idx.pg_pill": "Try the theme right on this site",
    "idx.pg_title": "One <code>seed</code>, the entire app transformed",
    "idx.pg_sub": "Click the color dots in the top bar or toggle dark mode to see how surface, container, and accent tokens respond live.",
    "idx.pg_cta": "Go to the full API reference →",
    "idx.pg_box_title": "Interactive M3 components",
    "idx.don_pill": "100% Free · Apache-2.0 · Sponsors & Donations",
    "idx.don_title": "Power the development of QuantumGUI",
    "idx.don_sub": "QuantumGUI is 100% free for personal and commercial use under the Apache-2.0 license. If it saves you time or powers your company's apps, support its ongoing development with a donation or sponsorship.",
    "idx.don_fb": "Sponsor inquiries & contact on Facebook",
    "idx.don_box_title": "Donate or Sponsor via PayPal",
    "idx.don_btn": "Donate",
    "idx.don_powered": "Powered by",
    "idx.sp1_h3": "Individual Supporter",
    "idx.sp1_p": "One-time or monthly contribution to sustain ongoing maintenance + listed in SPONSORS.md.",
    "idx.sp2_h3": "Community Backer",
    "idx.sp2_p": "Featured mention in the README & official website + Roadmap priority voting.",
    "idx.sp3_h3": "Corporate Sponsor",
    "idx.sp3_p": "Your company logo & link featured in the Sponsors section on the website, GitHub & PyPI.",
    "idx.sp4_h3": "Featured Sponsor",
    "idx.sp4_p": "Featured logo on the homepage, API docs, and special mention in every release.",
    "idx.sp_cta": "Support via PayPal ↗",
    "idx.sp_cta_corp": "Become a Sponsor ↗",
    "footer.main": 'QuantumGUI · Native Material Design 3 GUI library for Python · <a href="docs.html">API Docs</a> · <a href="https://pypi.org/project/quantumgui/" target="_blank" rel="noopener noreferrer">PyPI</a> · <a href="https://www.facebook.com/Quantum.CORP.1788" target="_blank" rel="noopener noreferrer">Contact &amp; inquiries</a>',
    "footer.roadmap": 'QuantumGUI · Native Material Design 3 GUI library for Python · <a href="index.html">Home</a> · <a href="docs.html">API Docs</a> · <a href="https://pypi.org/project/quantumgui/" target="_blank" rel="noopener noreferrer">PyPI</a> · <a href="https://www.facebook.com/Quantum.CORP.1788" target="_blank" rel="noopener noreferrer">Contact &amp; inquiries</a>',

    // Roadmap page
    "rm.title": "Roadmap — QuantumGUI",
    "rm.pill": "Public roadmap · v0.1 → v2.0",
    "rm.h1": "QuantumGUI Roadmap",
    "rm.lead": "Transparent tracking of <strong>QuantumGUI</strong>'s evolution into the most complete and powerful GPU-accelerated <strong>Material Design 3</strong> desktop GUI library.",
    "rm.prog_label": "Current platform progress",
    "rm.prog_detail": "14 of 22 phases completed (64%) · v1.3.1 · Next: SDK v0.2 (Alerts/Vault/Watcher), QuantumRAD Studio &amp; Enterprise Scale",
    "docs.expand_all": "Expand all",
    "docs.collapse_all": "Collapse all",
    "fl.title": "QuantumGUI Fluent — Native GPU Microsoft Fluent 2 / WinUI 3 for Python",
    "fl.pill": "quantumgui-fluent · v0.1.5 · Microsoft Fluent 2 / WinUI 3 · Apache-2.0",
    "fl.h1": "Native GPU <span>Fluent 2 / Windows 11</span> Apps in Python",
    "fl.lead": "The official sibling package to QuantumGUI built 100% on Microsoft Fluent 2: 32px desktop density, native Windows 11 Mica & Acrylic, 1px top-lit elevation strokes, and Segoe UI Variable — sharing the same Skia GPU engine, 100k DataGrid, Docking, SQL, and vector PDF.",
    "fl.cta_catalog": "Explore Fluent 2 Controls",
    "fl.cta_m3": "View Material Design 3 Version",
    "fl.cta_api": "Fluent 2 API Docs (120)",
    "fl.cta_tut": "View 40 Fluent 2 Tutorials",
    "nav.m3_docs": "API Documentation (M3)",
    "nav.m3_docs_sub": "125 controls · 13 categories · 100% M3 Expressive",
    "nav.m3_tut": "Tutorials (M3)",
    "nav.m3_tut_sub": "40 step-by-step chapters",
    "nav.fl_home": "Fluent 2 Overview",
    "nav.fl_home_sub": "Windows 11 Mica · 32px Density",
    "nav.fl_docs": "API Documentation (Fluent 2)",
    "nav.fl_docs_sub": "120 controls · WinUI 3 + Enterprise",
    "nav.fl_tut": "Tutorials (Fluent 2)",
    "nav.fl_tut_sub": "40 step-by-step Win11 chapters",
    "nav.sdk_home": "Quantum-SDK Overview",
    "nav.sdk_home_sub": "1-line RAD · pip install quantumgui-sdk",
    "nav.sdk_docs": "API Documentation (SDK)",
    "nav.sdk_docs_sub": "22 modules + 1-line functions",
    "hub.title": "QuantumGUI — Python GPU GUI Ecosystem: Material Design 3 & Fluent 2",
    "hub.eyebrow": "QuantumGUI Ecosystem · Skia GPU + GLFW · Apache-2.0 (100% Free)",
    "hub.h1": "One Python GPU Engine.<br /><span class=\"grad-text\">Two Native Design Systems.</span>",
    "hub.lead": "Build ultra-fast desktop apps in pure Python with zero Qt, Tkinter, or Electron. Pick Material Design 3 Expressive or Microsoft Fluent 2 / Windows 11 on the same enterprise engine.",
    "hub.m3_desc": "Dynamic colors, expressive buttons and charts for cross-platform apps. The stable choice for getting started.",
    "hub.m3_api": "API Docs (122)",
    "hub.m3_tut": "Tutorials (40)",
    "hub.fl_desc": "Compact controls, panels and tabs inspired by Windows 11. A preview release for prototypes.",
    "hub.fl_view": "Explore Fluent 2",
    "hub.fl_api": "API Docs (116)",
    "hub.fl_tut": "Tutorials (40)",
    "hub.cmp_h": "Which one should you pick?",
    "hub.cmp_sub": "Both products share the exact same Skia GPU engine, declarative Python API, and Enterprise suite.",
    "hub.cmp_col1": "Criteria",
    "hub.cmp_r1": "Visual philosophy",
    "hub.cmp_r1_m3": "Expressive, dynamic HCT color, pill shapes & morphing",
    "hub.cmp_r1_fl": "Windows 11 desktop productivity, Mica, Acrylic & 1px strokes",
    "hub.cmp_r2": "Control density",
    "hub.cmp_r2_m3": "Airy (40dp default + xs–xl scale)",
    "hub.cmp_r2_fl": "High Desktop density (32px WinUI 3 standard)",
    "hub.cmp_r3": "Best suited for",
    "hub.cmp_r3_m3": "Modern cross-platform apps, BI dashboards, desktop SaaS",
    "hub.cmp_r3_fl": "ERPs, accounting/medical/industrial software & Windows 11 apps",
    "hub.cmp_r4": "Shared Enterprise Engine",
    "hub.cmp_r4_both": "100k-row DataGrid · IDE Docking · SQL/CSV · Vector PDF · Excel XLSX · 18 GPU Charts · RBAC · i18n · Apache-2.0",
    "hub.eng_h": "Shared Enterprise Engine",
    "hub.eng_sub": "Production-grade tooling available in both packages with zero heavy dependencies.",
    "hub.f1": "Hardware-accelerated native rendering at 60–120 FPS, automatic DPI scaling, and zero embedded browser.",
    "hub.f2": "O(1) virtualization, inline editing, combined filters, totals, and direct SQLite, CSV & DataFrame connectors.",
    "hub.f3": "Dockable panels with tabs & native OS pop-out windows + 18 vector BI charts rendered on GPU.",
    "hub.f4": "Native multi-page vector PDF & XLSX export with zero external libraries, plus RBAC, audit logs, and i18n.",
    "idx.don_h": "100% Open Source (Apache-2.0) · Support the Ecosystem",
    "idx.don_sub": "Both QuantumGUI Material 3 and QuantumGUI Fluent 2 are completely free for personal and commercial use. Support ongoing development with a voluntary donation.",
    "idx.don_paypal": "Donate with PayPal",
    "idx.don_gh": "GitHub Sponsors",
    "idx.don_contact": "Contact",
    "fl.preview_h": "Real Skia GPU Render · Fluent 2 (Light & Dark)",
    "fl.preview_sub": "Toggle the ☾ / ☀ button at the top right to compare the real quantumgui-fluent screenshot in light and dark mode.",
    "fl.cat_h": "Included Official Microsoft Fluent 2 Controls",
    "fl.cat_sub": "Built from scratch with Fluent 2 tokens, 4px/8px corners, 1px elevation strokes, and Windows 11 micro-interactions.",
    "rm.f_all": "All phases (22)",
    "rm.f_done": "✓ Completed (14)",
    "rm.f_planned": "⏳ Planned (8)",
    "rm.status_done": "✓ Completed",

    // Resources (Palettes & Icons) page
    "res.eyebrow": "Design Resources · Material 3 & Fluent 2",
    "res.h1": "Color Palettes & Icons",
    "res.lead": "Explore the real color tokens generated by <strong>Material Design 3</strong> (<code>Theme</code>) and <strong>Microsoft Fluent 2</strong> (<code>FluentTheme</code>) in Light/Dark mode, and search all <strong>4,304 Material Symbols icons</strong> built into both libraries. Click any swatch or icon to copy.",
    "res.pal_h": "Color Palettes by Library",
    "res.pal_sub": "Pick the library, seed/accent color, and Light or Dark mode. Every swatch shows the exact hex value generated by the theme engine.",
    "res.mode_light": "☀ Light",
    "res.mode_dark": "☾ Dark",
    "res.ico_h": "Icon Explorer (4,304 Material Symbols)",
    "res.ico_sub": "All icons are bundled inside both <code>quantumgui</code> and <code>quantumgui-fluent</code> with zero external downloads. Click any icon to copy its exact name.",
    "res.fmt_name": 'Copy: "name"',
    "res.ico_fill": "Filled",
    "res.cat_popular": "Popular",
    "res.cat_actions": "Actions",
    "res.cat_nav": "Navigation",
    "res.cat_erp": "ERP & Business",
    "res.cat_charts": "Charts & Data",
    "res.cat_files": "Files & PDF",
    "res.cat_comm": "Users & Chat",
    "res.cat_all": "All (4,304)",
    "res.load_more": "Load more icons",

    // Quantum-SDK (Beta) page
    "sdk.beta_pill": "v0.1.0 · Live on PyPI · Apache-2.0",
    "sdk.h1": "Write as little code as possible. <span>1-line RAD in Python.</span>",
    "sdk.lead": "<strong>Quantum-SDK</strong> is the independent RAD kit for the QuantumGUI ecosystem: <strong>158 direct 1-line functions</strong> and <strong>22 modules</strong> for Multi-DB (SQLite/MySQL/PostgreSQL/SQL Server), Excel/Word/PDF/CSV/ZIP, OS essentials, JWT, LATAM validators, QR/Barcodes SVG, Computer Vision (Pillow/OpenCV/NumPy/scikit-image), and native dialogs compatible with both <strong>Material Design 3</strong> and <strong>Windows 11 Fluent 2</strong>.",
    "sdk.cta_docs": "Explore SDK API (158 functions)",
    "sdk.cta_fl": "View QuantumGUI Fluent 2",
    "sdk.cta_m3": "View Material Design 3",
    "sdk.coming_pypi": "v0.1.0 · Live on PyPI",
    "sdk.feat_h": "Built for fast coding, zero boilerplate",
    "sdk.feat_sub": "In active development (Beta): new productivity functions are added continuously and documented live on this site.",
    "sdk.f1_h": "CRUD with zero repetitive SQL",
    "sdk.f1_p": "<code>db_create()</code>, <code>db_add()</code>, <code>db_list()</code>, <code>db_find()</code>, <code>db_search()</code>, and <code>db_backup()</code> in 1 line.",
    "sdk.f2_h": "Automatic Dual UI Compatibility",
    "sdk.f2_p": "<code>ok()</code>, <code>alert()</code>, <code>confirm()</code>, <code>prompt()</code>, <code>fill_table()</code>, and <code>set_theme()</code> automatically adapt to Material 3 or Fluent 2.",
    "sdk.f3_h": "Zero-Dependency Exports",
    "sdk.f3_p": "<code>to_excel()</code>, <code>to_csv()</code>, <code>from_csv()</code>, <code>to_pdf()</code>, and <code>zip_folder()</code> with zero external libraries.",
    "sdk.f4_h": "Everything an ERP Needs",
    "sdk.f4_p": "Tax/discounts, dates, REST HTTP, PBKDF2-SHA256, SMTP mail, clipboard, TTL cache, logs, and background tasks.",
    "rm.status_planned": "⏳ Planned",

    "rm.p1_h": "Phase 1 — GPU Core (Skia) & M3 Theme Engine",
    "rm.p1_1": "<strong>Native GPU Window:</strong> GLFW + OpenGL + Skia with HiDPI and scroll support.",
    "rm.p1_2": "<strong>HCT Dynamic Color:</strong> 6 tonal palettes and 30+ M3 roles in light/dark mode.",
    "rm.p1_3": "<strong>Official Tokens:</strong> Typography scale, Shape, Elevation, and State Layers + Ripple.",
    "rm.p1_4": "<strong>Pythonic API:</strong> <code>with</code> blocks, chainable modifiers, and <code>ui.state()</code>.",
    "rm.p1_5": "<strong>Core Widgets:</strong> <code>Column</code>, <code>Row</code>, <code>Card</code>, <code>Text</code>, <code>Button</code> (5 variants), <code>Switch</code>, and <code>TextField</code>.",

    "rm.p2_h": "Phase 2 — Material Design 3 Form Controls",
    "rm.p2_1": "<strong>Checkbox:</strong> Animated with indeterminate <code>tristate</code> and error state.",
    "rm.p2_2": "<strong>RadioGroup:</strong> Exclusive vertical or horizontal selection.",
    "rm.p2_3": "<strong>Slider:</strong> Draggable continuous or discrete (<code>step</code>) with floating value bubble.",
    "rm.p2_4": "<strong>Select:</strong> Exposed M3 dropdown with floating menu on the <em>overlay</em> layer.",
    "rm.p2_5": "<strong>Chip:</strong> <code>filter</code>, <code>assist</code>, <code>input</code>, and <code>suggestion</code> variants with Ripple.",

    "rm.p3_h": "Phase 3 — Navigation, AppBar, FAB & Overlays",
    "rm.p3_1": "<strong>TopAppBar:</strong> 64dp M3 top bar with right-side actions via <code>with</code>.",
    "rm.p3_2": "<strong>NavigationRail, NavigationBar &amp; NavigationDrawer:</strong> Side, bottom, and modal drawer navigation.",
    "rm.p3_3": "<strong>FAB &amp; IconButton:</strong> <code>small</code>, <code>medium</code>, <code>large</code> sizes and Extended FAB.",
    "rm.p3_4": "<strong>Dialog &amp; Snackbar:</strong> Modal dialog with <em>scrim</em> (28dp) and non-modal notifications.",
    "rm.p3_5": "<strong>ProgressIndicator &amp; Divider:</strong> Linear and circular progress (determinate &amp; indeterminate).",

    "rm.p4_h": "Phase 4 — Desktop UX & Data Components",
    "rm.p4_1": "<strong>Native cursors &amp; keyboard:</strong> <code>pointer</code>, <code>ibeam</code>, <code>ew_resize</code>, <code>Tab</code>/<code>Shift+Tab</code>, and focus trapping.",
    "rm.p4_2": "<strong>Pro TextField &amp; Fonts:</strong> Mouse/Shift selection and <code>ui.load_font(.ttf/.otf)</code>.",
    "rm.p4_3": "<strong>Tabs &amp; Tooltips:</strong> Animated tabs and <code>.tooltip()</code> on any widget.",
    "rm.p4_4": "<strong>DatePicker &amp; TimePicker:</strong> M3 calendar and 24h/12h AM-PM analog dial.",
    "rm.p4_5": "<strong>DataTable &amp; Lists:</strong> 12 data types (including images/avatars) and 1/2/3-line <code>ListView</code>.",

    "rm.p5_h": "Phase 5 — Advanced M3 Components",
    "rm.p5_1": "<strong>BottomSheet:</strong> Modal bottom sliding sheet with 28dp corners and <em>drag handle</em>.",
    "rm.p5_2": "<strong>Context Menu:</strong> M3 dropdown menu with icons, shortcuts, and <code>.open_at(x, y)</code>.",
    "rm.p5_3": "<strong>SegmentedButton &amp; Badge:</strong> Segmented buttons (single/multi) and dot/counter badges.",
    "rm.p5_4": "<strong>SearchBar:</strong> Pill-shaped M3 search bar with live typing and quick clear.",
    "rm.p5_5": "<strong>Image &amp; ScrollView:</strong> GPU image (<code>cover</code> / <code>contain</code> / <code>fill</code>) and scrollable container with M3 scrollbar.",

    "rm.p6_h": "Phase 6 — Data, GPU Charts (13 types) & Advanced Inputs",
    "rm.p6_1": "<strong>Native GPU Charts (12 types):</strong> <code>Line</code>, <code>Bar</code>, <code>HorizontalBar</code>, <code>Donut</code>, <code>Gauge</code>, <code>MultiLine</code>, <code>Heatmap</code>, <code>Radar</code>, <code>Scatter</code>, <code>Funnel</code>, <code>Candlestick</code>, and <code>Gantt</code>.",
    "rm.p6_2": "<strong>KPICard:</strong> Metric cards with percentage delta and mini <em>sparkline</em>.",
    "rm.p6_3": "<strong>TreeView, Pagination &amp; ExpansionPanel:</strong> Hierarchical tree, M3 paginator, and data accordions.",
    "rm.p6_4": "<strong>Skeleton:</strong> Animated loading placeholders for dashboards and tables.",
    "rm.p6_5": "<strong>Advanced inputs:</strong> <code>TextArea</code>, <code>RangeSlider</code>, <code>NumberInput</code>, <code>ColorPicker</code>, and native <code>FilePicker</code>.",
    "rm.p6_6": "<strong>Pro layout:</strong> Responsive <code>Grid</code> and resizable master-detail <code>SplitView</code>.",

    "rm.p7_h": "Phase 7 — Universal Style Engine, Visual QA & Living Docs",
    "rm.p7_1": "<strong>Universal Style Engine:</strong> <code>.bg()</code>, <code>.fg()</code>, <code>.accent()</code>, <code>.border()</code>, <code>.radius()</code>, <code>.elevation()</code>, <code>.opacity()</code>, and <code>.min_size()</code>/<code>.max_size()</code> across all controls.",
    "rm.p7_2": "<strong>Spring Animations (M3 Expressive):</strong> Real spring physics (<code>SpringValue</code>) and button <em>corner morphing</em>.",
    "rm.p7_3": "<strong>M3 Medium &amp; High Contrast:</strong> Official <code>contrast=\"standard\" | \"medium\" | \"high\"</code> schemes in light and dark mode.",
    "rm.p7_4": "<strong>Native Multi-Window:</strong> Independent OpenGL/Skia contexts with <code>win.open()</code>, <code>win.close()</code>, and <code>ui.run(w1, w2)</code>.",
    "rm.p7_5": "<strong>Visual Pixel Tests (Skia):</strong> Automated pixel-by-pixel verification of borders, hover, ripple, and opacity.",
    "rm.p7_6": "<strong>API Docs with 118 real screenshots:</strong> Parameter-by-parameter reference with <code>@2x</code> Light &amp; Dark renders.",

    "rm.p8_h": "Phase 8 — Pro Forms & Advanced Selection",
    "rm.p8_1": "<strong>Autocomplete / ComboBox:</strong> <code>ui.autocomplete()</code> with instant filtering and keyboard navigation.",
    "rm.p8_2": "<strong>TagInput / MultiSelect:</strong> <code>ui.tag_input()</code> with inline removable chips, Enter/comma, and Backspace.",
    "rm.p8_3": "<strong>DateRangePicker:</strong> <code>ui.date_range_picker()</code> with M3 calendar and continuous <em>From → To</em> band.",
    "rm.p8_4": "<strong>OTPInput / PinInput:</strong> <code>ui.otp_input()</code> with 2FA/PIN boxes, auto-advance, <code>Ctrl+V</code> paste, and <code>on_complete</code>.",
    "rm.p8_5": "<strong>Rating:</strong> Vector <code>ui.rating()</code> with stars, hover preview, and half-star support.",
    "rm.p8_6": "<strong>DropZone:</strong> <code>ui.drop_zone()</code> with Skia dashed border, native multi-file picker, and attachment list.",
    "rm.p8_7": "<strong>SignaturePad:</strong> Vector GPU <code>ui.signature_pad()</code> for handwritten signatures with PNG export.",

    "rm.p9_h": "Phase 9 — Productivity, Workflows & Desktop Apps",
    "rm.p9_1": "<strong>Breadcrumbs:</strong> Clickable hierarchical <code>ui.breadcrumbs()</code> (<code>Home › Sales › Invoices</code>).",
    "rm.p9_2": "<strong>Stepper / Wizard:</strong> Multi-step <code>ui.stepper()</code> with auto checks, error states, and reactive navigation.",
    "rm.p9_3": "<strong>Timeline:</strong> Vertical <code>ui.timeline()</code> with colored nodes, icons, descriptions, and timestamps.",
    "rm.p9_4": "<strong>CommandPalette (Ctrl+K):</strong> VS Code-style floating <code>ui.command_palette()</code> with live search and shortcuts.",
    "rm.p9_5": "<strong>CalendarView:</strong> Full monthly <code>ui.calendar_view()</code> with month navigation and event pills.",
    "rm.p9_6": "<strong>KanbanBoard:</strong> <code>ui.kanban_board()</code> with GPU <em>drag &amp; drop</em> cards.",
    "rm.p9_7": "<strong>PropertyGrid / Inspector:</strong> Editable key-value <code>ui.property_grid()</code> for creative tools and IDEs.",

    "rm.p10_h": "Phase 10 — Display, Feedback, Media & M3 Expressive",
    "rm.p10_1": "<strong>Alert / Banner:</strong> Embedded <code>ui.alert()</code> with <code>info</code>, <code>success</code>, <code>warning</code>, and <code>error</code> variants, action, and dismiss.",
    "rm.p10_2": "<strong>Avatar &amp; AvatarGroup:</strong> <code>ui.avatar()</code> with presence (<code>online/away/busy/offline</code>) and <code>+N</code> stack.",
    "rm.p10_3": "<strong>Carousel (Official M3):</strong> Horizontal <em>Hero + Peek</em> <code>ui.carousel()</code> with arrows and dot indicators.",
    "rm.p10_4": "<strong>EmptyState:</strong> Polished <code>ui.empty_state()</code> for empty views with large icon and CTA button.",
    "rm.p10_5": "<strong>MarkdownView &amp; CodeBlock:</strong> Native Skia <code>ui.markdown_view()</code> and <code>ui.code_block()</code> with line numbers and Copy.",
    "rm.p10_6": "<strong>StatusBar &amp; VectorCanvas:</strong> Desktop <code>ui.status_bar()</code> and <code>ui.vector_canvas()</code> for direct Skia GPU drawing.",

    "rm.p11_h": "Phase 11 — Advanced BI Charts (18 native GPU types)",
    "rm.p11_1": "<strong>TreemapChart:</strong> <code>ui.treemap_chart()</code> with hierarchical proportional blocks, percentages, and hover.",
    "rm.p11_2": "<strong>SankeyChart:</strong> <code>ui.sankey_chart()</code> with flow-proportional cubic Bézier bands.",
    "rm.p11_3": "<strong>WaterfallChart:</strong> Financial <code>ui.waterfall_chart()</code> (positive, negative, and cumulative totals).",
    "rm.p11_4": "<strong>BoxPlotChart:</strong> Statistical <code>ui.box_plot_chart()</code> with min, Q1, median, Q3, and max.",
    "rm.p11_5": "<strong>Inline Sparkline:</strong> Compact <code>ui.sparkline()</code> for embedding inside tables, lists, or cards.",

    "rm.p12_h": "Phase 12 — Enterprise Suite (ERP, Pro DataGrid, Async & Native PDF)",
    "rm.p12_1": "<strong>Enterprise DataGrid:</strong> <code>O(1)</code> virtualized <code>ui.data_grid()</code> for 100,000+ rows, inline editing (double-click / <code>F2</code>), live filter, totals (<code>SUM/AVG/COUNT/MIN/MAX</code>), and CSV/PDF export.",
    "rm.p12_2": "<strong>Form Engine &amp; Masks:</strong> Declarative group validation (<code>ui.form()</code>, <code>ui.validators</code>, <code>is_dirty</code>) and <code>ui.masked_input()</code> (tax ID, phone, card, bank, custom).",
    "rm.p12_3": "<strong>Freeze-free Concurrency:</strong> <code>ui.background()</code> and <code>ui.call_later()</code> with thread-safe GPU main-thread queue.",
    "rm.p12_4": "<strong>Vector PDF Reports &amp; Printing:</strong> <code>win.export_pdf()</code> and <code>ui.export_pdf()</code> using native <code>skia.PDF</code> backend (zero external deps).",
    "rm.p12_5": "<strong>Global Shortcuts &amp; Error Guard:</strong> <code>win.shortcut(\"Ctrl+S\", ...)</code> and <code>win.on_error</code> to prevent abrupt crashes.",
    "rm.p12_6": "<strong>RBAC, i18n, Router &amp; Persistence:</strong> <code>ui.auth()</code> + <code>.require_role()</code>/<code>.require_permission()</code>, <code>ui.i18n()</code> with regional formats, <code>ui.router()</code> with history/guards, and <code>ui.preferences()</code>.",

    "rm.p13_h": "Phase 13 — Ecosystem, CLI, Packaging & v1.0.0",
    "rm.p13_1": "<strong>PyPI v1.0.0 Release:</strong> Complete <code>pyproject.toml</code> with metadata, <code>quantumgui</code> CLI entry point, and <code>1.0.0</code> release.",
    "rm.p13_2": "<strong>Standalone Packaging (.exe):</strong> <code>quantumgui build app.py</code> CLI to compile into a single executable with PyInstaller or Nuitka (auto-collects Skia, GLFW, and OpenGL).",
    "rm.p13_3": "<strong>Hot-Reload &amp; Templates:</strong> <code>quantumgui run app.py --watch</code> with auto-reload on save, <code>quantumgui new --template erp</code>, and <code>quantumgui info</code>.",
    "rm.p13_4": "<strong>QuantumGUI-Go Blueprint (v2.0):</strong> Detailed architecture in <code>docs/QUANTUMGUI_GO_BLUEPRINT.md</code> to replicate the library 1:1 in Go as an independent project.",

    "rm.p14_h": "Phase 14 — 100% Material Design 3 + M3 Expressive, Variable Icons & GPU Transitions (v1.2.4)",
    "rm.p14_1": "<strong>100% M3 Color:</strong> All 7 official Dynamic Scheme variants (<code>tonal_spot</code>, <code>vibrant</code>, <code>expressive</code>, <code>neutral</code>, <code>monochrome</code>, <code>fidelity</code>, <code>content</code>) and all 12 constant Light/Dark <code>*_fixed</code> roles.",
    "rm.p14_2": "<strong>M3 Expressive Typography &amp; Shapes:</strong> 30 typography roles (15 Baseline + 15 Emphasized) with <code>brand_font</code>/<code>plain_font</code>, and 10-level shape scale up to <code>extra_extra_large</code> (48dp) + asymmetric corners.",
    "rm.p14_3": "<strong>Variable Material Symbols:</strong> 4,304+ embedded icons with real Skia GPU support for all 4 official axes (<code>fill</code>, <code>weight</code>, <code>grade</code>, <code>optical_size</code>).",
    "rm.p14_4": "<strong>Motion &amp; GPU Transitions:</strong> Expressive/Standard <code>MotionScheme</code>, exact <code>cubic-bezier</code> solver (10 curves + 16 durations), <code>ui.window(..., transition=...)</code>, and <code>ui.animated_switcher()</code>.",

    "rm.p15_h": "Phase 15 — <code>quantumgui-django</code>: Python GUI Interfaces for Django Pages (0% JavaScript)",
    "rm.p15_1": "<strong><code>@page</code> Decorator in <code>views.py</code>:</strong> Write complete Django web pages using QuantumGUI's declarative <code>with</code> syntax (<code>ui.column</code>, <code>ui.card</code>, <code>ui.text_field</code>, <code>ui.button</code>, <code>ui.data_grid</code>), with zero HTML, CSS, or JavaScript.",
    "rm.p15_2": "<strong><code>Theme</code> HCT → Material Design 3 CSS Engine:</strong> Direct reuse of the perceptual HCT engine to auto-inject M3 CSS variables (Light/Dark, 7 Dynamic Schemes, 12 Fixed roles, Typography, and Shapes).",
    "rm.p15_3": "<strong>Server-Side Python Events:</strong> <code>on_click</code>, <code>on_change</code>, and <code>on_submit</code> callbacks executed directly in Python inside Django with native access to the ORM (<code>Model.objects</code>), <code>request.user</code>, sessions, and <code>@login_required</code>.",
    "rm.p15_4": "<strong>Live DOM Patching without Reloads:</strong> Automatic ~2 KB micro-runtime (invisible to the developer) over HTTP/HTMX or WebSockets (Django Channels) to update <code>ui.state</code>, grids, and snackbars instantly.",

    "rm.p16_h": "Phase 16 — Visual Reports, Invoices & Labels Designer (PDF, Thermal, QR & Barcodes)",
    "rm.p16_1": "<strong>Visual Drag &amp; Drop GPU Designer:</strong> <code>ui.report_designer()</code> with bands (<em>Header, Detail, Footer, Summary</em>), millimeter rulers, snap-to-grid, alignment guides, and live property inspector.",
    "rm.p16_2": "<strong>Custom Invoices, Receipts &amp; Reports:</strong> Data-bound dynamic fields (<code>{{customer.name}}</code>, <code>{{invoice.total}}</code>), auto-paginated item tables, subtotals/taxes, and vector logos.",
    "rm.p16_3": "<strong>Thermal Labels &amp; POS Tickets:</strong> Preset and custom paper sizes in <code>mm</code> (A4, Letter, 80mm/58mm POS tickets, 100×50mm / 50×25mm labels, multi-label sheets).",
    "rm.p16_4": "<strong>Native Vector Barcodes &amp; QR Codes:</strong> Crisp Skia GPU generation (<code>QR</code>, <code>Code128</code>, <code>EAN-13</code>, <code>DataMatrix</code>) for e-invoicing, logistics, inventory, and retail.",
    "rm.p16_5": "<strong>Reusable Templates &amp; Headless Engine:</strong> Save/load <code>.qreport.json</code> templates so end users can design their own invoices and labels, with batch rendering to <strong>vector PDF</strong> (<code>skia.PDF</code>) or direct printing.",

    "rm.p17_h": "Phase 17 — <code>Quantum-SDK Pro</code>: Office, Thermal POS, Multi-DB, Automation &amp; Security (1-Line)",
    "rm.p17_1": "<strong>Zero-Dependency Office &amp; Documents:</strong> <code>from_excel()</code> (native <code>.xlsx</code> reader without pandas/openpyxl), <code>docx_fill()</code> (fill Word <code>.docx</code> templates in 1 line), and <code>invoice_pdf()</code> with logo, tax, and QR code.",
    "rm.p17_2": "<strong>Point of Sale (POS) &amp; Thermal Printers:</strong> <code>ticket_pos()</code> 58mm/80mm ESC/POS receipts with aligned columns, barcodes, QR, auto-cut, and cash register helpers.",
    "rm.p17_3": "<strong>Unified Multi-Engine Database (1-Line):</strong> Same simple API (<code>db_use</code>, <code>db_create</code>, <code>db_add</code>, <code>db_list</code>, <code>db_find</code>, <code>db_sql</code>) for <strong>SQLite, MySQL / MariaDB, PostgreSQL, and Microsoft SQL Server</strong> with automatic SQL dialect translation, <code>db_sync_schema()</code>, soft delete, and Full-Text Search.",
    "rm.p17_4": "<strong>Desktop &amp; Network Automation:</strong> <code>notify_os()</code> (native Win11/macOS/Linux notifications), real-time <code>watch_folder()</code>, <code>check_update()</code> for executables, <code>ftp_upload()</code>/<code>ftp_download()</code>, <code>whatsapp_link()</code>, and <code>mini_api()</code>.",
    "rm.p17_5": "<strong>1-Line Enterprise Security:</strong> <code>jwt_encode()</code> / <code>jwt_decode()</code> (HMAC-SHA256), <code>encrypt_file()</code> / <code>decrypt_file()</code> for encrypted backups, and <code>audit_event()</code> traceability.",

    "rm.p18_h": "Phase 18 — <code>Quantum-SDK AI &amp; ML</code>: 1-Line Machine Learning (<code>scikit-learn</code>) &amp; AI (<code>LangChain</code>)",
    "rm.p18_1": "<strong>1-Line Prediction &amp; Classification with <code>scikit-learn</code>:</strong> <code>ml_predict(rows, target=\"sales\")</code> and <code>ml_classify(rows, target=\"risk\")</code> with automatic numeric/text preprocessing, evaluation, and <code>ml_save()</code> / <code>ml_load()</code>.",
    "rm.p18_2": "<strong>Clustering, Anomaly Detection &amp; Forecasting:</strong> <code>ml_cluster(customers, k=4)</code> for automatic customer segmentation, <code>ml_anomalies(rows)</code> for outlier/fraud detection, and <code>ml_forecast(series, periods=6)</code> for sales forecasting.",
    "rm.p18_3": "<strong>Simplified Generative AI with <code>LangChain</code>:</strong> <code>ai_ask(prompt)</code> and <code>ai_extract(text, schema={...})</code> to turn invoices, emails, or PDFs into structured Python dicts ready for <code>db_add()</code>.",
    "rm.p18_4": "<strong>Document Chat (RAG) &amp; Natural-Language SQL:</strong> <code>ai_chat_pdf(\"contract.pdf\", question)</code> and <code>ai_sql(\"erp.db\", \"How much did we sell this month?\")</code> with direct 1-line answers.",
    "rm.p18_5": "<strong>Tool-Using SDK Agents:</strong> <code>ai_agent(tools=[db_list, to_excel, send_email])</code> shipped as optional extras (<code>pip install quantumgui-sdk[ml,ai]</code>) so the core SDK stays 100% zero-dependency.",

    "rm.p19_h": "Phase 19 — <code>Quantum-SDK OS &amp; Hardware</code>: Native Operating System Control in 1 Line (0 Dependencies)",
    "rm.p19_1": "<strong>Power, OS Theme &amp; Diagnostics:</strong> <code>is_dark_mode()</code> (auto-sync with Windows 11/macOS), <code>prevent_sleep()</code> / <code>allow_sleep()</code>, <code>battery_info()</code>, <code>uptime()</code>, <code>is_admin()</code>, and <code>lock_screen()</code>.",
    "rm.p19_2": "<strong>Single Instance, Processes &amp; Services:</strong> <code>single_instance()</code> (prevents duplicate app launches), <code>run_cmd()</code>, <code>launch_app()</code>, <code>is_running()</code>, <code>kill_process()</code>, <code>list_processes()</code>, and <code>service_status()</code>.",
    "rm.p19_3": "<strong>Local Network &amp; Server Diagnostics:</strong> <code>ping()</code>, <code>port_open()</code> (verify SQL/API/printer availability), <code>free_port()</code>, <code>mac_address()</code>, <code>public_ip()</code>, <code>dns_lookup()</code>, and <code>wifi_name()</code>.",
    "rm.p19_4": "<strong>Pro Files, Backups &amp; Recycle Bin:</strong> <code>move_to_trash()</code> (OS Recycle Bin), <code>sync_folders()</code> (incremental mirror), <code>clean_old_files()</code>, <code>folder_size()</code>, streaming <code>file_hash()</code>, <code>temp_file()</code>, and <code>rename_bulk()</code>.",
    "rm.p19_5": "<strong>Native Desktop Integration:</strong> <code>startup_enable()</code> / <code>startup_disable()</code>, <code>create_shortcut()</code>, <code>reg_get()</code> / <code>reg_set()</code> (Windows Registry), <code>list_printers()</code>, <code>default_printer()</code>, <code>list_drives()</code>, <code>disk_space()</code>, <code>ram_info()</code>, <code>screen_size()</code>, <code>beep()</code>, and <code>speak()</code>.",
    "rm.p20_h": "Phase 20 — <code>Quantum-SDK v0.2</code>: Mobile Alerts, Encrypted Vault, Watcher, <code>data_ops</code> &amp; <code>pdf_kit</code>",
    "rm.p20_1": "<strong>Mobile Alerts &amp; Webhooks (0 deps):</strong> <code>send_telegram()</code>, <code>send_slack()</code>, <code>send_discord()</code>, and <code>send_webhook(url, payload, secret)</code> in 1 line for critical stock, sales, or error alerts.",
    "rm.p20_2": "<strong>Reversible Encryption &amp; Vault (<code>vault</code>):</strong> <code>vault_set()</code> / <code>vault_get()</code>, <code>encrypt_text()</code> / <code>decrypt_text()</code>, and <code>encrypt_file()</code> / <code>decrypt_file()</code> (Windows DPAPI / master key) for SMTP credentials, tokens, and encrypted backups.",
    "rm.p20_3": "<strong>Live Folder Watcher &amp; Auto-Updater (0 deps):</strong> background <code>watch_folder(path, on_created, pattern)</code> for automatic XML/CSV invoice ingestion + <code>check_update()</code> / <code>download_update()</code> with SHA-256 verification for <code>.exe</code> apps.",
    "rm.p20_4": "<strong>Advanced Data Operations (<code>data_ops</code>):</strong> <code>diff_records(before, after)</code> for field-level auditing, <code>validate_rows(rows, rules)</code> with per-row error reports, <code>merge_rows()</code>, and <code>pivot_rows()</code>.",
    "rm.p20_5": "<strong>PDF Reading/Editing &amp; Voice (<code>pdf_kit</code> + <code>desk_media</code>):</strong> <code>pdf_text()</code>, <code>pdf_pages()</code>, <code>pdf_merge()</code>, <code>pdf_split()</code>, plus <code>speak()</code> (native TTS), <code>beep()</code>, and <code>screenshot()</code>.",
    "rm.p20_6": "<strong>Enterprise Query Builder (<code>db_query()</code>):</strong> fluent parameterized queries (zero SQL injection) with <code>join()</code> / <code>left_join()</code>, <code>where()</code> / <code>or_where()</code> / <code>where_in()</code> / <code>where_between()</code>, <code>group_by()</code>, <code>having()</code>, <code>paginate()</code>, Window Functions (running totals / rankings), <code>with db_transaction():</code>, <code>upsert()</code>, and <code>bulk_insert()</code>.",
    "rm.p21_h": "Phase 21 — <code>QuantumRAD Studio</code>: Visual Web App Builder (ERD, 12-Col Views, Admin Panel &amp; REST API)",
    "rm.p21_1": "<strong>Visual Database Analysis (GPU ERD):</strong> draggable Skia diagram with entity cards, <code>ForeignKey</code> relations, and automatic model &amp; migration generation.",
    "rm.p21_2": "<strong>Visual 12-Column Form &amp; View Designer:</strong> control palette, WYSIWYG canvas, and live property inspector outputting selectable <strong>Fluent 2</strong> or <strong>Material 3</strong> web apps (semantic HTML + CSS Design Tokens + HTMX, zero npm).",
    "rm.p21_3": "<strong>Master-Detail, Pro Admin Panel &amp; Auth/RBAC:</strong> <code>TabularInline</code> + dynamic formsets, inline editing (<code>list_editable</code>), color status badges, bulk actions, Login/Register, and role-based permission matrices.",
    "rm.p21_4": "<strong>REST API + Swagger UI + Safe Regeneration:</strong> automatic <code>/api/v1/</code> JSON endpoints with OpenAPI 3.0, starter blueprints (ERP, CRM, Clinic), and protected <code>core/hooks.py</code> so custom code is never overwritten.",
    "rm.p21_5": "<strong>Visual Query Builder:</strong> no-SQL designer with auto-suggested <code>JOIN</code>s from the ERD, filters, <code>GROUP BY</code> / <code>SUM</code> / <code>HAVING</code>, saved parameterized queries (<code>:date_from</code>), and direct binding to tables, BI charts, reports, and API endpoints.",
    "rm.p22_h": "Phase 22 — Complex Enterprise Systems Architecture (Enterprise Scale)",
    "rm.p22_1": "<strong>Workflow &amp; Approval Engine:</strong> declarative state machines (<em>Draft → Review → Approved → Invoiced</em>) with role permissions, required comments, and immutable transition logs.",
    "rm.p22_2": "<strong>Offline-First Branch Sync:</strong> continuous local SQLite operation with background sync queue to central PostgreSQL / API and automatic conflict resolution on reconnect.",
    "rm.p22_3": "<strong>Multi-Company / Multi-Branch (Multi-Tenant) &amp; Multi-Currency:</strong> automatic <code>tenant_id</code> isolation, multi-currency ledgers, and historical exchange rate tables.",
    "rm.p22_4": "<strong>Fiscal Connectors &amp; Industrial Hardware:</strong> pluggable hooks for E-Invoicing (XML/fiscal QR), HID/Serial barcode scanners, electronic scales, and POS cash drawers.",
    "rm.p22_5": "<strong>Production Observability &amp; Distributed Jobs:</strong> background queues for heavy reports and batch invoicing, performance telemetry, downtime alerts, and automatic crash reporting.",
  };

  // Exact text translations for auto-generated Docs & Tutorials pages
  const TEXT_MAP_EN = {
    "Inicio": "Home",
    "Tutoriales": "Tutorials",
    "Documentación API": "API Docs",
    "Donar": "Donate",
    "Copiar": "Copy",
    "Parámetro": "Parameter",
    "Parámetro / Método": "Parameter / Method",
    "Tipo": "Type",
    "Por defecto": "Default",
    "Qué hace": "Description",
    "Principiante": "Beginner",
    "Intermedio": "Intermediate",
    "Avanzado": "Advanced",
    "Empresarial": "Enterprise",
    "Referencia Completa de la API": "Complete API Reference",
    "Guía Completa de Tutoriales": "Complete Tutorials Guide",
    "Vista previa real · Render Skia GPU (@2x)": "Real preview · Skia GPU Render (@2x)",
    "Light / Dark automático": "Automatic Light / Dark",
    "Fundamentos y Tema M3": "Fundamentals & M3 Theme",
    "Ventana, Layout y Docking": "Window, Layout & Docking",
    "Botones y Acciones M3": "M3 Buttons & Actions",
    "Navegación": "Navigation",
    "Campos de Texto y Formularios": "Text Inputs & Forms",
    "Selección y Pickers": "Selection & Pickers",
    "Media, Dibujo y Código": "Media, Drawing & Code",
    "Overlays, Diálogos y Menús": "Overlays, Dialogs & Menus",
    "Display y Feedback": "Display & Feedback",
    "Tablas, Listas y Datos": "Tables, Lists & Data",
    "Gráficos GPU y BI": "GPU Charts & BI",
    "Productividad Desktop": "Desktop Productivity",
    "Arquitectura, Seguridad y Exportación": "Architecture, Security & Export",
    "Módulo 1 · Primeros Pasos": "Module 1 · Getting Started",
    "Módulo 2 · Temas y Personalización": "Module 2 · Themes & Customization",
    "Módulo 3 · Formularios y Validación": "Module 3 · Forms & Validation",
    "Módulo 4 · Navegación y Overlays": "Module 4 · Navigation & Overlays",
    "Módulo 5 · Productividad y Display": "Module 5 · Productivity & Display",
    "Módulo 6 · Datos y Gráficos GPU": "Module 6 · Data & GPU Charts",
    "Módulo 7 · Arquitectura Empresarial": "Module 7 · Enterprise Architecture",
    "Módulo 8 · Estilos 100% Material Design 3": "Module 8 · 100% Material Design 3 Styles",
    "Módulo 9 · Docking & M3 Expressive (v1.3.0)": "Module 9 · Docking & M3 Expressive (v1.3.0)",
    "Referencia API — QuantumGUI Fluent 2": "API Reference — QuantumGUI Fluent 2",
    "Tutoriales de QuantumGUI Fluent 2": "QuantumGUI Fluent 2 Tutorials",
    "Fundamentos y Tema Fluent 2": "Fundamentals & Fluent 2 Theme",
    "Tema y Materiales": "Theme & Materials",
    "Navegación Win11": "Win11 Navigation",
    "Botones (32px)": "Buttons (32px)",
    "Entradas y Selección": "Inputs & Selection",
    "Superficies y Feedback": "Surfaces & Feedback",
    "Motor Compartido Enterprise": "Shared Enterprise Engine",
    "Módulo 1 · Inicio en Fluent 2 (Windows 11)": "Module 1 · Getting Started with Fluent 2 (Windows 11)",
    "Módulo 1 · Inicio en Fluent 2": "Module 1 · Getting Started with Fluent 2",
    "Módulo 2 · Controles Desktop 32px": "Module 2 · 32px Desktop Controls",
    "Módulo 3 · Pestañas, Settings y Overlays Win11": "Module 3 · Win11 Tabs, Settings & Overlays",
    "Módulo 3 · Overlays, Pestañas y Settings": "Module 3 · Overlays, Tabs & Settings",
    "Módulo 4 · Estado, Layouts y Modificadores": "Module 4 · State, Layouts & Modifiers",
    "Módulo 4 · Enterprise & Producción": "Module 4 · Enterprise & Production",
    "Módulo 5 · Formularios Pro y Validación": "Module 5 · Pro Forms & Validation",
    "Módulo 6 · Productividad, Media y Canvas": "Module 6 · Productivity, Media & Canvas",
    "Módulo 7 · Datos, SQL y 18 Gráficos GPU": "Module 7 · Data, SQL & 18 GPU Charts",
    "Módulo 8 · Suite Empresarial y Exportación": "Module 8 · Enterprise Suite & Export",
    "Referencia API — Quantum-SDK (Beta)": "API Reference — Quantum-SDK (Beta)",
    "1. Base de Datos Multi-Motor (1 línea)": "1. Multi-Engine Database (1-line)",
    "1. Base de Datos SQLite (1 línea)": "1. SQLite Database (1-line)",
    "2. Mensajes, Diálogos y Controles (M3 & Fluent 2)": "2. Messages, Dialogs & Controls (M3 & Fluent 2)",
    "3. Archivos, Excel, PDF, CSV y ZIP": "3. Files, Excel, PDF, CSV & ZIP",
    "4. Formato, Fechas y Cálculos Comerciales": "4. Formatting, Dates & Business Math",
    "5. HTTP, Seguridad, Config, Caché y Tareas": "5. HTTP, Security, Config, Cache & Tasks",
    "6. Texto, Listas y Datos para ERP": "6. Text, Lists & ERP Data",
    "7. Validadores de Negocio y LATAM": "7. Business & LATAM Validators",
    "8. Escritorio, Sistema e Impresión": "8. Desktop, OS & Printing",
    "9. Fechas Comerciales y Tiempo": "9. Business Dates & Time",
    "10. Hashes, Base64, Descargas y Correo": "10. Hashes, Base64, Downloads & Email",
    "11. Códigos de Barras y QR (SVG Vectorial)": "11. Barcodes & QR Codes (Vector SVG)",
    "12. Imágenes y Visión (Pillow · OpenCV · NumPy · scikit-image)": "12. Images & Computer Vision (Pillow · OpenCV · NumPy · scikit-image)",
    "13. Los 22 Módulos Completos (Namespaces)": "13. All 22 Full Modules (Namespaces)",
    "Función": "Function",
    "Cómo se llama": "Signature",
    "Ejemplo rápido": "Quick Example",
    "Firma": "Signature",
    "Estilo": "Style",
    "Módulo": "Module",
    "Importación": "Import",
    "Guía práctica y concepto": "Practical Guide & Concept",
    "¿Para qué se usa?": "What is it used for?",
    "Sectores y sistemas donde se aplica": "Industries & Systems",
    "Buena práctica:": "Best practice:",
  };

  function translateDocsChrome(lang) {
    const isEn = lang === "en";
    const isSdk =
      document.documentElement.dataset.product === "sdk" ||
      location.pathname.includes("sdk-docs");
    const isFluent =
      document.documentElement.dataset.product === "fluent2" ||
      location.pathname.includes("fluent");

    // Page titles for docs & tutorials
    if (document.body.querySelector(".docs-layout")) {
      const isTut = location.pathname.includes("tutorials");
      if (!document.documentElement.dataset.origTitle) {
        document.documentElement.dataset.origTitle = document.title;
      }
      if (isEn) {
        if (isSdk) {
          document.title = "Quantum-SDK API Documentation (Beta) — QuantumGUI";
        } else if (isFluent) {
          document.title = isTut
            ? "Fluent 2 Tutorials — QuantumGUI Fluent"
            : "Fluent 2 API Documentation — QuantumGUI Fluent";
        } else {
          document.title = isTut
            ? "Complete Tutorials — QuantumGUI"
            : "Complete API Documentation — QuantumGUI";
        }
      } else {
        document.title = document.documentElement.dataset.origTitle;
      }
    }

    // Search input placeholder
    const search = document.getElementById("apiSearch");
    if (search) {
      if (!search.dataset.origPh) search.dataset.origPh = search.placeholder;
      if (isEn) {
        search.placeholder = search.dataset.origPh.includes("tutorial")
          ? "Search tutorial or parameter..."
          : isSdk
          ? "Search SDK function or module..."
          : "Search control, parameter, or example...";
      } else {
        search.placeholder = search.dataset.origPh;
      }
    }

    // Docs / Tutorials lead paragraph
    const lead = document.querySelector(".docs-lead");
    if (lead) {
      if (!lead.dataset.origHtml) lead.dataset.origHtml = lead.innerHTML;
      if (isEn) {
        if (isSdk) {
          lead.innerHTML =
            "Live documentation for <strong>Quantum-SDK</strong> (<em>coming soon on PyPI as <code>quantum-sdk</code></em>): <strong>158 1-line RAD functions</strong> + <strong>22 full modules</strong> with zero required dependencies and automatic compatibility with <strong>Material Design 3</strong> and <strong>Fluent 2</strong>.";
        } else if (isFluent) {
          if (location.pathname.includes("tutorials")) {
            lead.innerHTML =
              "Complete hands-on course in <strong>40 chapters</strong> to master <strong>Microsoft Fluent 2 / WinUI 3</strong> in Python: from native Windows 11 Mica windows and <code>32px</code> desktop controls to ERPs with <code>DataGrid 100k</code>, SQL, 18 GPU charts, IDE Docking, RBAC, and vector PDF.";
          } else {
            lead.innerHTML =
              "Parameter-by-parameter reference for <strong>quantumgui-fluent</strong> (<code>pip install quantumgui-fluent</code>): <strong>116 controls and modules</strong> combining <strong>Microsoft Fluent 2 / WinUI 3</strong> at <code>32px</code> desktop density with native Windows 11 Mica, 18 GPU charts, 100k DataGrid, IDE Docking, and the full Enterprise suite.";
          }
        } else if (location.pathname.includes("tutorials")) {
          lead.innerHTML =
            "Step-by-step hands-on course in <strong>40 individual chapters</strong> — from your first <strong>100% Material Design 3 Expressive</strong> GPU window and IDE Docking to every piece of the enterprise architecture (<code>DataGrid 100k</code>, <code>Async</code>, <code>Vector PDF</code>, <code>Shortcuts</code>, <code>RBAC</code>, <code>i18n</code>, <code>Router</code>, and <code>Persistence</code>) explained separately with all parameters.";
        } else {
          lead.innerHTML =
            "Detailed parameter-by-parameter guide for every <strong>QuantumGUI v1.3.1</strong> control. Includes the <strong>100% Material Design 3 + M3 Expressive</strong> catalog, dockable panels (Docking), and real screenshots rendered by Skia GPU with exact Python examples.";
        }
      } else {
        lead.innerHTML = lead.dataset.origHtml;
      }
    }

    // Stat pills
    document.querySelectorAll(".docs-stat-pill").forEach((el) => {
      if (!el.dataset.origHtml) el.dataset.origHtml = el.innerHTML;
      if (isEn) {
        el.innerHTML = el.dataset.origHtml
          .replace("componentes documentados", "documented components")
          .replace("categorías", "categories")
          .replace("capturas reales Light &amp; Dark (@2x)", "real Light &amp; Dark (@2x) screenshots")
          .replace("parámetros explicados", "explained parameters")
          .replace("tutoriales dedicados", "dedicated tutorials")
          .replace("módulos progresivos", "progressive modules")
          .replace("parámetros y métodos explicados", "explained parameters &amp; methods");
      } else {
        el.innerHTML = el.dataset.origHtml;
      }
    });

    // Exact text elements across navbar, tables, sidebar titles, banners, badges, preview headers, copy buttons
    const selectors = [
      ".sidebar-group-label",
      ".api-category-banner h2",
      ".docs-main > h1",
      ".param-table th",
      ".api-table th",
      ".api-badge",
      ".preview-dot-tag",
      ".preview-header > span:last-child",
      ".code-copy-btn",
      ".copy-btn:not([data-i18n])",
      ".api-guide-label",
      ".api-guide-panel h4",
      ".api-tip-box strong",
    ].join(", ");

    document.querySelectorAll(selectors).forEach((el) => {
      if (!el.dataset.origText) el.dataset.origText = el.textContent.trim();
      const orig = el.dataset.origText;
      if (isEn && TEXT_MAP_EN[orig]) {
        el.textContent = TEXT_MAP_EN[orig];
      } else if (!isEn) {
        el.textContent = orig;
      }
    });

    // Category filter chips ("Todas (115)", "Fundamentos (3)", "Todos los módulos (37)", etc.)
    document.querySelectorAll(".chip[data-cat-filter]").forEach((chip) => {
      if (!chip.dataset.origText) chip.dataset.origText = chip.textContent.trim();
      const orig = chip.dataset.origText;
      if (isEn) {
        let translated = orig
          .replace(/^Todas \(/, "All (")
          .replace(/^Todos los módulos \(/, "All modules (");
        for (const [es, en] of Object.entries(TEXT_MAP_EN)) {
          if (translated.startsWith(es + " (")) {
            translated = translated.replace(es + " (", en + " (");
            break;
          }
        }
        chip.textContent = translated;
      } else {
        chip.textContent = orig;
      }
    });

    // Category counts ("3 controles", "4 tutoriales")
    document.querySelectorAll(".api-category-count").forEach((el) => {
      if (!el.dataset.origText) el.dataset.origText = el.textContent.trim();
      if (isEn) {
        el.textContent = el.dataset.origText
          .replace("controles", "controls")
          .replace("control", "control")
          .replace("tutoriales", "tutorials")
          .replace("tutorial", "tutorial");
      } else {
        el.textContent = el.dataset.origText;
      }
    });

    // Footer fallback for pages without data-i18n-html on footer
    document.querySelectorAll("footer.footer:not([data-i18n-html])").forEach((el) => {
      if (!el.dataset.origHtml) el.dataset.origHtml = el.innerHTML;
      if (isEn) {
        el.innerHTML = el.dataset.origHtml
          .replace("Librería GUI nativa Material Design 3 para Python", "Native Material Design 3 GUI library for Python")
          .replace("Documentación API completa", "Complete API Documentation")
          .replace("Guía Completa de Tutoriales", "Complete Tutorials Guide")
          .replace(">Inicio<", ">Home<")
          .replace(">Tutoriales<", ">Tutorials<")
          .replace(">Documentación API<", ">API Docs<")
          .replace(">Contacto y consultas<", ">Contact &amp; inquiries<");
      } else {
        el.innerHTML = el.dataset.origHtml;
      }
    });
  }

  const contentBundleCache = {};

  async function applyFullContentTranslation(lang) {
    const sections = document.querySelectorAll(".api-section[id], .sdk-fn-card[id]");
    if (!sections.length) return;
    const layoutEl = document.querySelector(".docs-layout");
    const customBundle = layoutEl ? layoutEl.getAttribute("data-en-bundle") : null;
    const isTut = Boolean(document.querySelector(".tut-steps"));
    const bundleFile = customBundle ? `${customBundle}?v=14` : (isTut ? "i18n-tutorials-en.json?v=14" : "i18n-docs-en.json?v=14");

    if (lang !== "en") {
      sections.forEach((sec) => {
        const id = sec.id;
        const h2 = sec.querySelector(".api-section-header h2, .sdk-fn-header h3");
        if (h2 && h2.dataset.origFullText) h2.textContent = h2.dataset.origFullText;
        const sLink = document.querySelector(`.sidebar-link[href="#${CSS.escape(id)}"]`);
        if (sLink && sLink.dataset.origFullText) sLink.textContent = sLink.dataset.origFullText;
        const badge = sec.querySelector(".api-badge");
        if (badge && badge.dataset.origFullText) badge.textContent = badge.dataset.origFullText;
        const p = sec.querySelector(":scope > p");
        if (p && p.dataset.origFullHtml) p.innerHTML = p.dataset.origFullHtml;
        const gText = sec.querySelector(":scope > .api-guide-box .api-guide-text");
        if (gText && gText.dataset.origFullHtml) gText.innerHTML = gText.dataset.origFullHtml;
        sec.querySelectorAll(":scope > .api-guide-box .api-use-cases li").forEach((li) => {
          if (li.dataset.origFullHtml) li.innerHTML = li.dataset.origFullHtml;
        });
        sec.querySelectorAll(":scope > .api-guide-box .api-sector-chip").forEach((ch) => {
          if (ch.dataset.origFullText) ch.textContent = ch.dataset.origFullText;
        });
        const tip = sec.querySelector(":scope > .api-guide-box .api-tip-text");
        if (tip && tip.dataset.origFullHtml) tip.innerHTML = tip.dataset.origFullHtml;
        sec.querySelectorAll(".tut-steps li").forEach((li) => {
          if (li.dataset.origFullHtml) li.innerHTML = li.dataset.origFullHtml;
        });
        sec.querySelectorAll(".param-table tbody tr").forEach((tr) => {
          const tdDef = tr.children[2];
          const tdDesc = tr.children[3];
          if (tdDef && tdDef.dataset.origFullText) tdDef.textContent = tdDef.dataset.origFullText;
          if (tdDesc && tdDesc.dataset.origFullText) tdDesc.textContent = tdDesc.dataset.origFullText;
        });
        const note = sec.querySelector(".api-note");
        if (note && note.dataset.origFullHtml) note.innerHTML = note.dataset.origFullHtml;
      });
      return;
    }

    let bundle = contentBundleCache[bundleFile];
    if (!bundle) {
      try {
        const res = await fetch(bundleFile);
        if (!res.ok) return;
        bundle = await res.json();
        contentBundleCache[bundleFile] = bundle;
      } catch {
        return;
      }
    }

    // Abort if user switched back to Spanish while fetching
    if (window.__qguiLang !== "en") return;

    sections.forEach((sec) => {
      const entry = bundle[sec.id];
      if (!entry) return;

      const h2 = sec.querySelector(".api-section-header h2, .sdk-fn-header h3");
      if (h2 && entry.title) {
        if (!h2.dataset.origFullText) h2.dataset.origFullText = h2.textContent;
        h2.textContent = entry.title;
      }
      const sLink = document.querySelector(`.sidebar-link[href="#${CSS.escape(sec.id)}"]`);
      if (sLink && entry.title) {
        if (!sLink.dataset.origFullText) sLink.dataset.origFullText = sLink.textContent;
        sLink.textContent = entry.title;
      }
      const badge = sec.querySelector(".api-badge");
      const badgeVal = entry.badge || entry.level;
      if (badge && badgeVal) {
        if (!badge.dataset.origFullText) badge.dataset.origFullText = badge.textContent;
        badge.textContent = badgeVal;
      }
      const p = sec.querySelector(":scope > p");
      const descVal = entry.description || entry.intro;
      if (p && descVal) {
        if (!p.dataset.origFullHtml) p.dataset.origFullHtml = p.innerHTML;
        p.innerHTML = descVal;
      }
      const gText = sec.querySelector(":scope > .api-guide-box .api-guide-text");
      if (gText && entry.guide) {
        if (!gText.dataset.origFullHtml) gText.dataset.origFullHtml = gText.innerHTML;
        gText.innerHTML = entry.guide;
      }
      if (Array.isArray(entry.use_cases)) {
        const lis = sec.querySelectorAll(":scope > .api-guide-box .api-use-cases li");
        entry.use_cases.forEach((uc, i) => {
          if (lis[i]) {
            if (!lis[i].dataset.origFullHtml) lis[i].dataset.origFullHtml = lis[i].innerHTML;
            lis[i].innerHTML = uc;
          }
        });
      }
      if (Array.isArray(entry.sectors)) {
        const chs = sec.querySelectorAll(":scope > .api-guide-box .api-sector-chip");
        entry.sectors.forEach((sc, i) => {
          if (chs[i]) {
            if (!chs[i].dataset.origFullText) chs[i].dataset.origFullText = chs[i].textContent;
            chs[i].textContent = sc;
          }
        });
      }
      const tip = sec.querySelector(":scope > .api-guide-box .api-tip-text");
      if (tip && entry.when) {
        if (!tip.dataset.origFullHtml) tip.dataset.origFullHtml = tip.innerHTML;
        tip.innerHTML = entry.when;
      }
      if (Array.isArray(entry.steps)) {
        const lis = sec.querySelectorAll(".tut-steps li");
        entry.steps.forEach((st, i) => {
          if (lis[i]) {
            if (!lis[i].dataset.origFullHtml) lis[i].dataset.origFullHtml = lis[i].innerHTML;
            lis[i].innerHTML = st;
          }
        });
      }
      if (Array.isArray(entry.params)) {
        const trs = sec.querySelectorAll(".param-table tbody tr");
        entry.params.forEach((pair, i) => {
          const tr = trs[i];
          if (!tr || !Array.isArray(pair)) return;
          const tdDef = tr.children[2];
          const tdDesc = tr.children[3];
          if (tdDef && pair[0] != null) {
            if (!tdDef.dataset.origFullText) tdDef.dataset.origFullText = tdDef.textContent;
            tdDef.textContent = pair[0];
          }
          if (tdDesc && pair[1] != null) {
            if (!tdDesc.dataset.origFullText) tdDesc.dataset.origFullText = tdDesc.textContent;
            tdDesc.textContent = pair[1];
          }
        });
      }
      const note = sec.querySelector(".api-note");
      if (note && entry.note) {
        if (!note.dataset.origFullHtml) note.dataset.origFullHtml = note.innerHTML;
        note.innerHTML = `<strong>Note:</strong> ${entry.note}`;
      }
    });
  }

  function applyLanguage(lang) {
    const normalized = lang === "en" ? "en" : "es";
    document.documentElement.lang = normalized;
    localStorage.setItem("qgui_lang", normalized);
    window.__qguiLang = normalized;

    const btn = document.getElementById("langToggle");
    if (btn) {
      btn.textContent = normalized === "en" ? "ES" : "EN";
      btn.title = normalized === "en" ? "Cambiar a Español" : "Switch to English";
      btn.setAttribute("aria-label", btn.title);
    }

    const modeBtn = document.getElementById("modeToggle");
    if (modeBtn) {
      const isDark = document.documentElement.getAttribute("data-mode") === "dark";
      modeBtn.title =
        normalized === "en"
          ? isDark ? "Switch to light mode" : "Switch to dark mode"
          : isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro";
    }

    // data-i18n (plain text)
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!el.dataset.origText) el.dataset.origText = el.textContent;
      if (normalized === "en" && EN_KEYS[key]) {
        el.textContent = EN_KEYS[key];
      } else {
        el.textContent = el.dataset.origText;
      }
    });

    // data-i18n-html (rich HTML)
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (!el.dataset.origHtml) el.dataset.origHtml = el.innerHTML;
      if (normalized === "en" && EN_KEYS[key]) {
        el.innerHTML = EN_KEYS[key];
      } else {
        el.innerHTML = el.dataset.origHtml;
      }
    });

    // data-i18n-value (input buttons like PayPal submit)
    document.querySelectorAll("[data-i18n-value]").forEach((el) => {
      const key = el.getAttribute("data-i18n-value");
      if (!el.dataset.origVal) el.dataset.origVal = el.value;
      if (normalized === "en" && EN_KEYS[key]) {
        el.value = EN_KEYS[key];
      } else {
        el.value = el.dataset.origVal;
      }
    });

    // Page title via data-title-key on <html>
    const titleKey = document.documentElement.getAttribute("data-title-key");
    if (titleKey) {
      if (!document.documentElement.dataset.origTitle) {
        document.documentElement.dataset.origTitle = document.title;
      }
      document.title =
        normalized === "en" && EN_KEYS[titleKey]
          ? EN_KEYS[titleKey]
          : document.documentElement.dataset.origTitle;
    }

    document.querySelectorAll("[data-en]").forEach(el => {
      el.dataset.es ??= el.textContent;
      el.textContent = el.dataset[normalized];
    });
    const labels = {"Menú":"Menu","Buscar (Ctrl+K)":"Search (Ctrl+K)","Inicio":"Home","Componentes":"Components","Versiones":"Versions","Azul":"Blue","Violeta":"Violet","Naranja":"Orange","Rosa":"Pink","Turquesa":"Turquoise"};
    document.querySelectorAll(".topbar [aria-label], .studio [aria-label]").forEach(el => {
      const es = el.dataset.originalLabel || el.getAttribute("aria-label");
      if (!labels[es]) return;
      el.dataset.originalLabel = es;
      el.setAttribute("aria-label", normalized === "en" ? labels[es] : es);
    });
    if (modeBtn) modeBtn.setAttribute("aria-label", modeBtn.title);
    translateDocsChrome(normalized);
    applyFullContentTranslation(normalized);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    const initial = urlLang === "en" || urlLang === "es"
      ? urlLang
      : localStorage.getItem("qgui_lang") || "es";

    applyLanguage(initial);

    const btn = document.getElementById("langToggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const next = document.documentElement.lang === "en" ? "es" : "en";
        applyLanguage(next);
      });
    }
  });
})();
