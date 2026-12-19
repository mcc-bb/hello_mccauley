import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

const { pathname, search, hash } = window.location

if (pathname.replace(/\/+$/, '') === '/about-me') {
  window.location.replace(`/about${search}${hash}`)
} else {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
}
