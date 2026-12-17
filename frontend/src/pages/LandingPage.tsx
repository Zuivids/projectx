import { Link } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { APP_NAME } from '../config'

/** Thin line icons, drawn on a 24×24 grid */
const ICONS = {
  audio: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5a1 1 0 0 1-1-1zM20 14h-3v5h2a1 1 0 0 0 1-1z',
  progress: 'M4 4v16h16M8 15l4-4 3 3 5-6',
  lock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 14.5v2',
}

function FeatureIcon({ path }: { path: string }) {
  return (
    <span className="feature-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d={path} />
      </svg>
    </span>
  )
}

/** Heights of the sound wave bars in the hero artwork */
const WAVE = [18, 34, 58, 42, 72, 96, 66, 104, 82, 54, 90, 64, 40, 56, 30, 16]

/** Decoration only: a gold-ringed arch with a sound wave, for the audio courses */
function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <svg viewBox="0 0 300 390">
        <defs>
          <linearGradient id="hero-gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="390">
            <stop offset="0" stopColor="#f2e2b4" />
            <stop offset="1" stopColor="#a8843f" />
          </linearGradient>
        </defs>
        <path d="M0 150a150 150 0 0 1 300 0v240H0z" fill="#103325" />
        <g fill="none" stroke="url(#hero-gold)">
          {[34, 62, 90, 118].map((r, i) => (
            <circle key={r} cx="150" cy="150" r={r} opacity={0.75 - i * 0.16} />
          ))}
        </g>
        <circle cx="150" cy="150" r="12" fill="url(#hero-gold)" />
        {WAVE.map((h, i) => (
          <rect key={i} x={44 + i * 14} y={325 - h / 2} width="3" height={h} rx="1.5" fill="url(#hero-gold)" />
        ))}
      </svg>
    </div>
  )
}

/** Full-width page: each band holds its own centred .container (see Layout). */
export function LandingPage() {
  const { user } = useAuth()

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1>
              Mācies savā tempā ar <span className="highlight">{APP_NAME}</span>
            </h1>
            <p className="lead">
              Tiešsaistes kursi latviešu valodā. Pirmais kurss ar 50% atlaidi, pēc tam maksā par katru kursu vai
              izvēlies abonementu.
            </p>
            <div className="actions">
              {user ? (
                <Link to="/sakums" className="button button-accent">
                  Uz maniem kursiem
                </Link>
              ) : (
                <>
                  <Link to="/registreties" className="button button-accent">
                    Sākt mācīties
                  </Link>
                  <Link to="/pieslegties" className="button button-secondary">
                    Pieslēgties
                  </Link>
                </>
              )}
              <Link to="/kursi" className="button button-secondary">
                Apskatīt kursus
              </Link>
            </div>
          </div>
          <HeroArt />
        </div>
      </section>

      <section className="container features landing-features">
        <div className="card">
          <FeatureIcon path={ICONS.audio} />
          <h2>Audio kursi</h2>
          <p>Klausies nodarbības jebkur un turpini no vietas, kur pārtrauci.</p>
        </div>
        <div className="card">
          <FeatureIcon path={ICONS.progress} />
          <h2>Tavs progress</h2>
          <p>Seko savam progresam katrā kursā.</p>
        </div>
        <div className="card">
          <FeatureIcon path={ICONS.lock} />
          <h2>Drošs konts</h2>
          <p>Pēc izvēles divpakāpju pieslēgšanās ar autentifikācijas lietotni.</p>
        </div>
      </section>
    </>
  )
}
