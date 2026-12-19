import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

const { pathname, search, hash } = window.location
const route = pathname.replace(/\/+$/, '')

if (route === '/about-me') {
  window.location.replace(`/about${search}${hash}`)
} else {
  if (route === '/about') document.title = 'hello mccauley - about'
  if (route === '/my-work') document.title = 'hello mccauley - my work'

  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
}
