// In src/main.tsx

import React from 'react'
import ReactDOM from 'react-dom/client'
// 1. IMPORT CSS FIRST
import './index.css' 
import App from './DigitalMarketingAgency.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)