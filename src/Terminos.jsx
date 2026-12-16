// Términos y condiciones de compra de TAPE Pro (/terminos) y pie legal con los datos del titular.
// Los datos variables salen de legal.js. Texto basado en la Ley 1334/98 (Defensa del Consumidor) y la Ley 4868/13 (Comercio Electrónico).
import React from "react";
import { LEGAL as L, pendiente } from "./legal.js";

// Valor de legal.js; si está pendiente, se resalta.
const V = ({ k }) => (pendiente(L[k]) ? <mark className="l-pend">{L[k]}</mark> : <>{L[k]}</>);

export function PieLegal({ enlaces = true }) {
  return (
    <div className="l-legalpie" data-no-traducir>
      <span>Titular: {L.TITULAR_NOMBRE} · Doc. {L.TITULAR_DOCUMENTO}</span>
      <span>{L.DOMICILIO}</span>
      <span>Tel. <a href={`tel:${L.TELEFONO_LINK}`}>{L.TELEFONO}</a> · <a href={`mailto:${L.CONTACTO_EMAIL}`}>{L.CONTACTO_EMAIL}</a></span>
      {enlaces && <span><a href="/terminos">Términos y condiciones</a> · <a href="/privacidad">Privacidad</a></span>}
    </div>
  );
}

export function Terminos() {
  const mailto = <a href={`mailto:${L.CONTACTO_EMAIL}`}>{L.CONTACTO_EMAIL}</a>;
  return (
    <main className="l-legal" data-no-traducir>
      <div className="l-etq">Términos</div>
      <h1>Términos y condiciones de compra de TAPE Pro</h1>
      <p className="l-fecha">Laboratorio de Desarrollo Económico (LabDE) · Paraguay · Última actualización: <V k="FECHA_ACTUALIZACION" /></p>
      <p>Estos términos regulan la compra de la suscripción <b>TAPE Pro</b> y el uso del servicio TAPE (<a href="/tape/">labdesarrollo.lat/tape</a>). Al crear tu cuenta, marcar «Acepto los Términos y condiciones» y suscribirte, declarás haberlos leído y aceptado.</p>

      <h2>1. Titular del servicio</h2>
      <p>TAPE es un servicio del Laboratorio de Desarrollo Económico (LabDE), a cargo de <b><V k="TITULAR_NOMBRE" /></b>, documento de identidad <b><V k="TITULAR_DOCUMENTO" /></b>, con domicilio en <V k="DOMICILIO" />. Teléfono: <a href={`tel:${L.TELEFONO_LINK}`}><V k="TELEFONO" /></a>. Correo para consultas y reclamos: {mailto}. Estos son los datos con los que el titular está registrado en dLocal GO.</p>

      <h2>2. Qué se vende</h2>
      <p>TAPE es una herramienta de consulta con inteligencia artificial sobre la economía y el territorio de Paraguay. Tiene un nivel gratuito (hasta 10 preguntas sin registro y 20 por día con cuenta gratuita) con las funciones básicas: datos puntuales, panorama del país, dónde producir, mi territorio, inversión pública, política industrial, centro educativo, cadenas, mercado, formación y análisis.</p>
      <p><b>TAPE Pro</b> es una suscripción que habilita, además:</p>
      <ul>
        <li>impacto de proyectos;</li>
        <li>Consulta Comercio (comercio exterior);</li>
        <li>evaluar un proyecto;</li>
        <li>reportes;</li>
        <li>subir y analizar tus propios archivos;</li>
        <li>hasta 200 preguntas por día y 30 análisis por mes con un modelo de inteligencia artificial más potente. Pasado ese cupo mensual, el análisis continúa con el modelo básico.</li>
      </ul>
      <p>Las funciones pueden mejorar con el tiempo. No reduciremos lo contratado durante el período que ya pagaste.</p>

      <h2>3. Precio y forma de pago</h2>
      <p>El precio es <b><V k="PRECIO" /></b>, con <b>renovación automática</b> cada mes hasta que canceles. El pago se procesa en <b>dLocal GO</b> con los medios que ofrezca en su página de pago. LabDE no ve ni guarda los datos de tu tarjeta. Si tu medio de pago cobra impuestos o comisiones propios, corren por tu cuenta.</p>

      <h2>4. Activación y duración</h2>
      <p>Una vez que dLocal GO confirma el pago, tu cuenta pasa a TAPE Pro, normalmente en pocos minutos. Lo ves en Configuración → Facturación. El acceso dura el período pagado y se renueva cada mes mientras la suscripción siga activa. Si un cobro falla o cancelás, el acceso Pro termina al final del período ya pagado (con hasta 3 días de gracia en las renovaciones).</p>

      <h2>5. Cancelación y reembolsos</h2>
      <p><b>Cancelar.</b> Podés cancelar cuando quieras en Configuración → Facturación → Cancelar suscripción. No se vuelve a cobrar y mantenés TAPE Pro hasta el final del período pagado.</p>
      <p><b>Arrepentimiento.</b> Tenés <b><V k="REEMBOLSO_DIAS" /> días corridos desde la activación de TAPE Pro</b> (y nunca menos de 5 días hábiles) para pedir el reembolso total, escribiendo a {mailto} desde el correo de tu cuenta. Procede <b>si no usaste ninguna función Pro</b>. Se considera uso haber ejecutado impacto de proyectos, Consulta Comercio, evaluar un proyecto, un reporte, la lectura de un archivo o un análisis con el modelo más potente. LabDE asume el costo de la devolución. El reembolso se hace por el mismo medio de pago y puede demorar <V k="REEMBOLSO_ACREDITACION" /> en completarse; luego depende de tu banco.</p>
      <p><b>Siempre se reembolsa</b> un cobro duplicado, un cobro posterior a una cancelación hecha a tiempo, o una falla del servicio que te impidió usar TAPE Pro durante el período pagado.</p>
      <p>Antes de reclamar a tu banco, escribinos: lo resolvemos más rápido. Esto no limita los derechos que te da la ley.</p>

      <h2>6. Alcance de la información</h2>
      <p>TAPE ofrece información orientativa a partir de datos públicos y modelos de inteligencia artificial. Describe y compara: <b>no predice resultados ni da asesoramiento financiero, legal ni de inversión.</b> Las respuestas pueden contener errores o datos desactualizados. Antes de decidir una inversión o una política, verificá los datos con las fuentes oficiales citadas y con un profesional. Esto no excluye la responsabilidad que la ley no permite excluir.</p>

      <h2>7. Uso permitido y propiedad intelectual</h2>
      <p>Tu cuenta es personal: no la compartas ni la cedas, y mantené la confidencialidad de tu clave. No se permite interferir con el servicio, extraer datos de forma masiva ni usarlo contra la ley. Los contenidos, la marca, el software y las bases de TAPE pertenecen a LabDE o a sus fuentes y no pueden reproducirse ni revenderse sin autorización escrita. Lo que subís sigue siendo tuyo, y nos autorizás solo a procesarlo para darte el servicio. Podés usar los resultados en tus trabajos citando como fuente <b>«{L.FUENTE_A_CITAR}»</b>.</p>

      <h2>8. Datos personales</h2>
      <p>Usamos tus datos solo para tu cuenta y el servicio. Los pagos los procesa dLocal GO. Qué datos se guardan y cómo pedir su borrado está en la <a href="/privacidad">Política de privacidad</a>. Para ejercer tus derechos escribí a {mailto}.</p>
      <p>Al aceptar estos términos, TAPE registra la fecha y la versión que aceptaste, para poder acreditarlo si hace falta.</p>

      <h2>9. Soporte y reclamos</h2>
      <p>Escribí a {mailto}. Respondemos en un plazo de <V k="SOPORTE_RESPUESTA" />.</p>

      <h2>10. Ley aplicable y controversias</h2>
      <p>Estos términos se rigen por las leyes de la República del Paraguay, en especial la Ley 1334/98 de Defensa del Consumidor y del Usuario y la Ley 4868/13 de Comercio Electrónico. Si tenés un reclamo: (1) escribinos a {mailto}; (2) si no se resuelve, podés acudir a la Secretaría de Defensa del Consumidor y del Usuario (SEDECO: <a href={`mailto:${L.SEDECO_EMAIL}`}>{L.SEDECO_EMAIL}</a>, <a href={`https://${L.SEDECO_WEB}`} target="_blank" rel="noreferrer">{L.SEDECO_WEB}</a>) y al Ministerio de Industria y Comercio, autoridad de aplicación de la Ley de Comercio Electrónico (<a href={`mailto:${L.MIC_EMAIL}`}>{L.MIC_EMAIL}</a>, <a href={`https://www.${L.MIC_WEB}`} target="_blank" rel="noreferrer">{L.MIC_WEB}</a>); (3) o a los jueces competentes de tu domicilio. No se impone arbitraje.</p>

      <h2>11. Capacidad y cuenta</h2>
      <p>Solo pueden contratar personas con capacidad legal para hacerlo. Los datos del registro deben ser verdaderos y mantenerse actualizados. LabDE puede suspender o dar de baja cuentas con datos falsos, fraude o uso contrario a estos términos, salvo que la suspensión se deba a un error de LabDE, caso en el que se aplica el punto 5.</p>

      <h2>12. Disponibilidad del servicio</h2>
      <p>No se garantiza un acceso continuo e ininterrumpido ni la ausencia de errores. Puede haber interrupciones por mantenimiento o por fallas técnicas ajenas a LabDE, y se procurará restablecer el servicio lo antes posible. Esto no excluye la responsabilidad que la ley no permite excluir.</p>

      <h2>13. Modificaciones</h2>
      <p>El precio y las condiciones de tu suscripción vigente no cambian durante el período pagado. Si publicamos una nueva versión de estos términos o un precio distinto, deberás aceptarlo para renovar; si no lo aceptás, tu suscripción termina al final del período pagado.</p>

      <h2>14. Enlaces a otros sitios</h2>
      <p>TAPE cita fuentes y enlaces externos. LabDE no responde por sus contenidos.</p>
    </main>
  );
}
