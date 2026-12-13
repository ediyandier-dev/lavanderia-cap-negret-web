# Lavanderías Cap Negret · Web

Web estática (HTML + CSS + JS), móvil primero. Sin dependencias.

- `index.html` – contenido
- `styles.css` – diseño
- `app.js` – menú, animaciones y formulario de recogida → WhatsApp

**Cambiar el WhatsApp:** edita `WHATSAPP` al inicio de `app.js`.
**Animaciones:** GSAP + ScrollTrigger y Lenis, incluidos en `vendor/` (sin depender de CDNs).

Publicación: GitHub Pages (Settings → Pages → Branch `main` / root).

## Cambiar precios de la sección Tarifas
Abre `tarifas.js` y pon el número en `precio` (ej.: `precio: 3.5`). Mientras esté en `null`, la web enseña `[verificar dato]` y no lo suma al total.
