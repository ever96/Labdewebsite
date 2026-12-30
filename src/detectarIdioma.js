// D264: en qué idioma abrir la página si la persona no eligió con el botón. Este archivo está igual en la web de LabDE (Labdewebsite/src/detectarIdioma.js).
// Primero, lo que dice el navegador; si no habla español, portugués ni inglés, de dónde es, por la zona horaria. No se usa la dirección IP.
const HISPANAS = /^(America\/(Asuncion|Argentina\/.+|Buenos_Aires|Cordoba|Montevideo|La_Paz|Santiago|Punta_Arenas|Lima|Bogota|Caracas|Guayaquil|Mexico_City|Monterrey|Merida|Cancun|Chihuahua|Ciudad_Juarez|Hermosillo|Mazatlan|Tijuana|Guatemala|El_Salvador|Tegucigalpa|Managua|Costa_Rica|Panama|Havana|Santo_Domingo|Puerto_Rico)|Europe\/Madrid|Atlantic\/Canary|Africa\/Ceuta|Pacific\/Galapagos|Pacific\/Easter)$/;
const LUSAS = /^(America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Belem|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Maceio|Araguaina|Noronha|Santarem|Eirunepe)|Europe\/Lisbon|Atlantic\/(Madeira|Azores|Cape_Verde)|Africa\/(Luanda|Maputo))$/;
/** `lenguas`: navigator.languages, en orden de preferencia. */
export function idiomaDelNavegador(lenguas = [], zona = '') {
  const ls = lenguas.map((l) => String(l || '').toLowerCase().slice(0, 2)).filter(Boolean);
  if (ls[0] === 'pt') return 'pt';
  if (ls.includes('es')) return 'es';                  // muchos navegadores de acá están en inglés y tienen también el español
  if (ls[0] === 'en') return 'en';
  const otro = ls.find((l) => l === 'pt' || l === 'en');
  if (HISPANAS.test(zona)) return 'es'; if (LUSAS.test(zona)) return 'pt';
  return otro ?? (ls.length ? 'en' : 'es');
}
