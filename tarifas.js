/* =====================================================================
   TARIFAS · Lavanderías Cap Negret
   ---------------------------------------------------------------------
   EDI: aquí se cambian los precios. Pon el número en "precio"
   (ej.: precio: 3.5). Mientras esté en null, la web muestra
   [verificar dato] y no lo suma al total.
   "desde: true" muestra "desde" delante del precio.
   ===================================================================== */
const TARIFAS = {
  categorias: [
    { id: "lavado", nombre: "Lavado y planchado", ico: "🫧" },
    { id: "tinte", nombre: "Tintorería", ico: "✨" },
    { id: "hogar", nombre: "Hogar", ico: "🛏️" },
    { id: "arreglos", nombre: "Arreglos", ico: "🧵" },
    { id: "auto", nombre: "Autoservicio", ico: "🌀" },
  ],
  particulares: [
    { cat: "lavado", nombre: "Colada lavada, secada y doblada", unidad: "kg", precio: null },
    { cat: "lavado", nombre: "Planchado de camisa", unidad: "ud", precio: null },
    { cat: "lavado", nombre: "Camisa lavada y planchada", unidad: "ud", precio: null },
    { cat: "lavado", nombre: "Juego de sábanas planchado", unidad: "juego", precio: null },
    { cat: "tinte", nombre: "Traje (chaqueta y pantalón)", unidad: "ud", precio: null, desde: true },
    { cat: "tinte", nombre: "Abrigo o plumífero", unidad: "ud", precio: null, desde: true },
    { cat: "tinte", nombre: "Vestido de fiesta", unidad: "ud", precio: null, desde: true },
    { cat: "tinte", nombre: "Desmanchado", unidad: "prenda", precio: null, desde: true },
    { cat: "hogar", nombre: "Edredón nórdico", unidad: "ud", precio: null, desde: true },
    { cat: "hogar", nombre: "Manta", unidad: "ud", precio: null, desde: true },
    { cat: "hogar", nombre: "Cortinas", unidad: "m²", precio: null, desde: true },
    { cat: "hogar", nombre: "Alfombra", unidad: "m²", precio: null, desde: true },
    { cat: "arreglos", nombre: "Bajo de pantalón", unidad: "ud", precio: null, desde: true },
    { cat: "arreglos", nombre: "Cambio de cremallera", unidad: "ud", precio: null, desde: true },
    { cat: "auto", nombre: "Lavadora autoservicio", unidad: "ciclo", precio: null },
    { cat: "auto", nombre: "Secadora autoservicio", unidad: "ciclo", precio: null },
  ],
  domicilio: null, // precio de la recogida a domicilio (null = a consultar)

  sectores: [
    { id: "hotel", nombre: "Hotel", ico: "🏨", medida: "Habitaciones", min: 5, max: 400, val: 40 },
    { id: "rest", nombre: "Restaurante", ico: "🍽️", medida: "Cubiertos al día", min: 10, max: 600, val: 80 },
    { id: "apto", nombre: "Apartamentos", ico: "🏠", medida: "Apartamentos", min: 1, max: 200, val: 10 },
    { id: "camp", nombre: "Camping", ico: "🏕️", medida: "Parcelas y bungalows", min: 10, max: 600, val: 100 },
    { id: "spa", nombre: "Spa", ico: "🧖", medida: "Clientes al día", min: 5, max: 400, val: 50 },
    { id: "pelu", nombre: "Peluquería", ico: "💇", medida: "Puestos de trabajo", min: 1, max: 30, val: 4 },
  ],
  frecuencias: ["Diaria", "3 veces por semana", "Semanal", "Según temporada"],
  extras: [
    { nombre: "Renting textil", txt: "Ropa de cama, baño y mantelería en alquiler" },
    { nombre: "Productos de limpieza", txt: "Autorizados por Sanidad y amenities" },
    { nombre: "Celulosa ECO", txt: "Papel higiénico, secamanos y toallas" },
    { nombre: "Manteles y servilletas", txt: "De tela o de un solo uso" },
    { nombre: "Uniformes", txt: "Lavado y desinfección del uniforme del equipo" },
  ],
};

(function () {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const eur = n => n.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const VER = '<span class="vd">[verificar dato]</span>';
  const T = TARIFAS;

  let mode = "p", cat = "all";
  const qty = new Map();               // índice → cantidad
  const biz = { sector: 0, size: T.sectores[0].val, freq: 0, extras: new Set() };

  /* ---------- Particulares ---------- */
  const cats = $("#prCats"), list = $("#prList");
  cats.innerHTML = [`<button type="button" class="is-on" data-c="all" aria-pressed="true">Todo</button>`]
    .concat(T.categorias.map(c => `<button type="button" data-c="${c.id}" aria-pressed="false"><span>${c.ico}</span>${esc(c.nombre)}</button>`)).join("");

  const priceHTML = it => it.precio == null ? VER
    : `${it.desde ? "<small>desde</small> " : ""}${eur(it.precio)}<small>/${esc(it.unidad)}</small>`;

  list.innerHTML = T.particulares.map((it, i) => {
    const c = T.categorias.find(x => x.id === it.cat);
    return `<li class="pr-item" data-i="${i}" data-c="${it.cat}">
      <span class="pr-item__ico" aria-hidden="true">${c ? c.ico : "•"}</span>
      <div class="pr-item__txt"><b>${esc(it.nombre)}</b><span>${c ? esc(c.nombre) : ""} · por ${esc(it.unidad)}</span></div>
      <span class="pr-item__price">${priceHTML(it)}</span>
      <div class="stepper" role="group" aria-label="Cantidad de ${esc(it.nombre)}">
        <button type="button" data-d="-1" aria-label="Quitar uno">−</button>
        <output>0</output>
        <button type="button" data-d="1" aria-label="Añadir uno">+</button>
      </div>
    </li>`;
  }).join("");

  cats.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    cat = b.dataset.c;
    $$("button", cats).forEach(x => { const on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-pressed", on); });
    let k = 0;
    $$(".pr-item", list).forEach(li => {
      const show = cat === "all" || li.dataset.c === cat;
      li.hidden = !show;
      if (show && !reduce) { li.style.animation = "none"; li.offsetHeight; li.style.animation = ""; li.style.animationDelay = (k++ * 40) + "ms"; }
    });
  });

  list.addEventListener("click", e => {
    const b = e.target.closest(".stepper button"); if (!b) return;
    const li = b.closest(".pr-item"), i = +li.dataset.i;
    const n = Math.max(0, Math.min(99, (qty.get(i) || 0) + +b.dataset.d));
    n ? qty.set(i, n) : qty.delete(i);
    $("output", li).textContent = n;
    li.classList.toggle("is-picked", n > 0);
    if (+b.dataset.d > 0 && !reduce) flyTo(b);
    render();
  });

  // Burbuja que "vuela" al ticket
  function flyTo(from) {
    const tk = $(".ticket"); if (!tk || innerWidth <= 900) return bump();
    const a = from.getBoundingClientRect(), z = tk.getBoundingClientRect();
    const dot = document.createElement("i"); dot.className = "pr-fly";
    dot.style.left = a.left + a.width / 2 + "px"; dot.style.top = a.top + a.height / 2 + "px";
    document.body.appendChild(dot);
    const dx = z.left + z.width / 2 - (a.left + a.width / 2), dy = z.top + 90 - (a.top + a.height / 2);
    dot.animate([{ transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
      { transform: `translate(calc(-50% + ${dx * .5}px), calc(-50% + ${dy * .5 - 80}px)) scale(1.2)`, opacity: 1, offset: .5 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.3)`, opacity: .2 }],
      { duration: 650, easing: "cubic-bezier(.22,1,.36,1)" }).onfinish = () => { dot.remove(); bump(); };
  }
  function bump() { const t = $(".ticket"); t.classList.remove("bump"); t.offsetWidth; t.classList.add("bump"); }

  /* ---------- Empresas ---------- */
  const secWrap = $("#prSectors"), size = $("#prSize"), sizeOut = $("#prSizeOut"), sizeLbl = $("#prSizeLabel");
  secWrap.innerHTML = T.sectores.map((s, i) =>
    `<button type="button" role="radio" aria-checked="${i === 0}" class="${i === 0 ? "is-on" : ""}" data-i="${i}"><span>${s.ico}</span>${esc(s.nombre)}</button>`).join("");
  $("#prFreq").innerHTML = T.frecuencias.map((f, i) =>
    `<button type="button" role="radio" aria-checked="${i === 0}" class="${i === 0 ? "is-on" : ""}" data-i="${i}">${esc(f)}</button>`).join("");
  $("#prExtras").innerHTML = T.extras.map((x, i) =>
    `<label class="pr-extra"><input type="checkbox" data-i="${i}"><span><b>${esc(x.nombre)}</b><small>${esc(x.txt)}</small></span><i aria-hidden="true"></i></label>`).join("");

  function radio(wrap, cb) {
    wrap.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      $$("button", wrap).forEach(x => { const on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-checked", on); });
      cb(+b.dataset.i);
    });
  }
  function setSector(i) {
    const s = T.sectores[i]; biz.sector = i;
    sizeLbl.textContent = s.medida;
    size.min = s.min; size.max = s.max; size.step = s.max > 100 ? 5 : 1; size.value = s.val; biz.size = s.val;
    paintRange(); render();
  }
  function paintRange() {
    const p = (size.value - size.min) / (size.max - size.min) * 100;
    size.style.setProperty("--p", p + "%");
    sizeOut.textContent = size.value + (+size.value >= +size.max ? "+" : "");
  }
  radio(secWrap, setSector);
  radio($("#prFreq"), i => { biz.freq = i; render(); });
  size.addEventListener("input", () => { biz.size = +size.value; paintRange(); render(); });
  $("#prExtras").addEventListener("change", e => {
    const i = +e.target.dataset.i; e.target.checked ? biz.extras.add(i) : biz.extras.delete(i); render();
  });

  /* ---------- Cambio Particulares / Empresas ---------- */
  const sw = $(".pr-switch"), tabs = $$("button", sw);
  function setMode(m, focus) {
    mode = m;
    sw.dataset.mode = m;
    tabs.forEach(t => { const on = t.dataset.mode === m; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
    $$(".pr-panel").forEach(p => {
      const on = p.id === (m === "p" ? "prPanelP" : "prPanelE");
      p.hidden = !on; p.classList.toggle("is-on", on);
    });
    $(".ticket").classList.toggle("ticket--biz", m === "e");
    render();
  }
  tabs.forEach(t => t.addEventListener("click", () => setMode(t.dataset.mode)));
  sw.addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault(); setMode(mode === "p" ? "e" : "p", true);
  });

  /* ---------- Ticket ---------- */
  const tkLines = $("#tkLines"), tkTotal = $("#tkTotal"), tkHint = $("#tkHint"), pickupIn = $("#tkPickupIn");
  pickupIn.addEventListener("change", render);
  $("#tkNo").textContent = "Nº " + String(Math.floor(1000 + Math.random() * 9000));
  let shownTotal = 0;

  function animateTotal(to) {
    if (reduce) { tkTotal.textContent = eur(to); shownTotal = to; return; }
    const from = shownTotal, s = performance.now();
    const step = n => { const p = Math.min(1, (n - s) / 500), e = 1 - Math.pow(1 - p, 3);
      tkTotal.textContent = eur(from + (to - from) * e); if (p < 1) requestAnimationFrame(step); else shownTotal = to; };
    requestAnimationFrame(step);
  }

  function render() {
    if (mode === "p") {
      $("#tkKind").textContent = "Ticket de tintorería";
      $("#tkPickup").hidden = false;
      $("#tkTotalLabel").textContent = "Total estimado";
      $("#tkSendTxt").textContent = "Enviar mi encargo →";
      let total = 0, pending = 0;
      const rows = [...qty].map(([i, n]) => {
        const it = T.particulares[i];
        if (it.precio == null) pending++; else total += it.precio * n;
        return `<li><span><b>${n}×</b> ${esc(it.nombre)}</span><em>${it.precio == null ? "a confirmar" : eur(it.precio * n)}</em></li>`;
      });
      if (pickupIn.checked) {
        if (T.domicilio == null) pending++; else total += T.domicilio;
        rows.push(`<li><span>🚐 Recogida a domicilio</span><em>${T.domicilio == null ? "a consultar" : eur(T.domicilio)}</em></li>`);
      }
      tkLines.innerHTML = rows.join("") || `<li class="empty"><span>Tu ticket está vacío</span></li>`;
      tkTotal.classList.toggle("is-text", !total && pending > 0);
      if (!total && pending) { tkTotal.textContent = "A confirmar"; shownTotal = 0; } else animateTotal(total);
      tkHint.innerHTML = !qty.size ? "Añade prendas con el botón +"
        : pending ? `${pending} partida${pending > 1 ? "s" : ""} a confirmar en tienda. El precio final te lo damos antes de lavar.`
        : "Precio orientativo. El final te lo confirmamos al recibir las prendas.";
      const n = [...qty.values()].reduce((a, b) => a + b, 0);
      $("#prMiniTxt").textContent = `🧾 ${n} prenda${n !== 1 ? "s" : ""} en tu ticket`;
      mini.classList.toggle("has", n > 0);
    } else {
      const s = T.sectores[biz.sector];
      $("#tkKind").textContent = "Propuesta para empresa";
      $("#tkPickup").hidden = true;
      $("#tkTotalLabel").textContent = "Tu tarifa";
      $("#tkSendTxt").textContent = "Pedir mi tarifa a medida →";
      const rows = [
        `<li><span>${s.ico} ${esc(s.nombre)}</span><em>${biz.size}${+biz.size >= s.max ? "+" : ""} ${esc(s.medida.toLowerCase())}</em></li>`,
        `<li><span>🔁 Frecuencia</span><em>${esc(T.frecuencias[biz.freq])}</em></li>`,
        `<li><span>🚐 Reparto con flota propia</span><em>Incluido</em></li>`,
        ...[...biz.extras].sort().map(i => `<li><span>＋ ${esc(T.extras[i].nombre)}</span><em>✓</em></li>`),
      ];
      tkLines.innerHTML = rows.join("");
      tkTotal.classList.add("is-text");
      tkTotal.textContent = "A medida";
      shownTotal = 0;
      tkHint.textContent = "Diseñamos tarifas personalizadas según tu volumen. Te llamamos con el presupuesto, sin compromiso.";
    }
  }

  /* ---------- Mini barra en móvil (lleva al ticket) ---------- */
  const mini = $("#prMini");
  new IntersectionObserver(es => es.forEach(e => {
    if (e.target.id === "tarifas") mini.classList.toggle("in-sec", e.isIntersecting);
    else mini.classList.toggle("tk-vis", e.isIntersecting);
  }), { threshold: 0 }).observe($("#tarifas"));
  new IntersectionObserver(es => es.forEach(e => mini.classList.toggle("tk-vis", e.isIntersecting)), { threshold: .35 }).observe($(".ticket"));
  mini.addEventListener("click", () => $(".ticket").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }));

  /* ---------- Enviar → rellena el formulario de contacto ---------- */
  $("#tkSend").addEventListener("click", () => {
    const form = $("#pickupForm"); if (!form) return;
    const set = (name, val) => { const el = form.elements[name]; if (!el) return;
      if (el.tagName === "SELECT") { const o = [...el.options].find(o => o.value === val || o.text === val); if (o) el.value = o.value; }
      else el.value = val; };
    let msg;
    if (mode === "p") {
      if (!qty.size && !pickupIn.checked) { bump(); tkHint.textContent = "Añade al menos una prenda con el botón +"; return; }
      form.querySelector('input[name="tipo"][value="Particular"]').checked = true;
      set("servicio", pickupIn.checked ? "Recogida a domicilio" : ([...qty.keys()].some(i => T.particulares[i].cat === "arreglos") && qty.size === 1 ? "Arreglos de costura" : "Tintorería"));
      msg = "Mi encargo: " + [...qty].map(([i, n]) => `${n}× ${T.particulares[i].nombre}`).join(", ") + (pickupIn.checked ? ". Quiero recogida a domicilio." : ".");
    } else {
      const s = T.sectores[biz.sector];
      form.querySelector('input[name="tipo"][value="Empresa"]').checked = true;
      set("servicio", biz.extras.has(0) ? "Renting textil" : "Lavandería industrial");
      msg = `${s.nombre} · ${biz.size} ${s.medida.toLowerCase()} · Frecuencia: ${T.frecuencias[biz.freq]}` +
        (biz.extras.size ? ` · Extras: ${[...biz.extras].sort().map(i => T.extras[i].nombre).join(", ")}` : "");
    }
    set("msg", msg);
    form.classList.remove("pr-filled"); form.offsetWidth; form.classList.add("pr-filled");
    $("#toContact").click();
    setTimeout(() => { const n = form.elements.nombre; n && n.focus({ preventScroll: true }); }, 1500);
  });

  setSector(0);
  setMode("p");
  cats.querySelector('[data-c="lavado"]').click();   // arranca en la primera categoría
})();
