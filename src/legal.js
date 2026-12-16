// Datos variables de los Términos y condiciones y del pie legal. Es el ÚNICO lugar donde se cambian: el texto de /terminos y el pie los leen de acá.
// Un valor que empieza con «[PENDIENTE» se muestra resaltado en la página para que no se publique sin completar.
export const LEGAL = {
  TITULAR_NOMBRE: "Joaquín Sostoa",
  TITULAR_DOCUMENTO: "4.488.164",
  DOMICILIO: "Alberdi e/ Onofre Gómez y Angel Gabriel, Lambaré, Paraguay",
  TELEFONO: "0982 123 705",
  TELEFONO_LINK: "+595982123705",
  CONTACTO_EMAIL: "contact@labdesarrollo.lat",
  PRECIO: "USD 20 por mes",
  REEMBOLSO_DIAS: "7",                                   // días corridos desde la activación del Pro (la ley da 7 días y, como mínimo, 5 días hábiles)
  REEMBOLSO_ACREDITACION: "hasta 5 días hábiles",        // lo informó dLocal GO (2026-12): puede demorar hasta 5 días hábiles
  SOPORTE_RESPUESTA: "[PENDIENTE: plazo de respuesta del soporte, en días hábiles]",
  FECHA_ACTUALIZACION: "16 de diciembre de 2026",
  SEDECO_EMAIL: "info@sedeco.gov.py",
  SEDECO_WEB: "sedeco.gov.py",
  MIC_EMAIL: "consultas@mic.gov.py",
  MIC_WEB: "mic.gov.py",
  VERSION: "2026-12-16",                                 // la registra TAPE al aceptar; cámbiala cada vez que cambie el texto
  FUENTE_A_CITAR: "TAPE LabDE",
};

export const pendiente = (v) => String(v).startsWith("[PENDIENTE");
