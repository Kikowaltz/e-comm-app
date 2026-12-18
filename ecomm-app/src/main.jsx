import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import { Analytics } from "@vercel/analytics/react"


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
        <AuthProvider>
          <App />
          <Analytics />
        </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
