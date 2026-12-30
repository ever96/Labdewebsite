import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { iniciarTraduccion } from './idioma.js'
import EN from './i18n/en.json'
import PT from './i18n/pt.json'

// Página en inglés si la persona lo elige; en portugués de Brasil si lo elige o si su navegador está en portugués (misma preferencia que TAPE).
iniciarTraduccion({ diccionarios: { pt: PT, en: EN }, endpoint: '/tape/api/traducir' })

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
