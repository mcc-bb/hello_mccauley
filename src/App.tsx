import Home from './sites/home'
import About from './sites/about'
import Work from './sites/work'
import './sites/home/styles.css'
import './sites/about/styles.css'
import './sites/work/styles.css'

const pages = { '/': Home, '/about-me': About, '/my-work': Work } as const

export default function App() {
  const path = (window.location.pathname.replace(/\/+$/, '') || '/') as keyof typeof pages
  const Page = Object.hasOwn(pages, path) ? pages[path] : undefined

  return (
    <main className="min-h-dvh">
      {Page ? <Page /> : (
        <div className="grid min-h-dvh place-content-center gap-4 bg-[#fffefc] px-7 text-center font-['DM_Mono:Regular',monospace]">
          <h1>Page not found</h1>
          <a className="grid min-h-11 place-items-center text-[#b0281c] underline" href="/">Back to mccauley</a>
        </div>
      )}
    </main>
  )
}
