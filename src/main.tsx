import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

function mountApp() {
  let rootEl = document.getElementById('root')
  if (!rootEl) {
    if (document.body) {
      rootEl = document.createElement('div')
      rootEl.id = 'root'
      document.body.appendChild(rootEl)
    } else {
      return false
    }
  }

  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
  return true
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    mountApp()
  })
} else {
  if (!mountApp()) {
    window.addEventListener('load', () => {
      mountApp()
    })
  }
}
