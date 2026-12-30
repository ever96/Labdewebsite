// Copia de tape-saas/src/idioma.js (D196): misma preferencia de idioma y mismo servicio de traducción que TAPE (/tape/api/traducir).
// Idioma de la interfaz (D196): español, portugués de Brasil o inglés. Sin tocar cada pantalla: un traductor recorre los textos visibles
// (y los que React va cambiando), los busca en el diccionario (src/i18n/pt.json + lo ya traducido en este navegador) y pide al servidor
// los que faltan, que los traduce el modelo una sola vez. Las cifras se separan del texto, así «8.355 unidades» y «12 unidades» son la misma frase.
// Lo mismo usa la página de LabDE. Las respuestas del chat no pasan por acá: el modelo ya las escribe en el idioma elegido.
import { idiomaDelNavegador } from './detectarIdioma.js';

const CLAVE = 'tape-idioma'; const ESCRITO = 'tape-idioma-escrito';
const cacheDe = (l) => `tape-${l}-v1`; // la misma que usa TAPE
export const IDIOMAS = ['es', 'pt', 'en'];
const NUM = /\d+(?:[.,]\d+)*/g;

/** Lo elegido con el botón; si no, el idioma en que escribió en TAPE; si no, el del navegador (D264). */
export function idiomaActual() {
  try { for (const k of [CLAVE, ESCRITO]) { const g = localStorage.getItem(k); if (IDIOMAS.includes(g)) return g; } } catch { /* sin almacenamiento */ }
  if (typeof navigator === 'undefined' || typeof document === 'undefined') return 'es';
  let zona = ''; try { zona = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { /* sin zona */ }
  return idiomaDelNavegador(navigator.languages?.length ? [...navigator.languages] : [navigator.language], zona);
}

export function cambiarIdioma(l) {
  try { localStorage.setItem(CLAVE, l); } catch { /* sin almacenamiento */ }
  location.reload();
}

const plantilla = (s) => { const nums = []; const p = s.replace(NUM, (m) => { nums.push(m); return `{${nums.length - 1}}`; }); return { p, nums }; };
const rellenar = (p, nums) => p.replace(/\{(\d+)\}/g, (m, k) => (nums[+k] !== undefined ? nums[+k] : m));
const LETRAS = /[A-Za-zÁÉÍÓÚÜáéíóúüÑñ]{2}/;
const TODO_MAYUS = /^[^a-záéíóúüñ]*$/; // «ASUNCION», «S40», «HS4»: nombres y códigos, no se traducen

export function iniciarTraduccion({ diccionarios = {}, endpoint = '/tape/api/traducir', omitir = '' } = {}) {
  const idioma = idiomaActual();
  if (idioma === 'es' || typeof document === 'undefined') return;
  const CACHE = cacheDe(idioma); const diccionario = diccionarios[idioma] ?? {};
  document.documentElement.lang = idioma === 'pt' ? 'pt-BR' : 'en';
  const SALTEAR = `script, style, code, pre, textarea, input, select option[value=""], [data-no-traducir], [contenteditable="true"]${omitir ? `, ${omitir}` : ''}`;
  let guardado = {};
  try { guardado = JSON.parse(localStorage.getItem(CACHE) || '{}'); } catch { guardado = {}; }
  const dic = { ...guardado, ...diccionario }; // manda lo revisado, no lo que tradujo el modelo
  const propios = new WeakMap(); // nodo → texto que puso el traductor (para no volver a traducirlo)
  const esperando = new Map(); // plantilla → [aplicar]
  let temporizador = null; let enVuelo = 0;

  const traducible = (s) => s.length > 1 && s.length <= 500 && LETRAS.test(s) && !TODO_MAYUS.test(s);
  function traducirTexto(original, aplicar) {
    const m = original.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const cuerpo = m[2];
    if (!traducible(cuerpo)) return;
    const { p, nums } = plantilla(cuerpo);
    const hecho = (t) => aplicar(m[1] + rellenar(t, nums) + m[3]);
    if (dic[p] !== undefined) { if (dic[p] !== p) hecho(dic[p]); return; }
    if (!esperando.has(p)) esperando.set(p, []);
    esperando.get(p).push(hecho);
    programar();
  }
  function programar() { clearTimeout(temporizador); temporizador = setTimeout(pedir, 350); }
  async function pedir() {
    if (enVuelo > 1) { programar(); return; }
    const lote = []; let largo = 0;
    for (const p of esperando.keys()) { if (lote.length >= 40 || largo + p.length > 15000) break; lote.push(p); largo += p.length; }
    if (!lote.length) return;
    const pendientes = lote.map((p) => [p, esperando.get(p)]);
    lote.forEach((p) => esperando.delete(p));
    enVuelo += 1;
    try {
      const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ textos: lote, idioma }) });
      const { traducciones = {} } = r.ok ? await r.json() : {};
      for (const [p, fns] of pendientes) {
        const t = traducciones[p];
        dic[p] = typeof t === 'string' && t.trim() ? t : p;
        guardado[p] = dic[p];
        if (dic[p] !== p) fns.forEach((f) => f(dic[p]));
      }
      const claves = Object.keys(guardado);
      if (claves.length > 4000) claves.slice(0, claves.length - 4000).forEach((k) => delete guardado[k]);
      try { localStorage.setItem(CACHE, JSON.stringify(guardado)); } catch { /* lleno */ }
    } catch { /* sin conexión: queda en español */ }
    enVuelo -= 1;
    if (esperando.size) programar();
  }

  const saltear = (el) => !el || (el.closest && el.closest(SALTEAR));
  function nodoTexto(n) {
    if (saltear(n.parentElement)) return;
    const v = n.nodeValue;
    if (!v || propios.get(n) === v) return;
    traducirTexto(v, (t) => { if (n.nodeValue === v) { propios.set(n, t); n.nodeValue = t; } });
  }
  const ATRIBUTOS = ['placeholder', 'title', 'aria-label', 'alt'];
  function atributos(el) {
    if (saltear(el) && el.tagName !== 'TEXTAREA' && el.tagName !== 'INPUT') return;
    if (el.closest && el.closest('[data-no-traducir], script, style')) return;
    for (const a of ATRIBUTOS) {
      const v = el.getAttribute && el.getAttribute(a);
      if (!v || el.dataset?.[`tr_${a.replace('-', '_')}`] === v) continue;
      traducirTexto(v, (t) => { if (el.getAttribute(a) === v) { el.dataset[`tr_${a.replace('-', '_')}`] = t; el.setAttribute(a, t); } });
    }
  }
  function recorrer(raiz) {
    if (raiz.nodeType === 3) { nodoTexto(raiz); return; }
    if (raiz.nodeType !== 1) return;
    atributos(raiz);
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n = w.nextNode();
    while (n) { if (n.nodeType === 3) nodoTexto(n); else atributos(n); n = w.nextNode(); }
  }
  let cola = new Set(); let marco = 0;
  const obs = new MutationObserver((ms) => {
    for (const m of ms) {
      if (m.type === 'characterData') cola.add(m.target);
      else if (m.type === 'attributes') cola.add(m.target);
      else m.addedNodes.forEach((n) => cola.add(n));
    }
    if (!marco) marco = requestAnimationFrame(() => { marco = 0; const c = cola; cola = new Set(); c.forEach((n) => { if (n.isConnected) recorrer(n); }); });
  });
  recorrer(document.body);
  obs.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATRIBUTOS });
  if (typeof document.title === 'string') traducirTexto(document.title, (t) => { document.title = t; });
}

// Lo que el traductor guardó en este navegador (para pasarlo a src/i18n/pt.json).
export function exportarTraducciones() { try { return JSON.parse(localStorage.getItem(cacheDe(idiomaActual())) || '{}'); } catch { return {}; } }
