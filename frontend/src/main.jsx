
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CircleUpProvider } from './context/CircleUpContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CircleUpProvider>
      <App />
    </CircleUpProvider>
  </StrictMode>,
)
