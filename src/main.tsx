import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/css/global.css'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
   <div className="flex text-2xl">
    hello world
   </div>
  </StrictMode>,
)
