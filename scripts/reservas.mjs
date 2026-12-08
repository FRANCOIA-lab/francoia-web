// Crea francoia.com/r/<ruta>/ para cada negocio: una página mínima con el nombre del negocio en la vista previa
// (WhatsApp, Instagram, Facebook) que lleva enseguida a su página de reservas. La lista viene de Supabase (reservas-enlaces).
// Uso: FRANCO_LISTA_KEY=… node scripts/reservas.mjs            (escribe las páginas en r/)
//      node scripts/reservas.mjs --prueba lista.json          (genera desde un archivo, sin conectarse)
import { mkdirSync, writeFileSync, readdirSync, rmSync, existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const URL_LISTA = process.env.FRANCO_LISTA_URL || "https://xbtzxugiyhmwgsomlnmh.supabase.co/functions/v1/reservas-enlaces";
const RAIZ = new URL("..", import.meta.url).pathname;
const DIR = join(RAIZ, "r");
const RUTA = /^[a-z0-9]+(-[a-z0-9]+)*$/, SLUG = /^bot-[a-z0-9-]+$/;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const T = {
  es: { lang: "es", titulo: (n) => "Reserva tu cita en " + n, desc: "Elige el servicio, el día y la hora. Confirmas por WhatsApp en un toque.", img: "og-reservar.png", boton: "Reservar mi cita", locale: "es_LA" },
  en: { lang: "en", titulo: (n) => "Book your appointment at " + n, desc: "Choose the service, day and time. Confirm on WhatsApp in one tap.", img: "og-reservar-en.png", boton: "Book my appointment", locale: "en_US" },
};

function pagina({ ruta, slug, negocio, idioma }) {
  const t = T[idioma === "en" ? "en" : "es"], destino = "/reservar/?b=" + slug, url = "https://francoia.com/r/" + ruta + "/";
  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.titulo(negocio))}</title>
<meta name="robots" content="noindex">
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${t.locale}">
<meta property="og:site_name" content="${esc(negocio)}">
<meta property="og:title" content="${esc(t.titulo(negocio))}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:image" content="https://francoia.com/${t.img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta http-equiv="refresh" content="0; url=${destino}">
<script>location.replace(${JSON.stringify(destino)} + location.hash);</script>
<style>body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:#F5F5F7;color:#1D1D1F;display:flex;min-height:100vh;align-items:center;justify-content:center;margin:0;text-align:center}a{display:inline-block;margin-top:16px;background:#1D1D1F;color:#fff;padding:14px 26px;border-radius:999px;text-decoration:none;font-weight:600}</style>
</head>
<body><main><h1 style="font-size:22px">${esc(negocio)}</h1><a href="${destino}">${esc(t.boton)}</a></main></body>
</html>
`;
}

async function lista() {
  const i = process.argv.indexOf("--prueba");
  if (i > 0) return JSON.parse(readFileSync(process.argv[i + 1], "utf8")).negocios;
  const key = process.env.FRANCO_LISTA_KEY;
  if (!key) throw new Error("Falta FRANCO_LISTA_KEY");
  const r = await fetch(URL_LISTA, { headers: { "x-fia-lista": key } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.ok || !Array.isArray(j.negocios)) throw new Error("La lista no respondió bien (" + r.status + ")");
  return j.negocios;
}

const negocios = (await lista()).filter((n) => RUTA.test(n.ruta ?? "") && SLUG.test(n.slug ?? "") && String(n.negocio ?? "").trim());
mkdirSync(DIR, { recursive: true });
const vigentes = new Set();
for (const n of negocios) {
  mkdirSync(join(DIR, n.ruta), { recursive: true });
  writeFileSync(join(DIR, n.ruta, "index.html"), pagina(n));
  vigentes.add(n.ruta);
}
// Negocios que ya no están (eliminados): se quita su página. Si la lista llegó vacía por un error, no se borra nada.
if (negocios.length) for (const d of readdirSync(DIR, { withFileTypes: true })) if (d.isDirectory() && !vigentes.has(d.name)) rmSync(join(DIR, d.name), { recursive: true });
writeFileSync(join(RAIZ, ".rutas-publicadas.json"), JSON.stringify([...vigentes]));
console.log("Páginas de reservas:", vigentes.size);
