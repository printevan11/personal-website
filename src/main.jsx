import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Front from './Components/Front'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Front />
  </StrictMode>,
)
