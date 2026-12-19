import { useState } from 'react'

/* Lotus mark — a nod to the name Padmavathi (padma = lotus). */
export function Lotus({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <g fill="currentColor">
        <path d="M32 10c6.5 7.5 7.5 18 0 30-7.5-12-6.5-22.5 0-30z" />
        <path d="M11 25c10 0 17.5 6.5 21 15-10 1.5-19-4-21-15z" opacity=".8" />
        <path d="M53 25c-10 0-17.5 6.5-21 15 10 1.5 19-4 21-15z" opacity=".8" />
      </g>
      <path d="M12 47h40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export function WhatsAppIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3c-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3z" />
    </svg>
  )
}

/* Photo that falls back to a branded panel if the image cannot load. */
export function Photo({ src, alt = '', label, tag, className = '', eager = false }) {
  const [ok, setOk] = useState(true)
  return (
    <figure className={`photo ${className}`}>
      {ok ? (
        <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setOk(false)} />
      ) : (
        <div className="photo-fallback" aria-hidden="true">
          <Lotus size={72} />
        </div>
      )}
      {label && <figcaption>{label}</figcaption>}
      {tag && <span className="sample-tag">{tag}</span>}
    </figure>
  )
}
