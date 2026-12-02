import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { iniciarTraduccion } from './idioma.js'
import PT from './i18n/pt.json'

// Página en portugués de Brasil si la persona lo elige o si su navegador está en portugués (misma preferencia que TAPE).
iniciarTraduccion({ diccionario: PT, endpoint: '/tape/api/traducir' })

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
