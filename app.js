{
// ===== CONFIGURACIÓN =====
const EMAIL = "administracion@lavanderiacapnegret.com";
const BLOG = "https://www.lavanderiacapnegret.com";

// Entradas del blog oficial (lavanderiacapnegret.com/blog)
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
  ["Servicios", "4 generaciones familiares en Cap Negret desde 1983: tradición que perdura", "/4-generaciones-familiares-en-cap-negret/"],
];
const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
document.getElementById("posts").innerHTML = POSTS.map(([cat, t, u]) =>
  `<a class="post" href="${BLOG + u}" target="_blank" rel="noopener"><span>${esc(cat)}</span><h3>${esc(t)}</h3><b>Leer →</b></a>`).join("");

// Año del pie
document.getElementById("y").textContent = new Date().getFullYear();

// Menú móvil
const burger = document.querySelector(".burger");
const links = document.querySelector(".nav__links");
burger.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  links.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
}));

// Animación al hacer scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".card, .seg, .sectors article, .steps li, .timeline li, .place, .post, .photo, .reviews blockquote").forEach(el => {
  el.classList.add("reveal"); io.observe(el);
});

// Formulario -> email
const form = document.getElementById("pickupForm");
const err = form.querySelector(".form__err");
form.addEventListener("submit", e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  if (!d.nombre.trim() || d.tel.replace(/\D/g, "").length < 9) { err.hidden = false; return; }
  err.hidden = true;
  const body =
`Hola, quiero pedir presupuesto.

Tipo de cliente: ${d.tipo}
Nombre: ${d.nombre.trim()}
Teléfono: ${d.tel.trim()}
Servicio: ${d.servicio}
Municipio: ${d.municipio}
${d.msg.trim() ? "Observaciones: " + d.msg.trim() : ""}`;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Presupuesto web - " + d.servicio)}&body=${encodeURIComponent(body)}`;
});
}
