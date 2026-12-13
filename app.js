{
/* ================= DATOS ================= */
const EMAIL = "administracion@lavanderiacapnegret.com";
const BLOG = "https://www.lavanderiacapnegret.com";
const POSTS = [
  ["Tintorería y cuidado textil", "Abrigos, chaquetas y prendas de invierno: cómo prepararlas para el frío sin estropearlas", "/prendas-de-invierno/"],
  ["Servicios", "Mucho más que lavar: todo lo que una lavandería profesional aporta a tu negocio", "/todo-lo-que-una-lavanderia-profesional-aporta-a-tu-negocio/"],
  ["Tintorería", "El cuidado de los tejidos delicados también es importante", "/el-cuidado-de-los-tejidos-delicados/"],
  ["Zonas", "¿Conoces nuestras lavanderías y tintorerías en El Albir y Altea?", "/conoces-nuestras-lavanderias-y-tintorerias-en-el-albir-y-altea/"],
  ["Sector hotelero", "¿Cuántos juegos de sábanas y toallas necesita un alojamiento turístico?", "/juegos-de-sabanas-y-toallas/"],
  ["Cuidado textil", "Adiós al verano, no a tu ropa favorita: cómo cuidar tus prendas después de las vacaciones", "/como-cuidar-tus-prendas-despues-de-las-vacaciones/"],
  ["Servicios", "¿Por qué apostar por una lavandería industrial para tu negocio?", "/lavanderia-industrial-para-tu-negocio/"],
  ["Hogar", "¿Cada cuánto tiempo lavar edredones, mantas y almohadas?", "/cada-cuanto-tiempo-lavar-edredones/"],
  ["Eventos", "Caminata solidaria en Altea", "/caminata-solidaria-en-altea/"],
  ["Historia", "4 generaciones familiares en Cap Negret desde 1983: tradición que perdura", "/4-generaciones-familiares-en-cap-negret/"],
];
const REVIEWS = [
  ["Súper amables y muy profesionales. Si la ropa es de manchas difíciles te la repiten sin problemas.", "ELL"],
  ["Son súper efectivos y profesionales. Tanto a nivel particular como para servicios de lavandería a empresas.", "José María Carvajal"],
  ["La atención es inmejorable (Silvia) y me han dejado el vestido como nuevo. Recomiendo 100% esta lavandería.", "Rakel Orts"],
  ["Me alegré mucho de encontrar una lavandería de calidad en la zona. Muy profesionales y altamente recomendables.", "Tatiana"],
  ["Great service - they really took care of our delicate clothing.", "Marion"],
  ["No he conocido calidad y servicio como en esta empresa.", "Juan Francisco Meseguer"],
];
const PLACES = [
  { name: "La Nucía", tag: "Central · Lavandería industrial", addr: "Pol. Ind. l'Alberca, 30<br>03530 La Nucía, Alicante", hours: "L – V: 8:30 – 17:30", tel: "966 89 65 45", img: "img/nave-flota-la-nucia.jpg", q: "Lavanderias Cap Negret, Pol. Ind. l'Alberca 30, La Nucía" },
  { name: "Altea", tag: "Lavandería y tintorería", addr: "Partida Cap Negret, 8<br>03590 Altea, Alicante", hours: "L – V: 9:00 – 16:00<br>Sábados: 9:00 – 14:00", tel: "965 84 28 75", img: "img/tienda-altea.jpg", q: "Lavandería Cap Negret, Partida Cap Negret 8, Altea" },
  { name: "El Albir", tag: "Lavandería y tintorería", addr: "Av. de l'Albir, 6<br>03581 L'Albir, Alicante", hours: "L – V: 9:00 – 16:00<br>Sábados: 9:00 – 14:00", tel: "966 86 59 64", img: "img/tienda-albir.jpg", q: "Lavandería Cap Negret, Avinguda de l'Albir 6, L'Albir" },
];

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const isDesk = () => innerWidth > 900;
const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

/* ================= RENDER ================= */
$("#y").textContent = new Date().getFullYear();
$("#posts").innerHTML = POSTS.map(([c, t, u]) =>
  `<a class="post" href="${BLOG + u}" target="_blank" rel="noopener" draggable="false"><span>${esc(c)}</span><h3>${esc(t)}</h3><b>Leer artículo ↗</b></a>`).join("");
const revHTML = REVIEWS.map(([t, a]) => `<blockquote class="rev"><span class="rev__stars">★★★★★</span><p>«${esc(t)}»</p><cite>${esc(a)} · Google</cite></blockquote>`).join("");
$("#revTrack").innerHTML = revHTML + revHTML;

const panel = $("#placePanel");
function renderPlace(i) {
  const p = PLACES[i];
  const map = "https://www.google.com/maps?q=" + encodeURIComponent(p.q) + "&output=embed";
  const dir = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(p.q);
  panel.innerHTML = `
    <div class="pp__photo"><img src="${p.img}" alt="Centro de Cap Negret en ${esc(p.name)}"></div>
    <div class="pp__info"><span class="kicker">${esc(p.tag)}</span><h3>${esc(p.name)}</h3><p>${p.addr}</p><p><b>Horario</b><br>${p.hours}</p>
      <div class="btns"><a class="btn btn--sm magnetic" href="tel:+34${p.tel.replace(/\s/g, "")}"><span>${esc(p.tel)}</span></a><a class="btn btn--sm btn--line" href="${dir}" target="_blank" rel="noopener"><span>Cómo llegar ↗</span></a></div></div>
    <div class="pp__map"><iframe title="Mapa de ${esc(p.name)}" src="${map}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe><a href="${dir}" target="_blank" rel="noopener">Abrir en Google Maps ↗</a></div>`;
  panel.style.animation = "none"; panel.offsetHeight; panel.style.animation = "";
  bindCursor(panel); bindMagnetic(panel);
}
$$(".places__tabs button").forEach(b => b.addEventListener("click", () => {
  $$(".places__tabs button").forEach(x => x.setAttribute("aria-selected", x === b));
  renderPlace(+b.dataset.p);
}));

/* ================= TÍTULOS PALABRA A PALABRA ================= */
$$(".split").forEach(el => {
  el.innerHTML = el.textContent.trim().split(/\s+/).map((w, i) => `<span class="w"><span style="transition-delay:${i * 45}ms">${esc(w)}</span></span>`).join(" ");
});

/* ================= LOADER ================= */
const ldNum = $("#ldNum"), ldBar = $("#ldBar");
const critical = [$("#heroImg"), ...$$(".loader__logo")];
let shown = 0, target = 0, done = false;
const t0 = performance.now();
function tick() {
  const elapsed = performance.now() - t0;
  const loaded = critical.filter(i => i.complete).length / critical.length;
  target = Math.max(target, Math.min(100, loaded * 70 + Math.min(30, elapsed / 30)));
  if (elapsed > 3500) target = 100;
  shown += (target - shown) * 0.12;
  if (target === 100 && shown > 99.4) shown = 100;
  ldNum.textContent = Math.round(shown); ldBar.style.width = shown + "%";
  if (shown >= 100 && !done) { done = true; setTimeout(start, 180); return; }
  requestAnimationFrame(tick);
}
reduce ? start() : requestAnimationFrame(tick);
function start() {
  document.body.classList.remove("is-loading");
  requestAnimationFrame(() => document.body.classList.add("is-ready"));
  initScroll();
}

/* ================= SCROLL ================= */
let lenis = null;
function initScroll() {
  if (!reduce && typeof window.Lenis === "function" && fine) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    if (hasGsap) { lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  if (hasGsap && !reduce) initGsap();
  renderPlace(0);
}

// Anclas con scroll suave
$$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
  const id = a.getAttribute("href");
  const el = id === "#top" ? document.body : $(id);
  if (!el) return;
  e.preventDefault(); closeMenu();
  if (lenis) lenis.scrollTo(el, { offset: id === "#top" ? 0 : -70, duration: 1.4 });
  else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
}));

// Nav sólida / oculta + barra de progreso
const nav = $("#nav"), bar = $(".progress i");
let lastY = 0;
function onScroll() {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  nav.classList.toggle("is-solid", y > innerHeight * 0.75);
  nav.classList.toggle("is-hidden", y > lastY && y > innerHeight && !document.body.classList.contains("menu-open"));
  lastY = y;
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();

/* ================= MENÚ ================= */
const burger = $("#burger"), menu = $("#menu");
function closeMenu() { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); document.body.classList.remove("menu-open"); lenis && lenis.start(); }
burger.addEventListener("click", () => {
  const open = !menu.classList.contains("open");
  menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open);
  document.body.classList.toggle("menu-open", open);
  if (lenis) open ? lenis.stop() : lenis.start();
});
addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });

/* ================= APARICIONES ================= */
$$(".chip-card, .tile, .stat, .tl li, .rev, .post, .commit__card, .commit__photo, .sec-head .lead, .story__text p, .story__quote").forEach(el => el.classList.add("fx"));
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  if (e.target.dataset.count) countUp(e.target);
  io.unobserve(e.target);
}), { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
$$(".fx, .split, .story__photo, [data-count]").forEach(el => io.observe(el));

function countUp(el) {
  const end = +el.dataset.count, suf = el.dataset.suffix || "", plain = "plain" in el.dataset;
  if (reduce) { el.textContent = end + suf; return; }
  const from = plain ? Math.max(0, end - 60) : 0, dur = 1600, s = performance.now();
  const step = n => { const p = Math.min(1, (n - s) / dur), e = 1 - Math.pow(1 - p, 4);
    el.textContent = Math.round(from + (end - from) * e) + suf; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ================= SECTORES (imagen fija) ================= */
const secImgs = $$(".sectors__media img"), secNum = $("#secNum");
const secIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const i = +e.target.dataset.i;
  $$(".sector").forEach(s => s.classList.toggle("is-on", s === e.target));
  secImgs.forEach((im, k) => im.classList.toggle("is-on", k === i));
  secNum.textContent = String(i + 1).padStart(2, "0");
}), { rootMargin: "-45% 0px -45% 0px" });
$$(".sector").forEach(s => secIO.observe(s));

/* ================= PROCESO (sin GSAP o móvil) ================= */
const steps = $$(".process__steps li");
const stepIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); stepIO.unobserve(e.target); } }), { threshold: .6 });
if (!hasGsap || reduce || !isDesk()) steps.forEach(s => stepIO.observe(s));

/* ================= GSAP ================= */
function initGsap() {
  gsap.registerPlugin(ScrollTrigger);
  // Parallax del hero
  gsap.to("#heroImg", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero__in", { y: -80, opacity: .2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  const mm = gsap.matchMedia();
  mm.add("(min-width: 901px)", () => {
    // Flota: la imagen se abre a pantalla completa
    gsap.to(".fleet__frame", { width: "100%", borderRadius: 0, ease: "none", scrollTrigger: { trigger: ".fleet", start: "top 85%", end: "top 5%", scrub: true } });
    gsap.to(".fleet__frame img", { scale: 1, ease: "none", scrollTrigger: { trigger: ".fleet", start: "top bottom", end: "bottom top", scrub: true } });
    // Galería horizontal anclada
    const track = $("#galTrack");
    const dist = () => track.scrollWidth - innerWidth + innerWidth * 0.04;
    gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: ".gallery", start: "top top", end: () => "+=" + dist(), pin: ".gallery__pin", scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 } });
    // Proceso: la línea se rellena
    gsap.to("#railFill", { width: "100%", ease: "none", scrollTrigger: { trigger: ".process", start: "top 70%", end: "bottom 60%", scrub: true,
      onUpdate: self => steps.forEach((s, i) => s.classList.toggle("on", self.progress >= i / (steps.length - .5))) } });
  });
  // Año gigante que se desliza
  gsap.fromTo(".story__year", { xPercent: 10 }, { xPercent: -35, ease: "none", scrollTrigger: { trigger: ".story", start: "top bottom", end: "bottom top", scrub: true } });
  gsap.fromTo(".foot__giant", { xPercent: 8 }, { xPercent: -8, ease: "none", scrollTrigger: { trigger: ".foot", start: "top bottom", end: "bottom bottom", scrub: true } });
  addEventListener("load", () => ScrollTrigger.refresh());
}

/* ================= CURSOR + MAGNÉTICOS + TILT ================= */
const cur = $(".cursor");
let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
if (fine && !reduce) {
  addEventListener("mousemove", e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  const loop = () => { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); };
  loop();
}
function bindCursor(root = document) {
  if (!fine) return;
  $$("a, button, .gcard, .tile, input, select, textarea", root).forEach(el => {
    el.addEventListener("mouseenter", () => cur.classList.add("is-big"));
    el.addEventListener("mouseleave", () => cur.classList.remove("is-big"));
  });
}
function bindMagnetic(root = document) {
  if (!fine || reduce) return;
  $$(".magnetic", root).forEach(el => {
    el.addEventListener("mousemove", e => { const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; });
    el.addEventListener("mouseleave", () => el.style.transform = "");
  });
}
bindCursor(); bindMagnetic();
if (fine && !reduce) $$(".tilt").forEach(el => {
  el.addEventListener("mousemove", e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    el.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateZ(0)`; });
  el.addEventListener("mouseleave", () => el.style.transform = "");
});

/* ================= BLOG: flechas y arrastre ================= */
const bt = $("#posts");
const page = d => bt.scrollBy({ left: d * Math.min(bt.clientWidth * .8, 760), behavior: "smooth" });
$("#blogPrev").addEventListener("click", () => page(-1));
$("#blogNext").addEventListener("click", () => page(1));
let drag = null;
bt.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; drag = { x: e.clientX, s: bt.scrollLeft, moved: false }; });
addEventListener("pointermove", e => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 5) { drag.moved = true; bt.classList.add("is-drag"); } bt.scrollLeft = drag.s - dx; });
addEventListener("pointerup", () => { if (drag && drag.moved) bt.addEventListener("click", ev => ev.preventDefault(), { once: true, capture: true }); drag = null; bt.classList.remove("is-drag"); });

/* ================= FORMULARIO → EMAIL ================= */
const form = $("#pickupForm"), err = $(".form__err", form);
form.addEventListener("submit", e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  if (!d.nombre.trim() || d.tel.replace(/\D/g, "").length < 9) { err.hidden = false; return; }
  err.hidden = true;
  const body = `Hola, quiero pedir presupuesto.\n\nTipo de cliente: ${d.tipo}\nNombre: ${d.nombre.trim()}\nTeléfono: ${d.tel.trim()}\nServicio: ${d.servicio}\nMunicipio: ${d.municipio}\n${d.msg.trim() ? "Observaciones: " + d.msg.trim() : ""}`;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Presupuesto web - " + d.servicio)}&body=${encodeURIComponent(body)}`;
});
}
