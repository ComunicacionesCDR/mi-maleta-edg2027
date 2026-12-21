import { cn } from '../../lib/utils'

/**
 * Logo de Escuela de Guerreros 2027 (guerrero) en public/logo-edg.webp.
 * Si cambias USE_OFFICIAL_LOGO a false se usa el emblema de escudo + maleta.
 */
const USE_OFFICIAL_LOGO = true

export function Emblem({ className }: { className?: string }) {
  if (USE_OFFICIAL_LOGO) {
    return (
      <img
        src={`${import.meta.env.BASE_URL}logo-edg.webp`}
        alt="Escuela de Guerreros 2027"
        className={cn('object-contain drop-shadow-[0_6px_12px_rgba(23,36,51,0.25)]', className)}
      />
    )
  }
  return (
    <svg viewBox="0 0 120 132" className={className} role="img" aria-label="Emblema Escuela de Guerreros 2027">
      <defs>
        <linearGradient id="emb-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4381C9" />
          <stop offset="1" stopColor="#243D8C" />
        </linearGradient>
      </defs>
      {/* Alas / laureles */}
      <path d="M14 48c-8 10-9 26 0 40 2-12 6-22 14-30-6-2-10-6-14-10Z" fill="#F28A20" opacity=".9" />
      <path d="M106 48c8 10 9 26 0 40-2-12-6-22-14-30 6-2 10-6 14-10Z" fill="#F28A20" opacity=".9" />
      {/* Escudo */}
      <path d="M60 6 22 20v30c0 30 16 54 38 66 22-12 38-36 38-66V20L60 6Z" fill="#30475F" />
      <path d="M60 14 30 25v25c0 25 13 45 30 55 17-10 30-30 30-55V25L60 14Z" fill="url(#emb-g)" />
      {/* Estrella */}
      <path d="m60 22 3.2 6.6 7.2 1-5.2 5 1.3 7.2L60 38.4l-6.5 3.4 1.3-7.2-5.2-5 7.2-1L60 22Z" fill="#fff" />
      {/* Maleta */}
      <rect x="40" y="56" width="40" height="30" rx="5" fill="#F28A20" />
      <path d="M51 56v-5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v5" stroke="#fff" strokeWidth="4" fill="none" />
      <rect x="40" y="66" width="40" height="4" fill="#d9740c" />
      <path d="m50 75 7 6 13-13" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Cinta */}
      <path d="M16 98h88l-6 9 6 9H16l6-9-6-9Z" fill="#F28A20" />
      <text x="60" y="111" textAnchor="middle" fontFamily="Archivo, Arial Black, sans-serif" fontWeight="900" fontSize="11" fill="#fff" letterSpacing="1">
        EDG 2027
      </text>
    </svg>
  )
}
