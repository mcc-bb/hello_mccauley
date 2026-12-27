import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

const navigation = [
  { label: 'mccauley', href: '/', instance: 'mccauley bair', node: '5:41' },
  { label: 'my work', href: '/my-work', instance: 'work', node: '5:40' },
  { label: 'about', href: '/about', instance: 'about', node: '5:42' },
]

export function NavLinks({ ids, desktop }: { ids: [string, string, string]; desktop?: boolean }) {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  return navigation.map(({ label, href, instance, node }, index) => (
    <a
      key={href}
      href={href}
      aria-current={path === href ? 'page' : undefined}
      data-name={instance}
      data-node-id={ids[index]}
      className={`relative z-10 block h-[20px] shrink-0 whitespace-nowrap font-['DM_Mono:Regular',sans-serif] text-[15px] leading-[normal] text-[#ff6659] before:absolute before:inset-x-0 before:-inset-y-3 focus-visible:text-[#b0281c] ${desktop ? 'transition-colors duration-300 ease-out hover:text-[#b0281c]' : ''}`}
    >
      <span data-node-id={`I${ids[index]};${node}`}>{label}</span>
    </a>
  ))
}

export function returnToTop() {
  document.querySelector<HTMLElement>('nav a')?.focus({ preventScroll: true })
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}

export function SiteImage({ alt, className, src }: { alt: string; className: string; src: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return alt
      ? <span className="absolute inset-0 grid place-items-center bg-[#f4ece6] p-3 text-center text-sm text-[#6b4d42]">{alt} — image unavailable</span>
      : null
  }
  return <img alt={alt} className={className} src={src} onError={() => setFailed(true)} />
}

export function UnavailableVideo({ className, name, nodeId }: { className: string; name: string; nodeId: string }) {
  return (
    <div className={`${className} grid place-items-center bg-[#faf5f0] text-center font-['DM_Mono:Regular',sans-serif] text-sm text-[#6b4d42]`} data-name={name} data-node-id={nodeId}>
      Video unavailable
    </div>
  )
}

const motionQuery = '(prefers-reduced-motion: reduce)'

function subscribeToMotion(onChange: () => void) {
  const preference = window.matchMedia(motionQuery)
  preference.addEventListener('change', onChange)
  return () => preference.removeEventListener('change', onChange)
}

// With controls off, the video is a silent loop that plays while it's on screen.
export function PortfolioVideo({ className, controls = true, fit = 'cover', name, nodeId, paused = false, src, title }: {
  className: string
  controls?: boolean
  fit?: 'cover' | 'fill'
  name: string
  nodeId: string
  paused?: boolean
  src: string
  title: string
}) {
  const [failed, setFailed] = useState(false)
  const video = useRef<HTMLVideoElement>(null)
  const reduceMotion = useSyncExternalStore(subscribeToMotion, () => window.matchMedia(motionQuery).matches, () => false)

  useEffect(() => {
    const player = video.current
    if (!player) return
    if (reduceMotion || paused) {
      player.pause()
      return
    }
    if (controls) return
    let onScreen = false
    const play = () => {
      if (onScreen && player.paused) player.play().catch(() => {})
    }
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      if (onScreen) play()
      else player.pause()
    })
    observer.observe(player)
    // iPhones in Low Power Mode block autoplay until the page is touched.
    document.addEventListener('touchend', play)
    return () => {
      observer.disconnect()
      document.removeEventListener('touchend', play)
    }
  }, [controls, failed, paused, reduceMotion])

  return failed ? <UnavailableVideo className={className} name={name} nodeId={nodeId} /> : (
    <div className={className} data-name={name} data-node-id={nodeId}>
      <video
        ref={video}
        className={`block size-full focus-visible:outline-2 focus-visible:outline-offset-2 ${fit === 'fill' ? 'object-fill' : 'object-cover'}`}
        aria-label={title}
        src={src}
        autoPlay={!reduceMotion}
        loop
        muted
        playsInline
        controls={controls}
        preload="metadata"
        onError={() => setFailed(true)}
      />
    </div>
  )
}
