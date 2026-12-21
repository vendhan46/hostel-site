import { useEffect, useMemo, useState } from 'react'
import {
  Phone, MapPin, Clock, Check, ShieldCheck, Languages, Navigation, Leaf, Drumstick,
  GraduationCap, Briefcase, ShoppingBag, Send, Star, ChevronDown, Menu as MenuIcon, X, BedSingle,
  UtensilsCrossed, Wifi, Droplets, ShowerHead, Zap, Cctv, WashingMachine, Sparkles, Bike, BedDouble,
  ArrowRight, Building2,
} from 'lucide-react'
import { LANGS, T, DISHES } from './data/i18n.js'
import {
  DEMO, NAME, PHONE_DISPLAY, PHONE_TEL, BRANCHES, ROOMS, ADVANCE_MONTHS, MENU, FACILITIES, NEARBY, PHOTOS,
  whatsappLink, mapEmbed, mapLink,
} from './data/site.js'
import { Lotus, WhatsAppIcon, Photo } from './components/Bits.jsx'

const rupee = (n) => `₹${n.toLocaleString('en-IN')}`
const todayIndex = () => (new Date().getDay() + 6) % 7 /* Monday = 0 */
const FAC_ICON = { UtensilsCrossed, Wifi, Droplets, ShowerHead, Zap, Cctv, WashingMachine, Sparkles, Bike, BedDouble }
const KIND_ICON = { work: Briefcase, study: GraduationCap, daily: ShoppingBag }
const WHO = ['women', 'men']
const MIN_RENT = Math.min(...ROOMS.map((r) => r.rent))

function stored(key, allowed, fallback) {
  try {
    const v = localStorage.getItem(key)
    return allowed.includes(v) ? v : fallback
  } catch {
    return fallback
  }
}
function save(key, v) {
  try {
    localStorage.setItem(key, v)
  } catch {}
}

export default function App() {
  const [lang, setLang] = useState(() => stored('pa-lang', LANGS.map((l) => l.code), 'en'))
  const [who, setWho] = useState(() => stored('pa-who', WHO, 'women'))
  const [day, setDay] = useState(todayIndex)
  const [navOpen, setNavOpen] = useState(false)
  const [mapCode, setMapCode] = useState(null)
  const [form, setForm] = useState({ name: '', as: 0, room: 1, when: 1, branch: '' })
  const [formError, setFormError] = useState(false)
  const t = T[lang]
  const dish = DISHES[lang]

  useEffect(() => {
    const meta = LANGS.find((l) => l.code === lang)
    document.documentElement.lang = meta.htmlLang
    document.documentElement.dataset.lang = lang
    save('pa-lang', lang)
  }, [lang])

  useEffect(() => {
    document.documentElement.dataset.who = who
    save('pa-who', who)
    setMapCode(null)
    setForm((f) => ({ ...f, branch: '' }))
  }, [who])

  const branches = useMemo(() => BRANCHES.filter((b) => b.who === who), [who])
  const mapBranch = branches.find((b) => b.code === mapCode) ?? branches[0]
  const countOf = (w) => BRANCHES.filter((b) => b.who === w).length
  const codes = (w) => {
    const list = BRANCHES.filter((b) => b.who === w).map((b) => b.code)
    return list.length > 1 ? `${list[0]}–${list[list.length - 1]}` : list[0]
  }
  const sampleTag = DEMO ? t.sample : null
  const menuDay = MENU[day]
  const addr = (b) => (lang === 'ta' ? b.addressTa : b.address)

  const pickWho = (w, jump) => {
    setWho(w)
    if (jump) document.getElementById('branches')?.scrollIntoView({ behavior: 'smooth' })
  }

  const sendForm = (e) => {
    e.preventDefault()
    const name = form.name.trim()
    if (!name) {
      setFormError(true)
      return
    }
    const text = t.waForm({
      name,
      who: t.fForOpts[form.as],
      hostel: t.whoName[who],
      branch: form.branch,
      room: t.sharing(ROOMS[form.room].beds),
      when: t.fWhenOpts[form.when],
    })
    window.open(whatsappLink(text), '_blank', 'noopener')
  }

  const WhoSwitch = ({ className = '' }) => (
    <div className={`who-switch ${className}`} role="group" aria-label={t.choose}>
      {WHO.map((w) => (
        <button key={w} type="button" className={`who-btn who-${w} ${who === w ? 'is-on' : ''}`} aria-pressed={who === w} onClick={() => pickWho(w)}>
          {t.whoName[w]}
          <span>{codes(w)}</span>
        </button>
      ))}
    </div>
  )

  const navItems = [
    ['branches', t.nav.branches],
    ['rooms', t.nav.rooms],
    ['food', t.nav.food],
    ['facilities', t.nav.facilities],
    ['faq', t.nav.faq],
  ]

  return (
    <>
      {DEMO && (
        <div className="demo-ribbon">
          <Star size={16} aria-hidden="true" /> {t.demo}
        </div>
      )}

      {/* Language row sits above the header at every screen size, so the header never gets crowded. */}
      <div className="topbar">
        <div className="wrap topbar-inner">
          <div className="lang" role="group" aria-label={t.langLabel}>
            <Languages size={20} aria-hidden="true" className="lang-icon" />
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                lang={l.htmlLang}
                className={`lang-btn ${lang === l.code ? 'is-on' : ''}`}
                aria-pressed={lang === l.code}
                onClick={() => setLang(l.code)}
              >
                {l.label}
              </button>
            ))}
          </div>
          <p className="topbar-note">{t.separateNote}</p>
        </div>
      </div>

      <header className="header">
        <div className="wrap header-inner">
          <a href="#top" className="logo" aria-label={NAME}>
            <span className="logo-mark">
              <Lotus size={34} />
            </span>
            <span className="logo-text">
              <strong>{t.brand}</strong>
              <span>{t.brandSub}</span>
            </span>
          </a>

          <nav className={`nav ${navOpen ? 'is-open' : ''}`} aria-label="Sections">
            {navItems.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setNavOpen(false)}>
                {label}
              </a>
            ))}
          </nav>

          <a className="header-call" href={`tel:${PHONE_TEL}`}>
            <Phone size={20} aria-hidden="true" />
            <span>{PHONE_DISPLAY}</span>
          </a>
          <button type="button" className="nav-toggle" aria-expanded={navOpen} aria-label="Menu" onClick={() => setNavOpen((o) => !o)}>
            {navOpen ? <X size={26} /> : <MenuIcon size={26} />}
          </button>
        </div>
      </header>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="hero">
          <div className="wrap hero-inner">
            <div className="hero-text">
              <p className="eyebrow">
                <MapPin size={18} aria-hidden="true" /> {t.heroEyebrow}
              </p>
              <h1>{t.heroTitle}</h1>
              <p className="lead">{t.heroText}</p>

              <p className="choose-label">{t.choose}</p>
              <div className="choose">
                {WHO.map((w) => (
                  <button
                    key={w}
                    type="button"
                    className={`choose-card choose-${w} ${who === w ? 'is-on' : ''}`}
                    aria-pressed={who === w}
                    onClick={() => pickWho(w, true)}
                  >
                    <span className="choose-top">
                      <span className="choose-icon">
                        <Building2 size={22} aria-hidden="true" />
                      </span>
                      <span className="choose-codes">{codes(w)}</span>
                    </span>
                    <strong>{t.whoName[w]}</strong>
                    <span className="choose-for">{t.whoFor[w]}</span>
                    <span className="choose-from">
                      {t.fromRent(rupee(MIN_RENT))} <small>{t.perMonth}</small>
                    </span>
                    <span className="choose-go">
                      {t.branchCount(countOf(w))} <ArrowRight size={18} aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="hero-visual">
              <Photo src={PHOTOS.hero} className="hero-photo" eager tag={sampleTag} />
              <div className="hero-card">
                <span className="hero-card-label">{t.sharing(3)}</span>
                <strong>
                  {rupee(ROOMS[1].rent)}
                  <small>{t.perMonth}</small>
                </strong>
                <span className="hero-card-note">
                  {t.meals.b}, {t.meals.l.toLowerCase()} & {t.meals.d.toLowerCase()}
                </span>
              </div>
            </div>
          </div>

          <div className="wrap">
            <ul className="stats">
              {t.stats.map((s) => (
                <li key={s.small}>
                  <strong>{s.big}</strong>
                  <span>{s.small}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Sticky women/men switch: everything below follows it ---------- */}
        <div className="who-bar">
          <div className="wrap who-bar-inner">
            <span className="who-bar-label">{t.showingFor}</span>
            <WhoSwitch />
          </div>
        </div>

        {/* ---------- Branches ---------- */}
        <section id="branches" className="section">
          <div className="wrap">
            <div className="section-head">
              <h2>{t.branchesTitle[who]}</h2>
              <p>{t.branchesNote}</p>
            </div>
            <div className="branches-layout">
              <ul className="branches">
                {branches.map((b) => {
                  const on = b.code === mapBranch.code
                  return (
                    <li key={b.code} className={`branch ${on ? 'is-on' : ''}`}>
                      <button type="button" className="branch-main" onClick={() => setMapCode(b.code)} aria-pressed={on}>
                        <span className="branch-code">{b.code}</span>
                        <span className="branch-body">
                          <span className="branch-addr">{addr(b)}</span>
                          {b.rating && (
                            <span className="branch-rating">
                              <Star size={15} aria-hidden="true" /> {t.onGoogle(b.rating, b.reviews)}
                            </span>
                          )}
                          {b.todo && DEMO && <em className="sample-inline">{t.addrTodo}</em>}
                          {on && <span className="branch-on">{t.selected}</span>}
                        </span>
                      </button>
                      <div className="branch-actions">
                        <a href={`tel:${PHONE_TEL}`}>
                          <Phone size={18} aria-hidden="true" /> {t.call}
                        </a>
                        <a href={mapLink(b.map)} target="_blank" rel="noopener noreferrer">
                          <Navigation size={18} aria-hidden="true" /> {t.directions}
                        </a>
                      </div>
                    </li>
                  )
                })}
              </ul>
              <div className="map">
                <iframe
                  key={mapBranch.code}
                  title={`${NAME} ${mapBranch.code}`}
                  src={mapEmbed(mapBranch.map)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <span className="map-code">{mapBranch.code}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Rooms ---------- */}
        <section id="rooms" className="section section-warm">
          <div className="wrap">
            <div className="section-head">
              <h2>{t.roomsTitle}</h2>
              <p>{t.roomsNote}</p>
            </div>
            <ul className="rooms">
              {ROOMS.map((r) => (
                <li key={r.id} className={`room ${r.popular ? 'is-popular' : ''}`}>
                  {r.popular && <span className="room-badge">{t.popular}</span>}
                  <div className="room-beds" aria-hidden="true">
                    {Array.from({ length: r.beds }, (_, i) => (
                      <BedSingle key={i} size={28} />
                    ))}
                  </div>
                  <h3>{t.sharing(r.beds)}</h3>
                  <p className="room-price">
                    {rupee(r.rent)}
                    <span>{t.perMonth}</span>
                    {DEMO && <em className="sample-inline">{t.sample}</em>}
                  </p>
                  <ul className="room-list">
                    {t.roomIncludes.map((x) => (
                      <li key={x}>
                        <Check size={18} strokeWidth={3} aria-hidden="true" /> {x}
                      </li>
                    ))}
                  </ul>
                  <a className="btn btn-room" href={whatsappLink(t.waRoom(who, r.beds))} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon size={20} /> {t.askRoom}
                  </a>
                </li>
              ))}
            </ul>
            <p className="fine">{t.advance(ADVANCE_MONTHS)}</p>
          </div>
        </section>

        {/* ---------- Food ---------- */}
        <section id="food" className="section">
          <div className="wrap">
            <div className="section-head">
              <h2>{t.foodTitle}</h2>
              <p>{t.foodNote}</p>
            </div>
            <div className="days" role="tablist" aria-label={t.foodTitle}>
              {t.days.map((d, i) => (
                <button
                  key={d}
                  type="button"
                  role="tab"
                  aria-selected={day === i}
                  className={`day ${day === i ? 'is-on' : ''} ${MENU[i].nv ? 'is-nv' : ''}`}
                  onClick={() => setDay(i)}
                >
                  <span className="day-long">{d}</span>
                  <span className="day-short" aria-hidden="true">
                    {t.daysShort[i]}
                  </span>
                  {i === todayIndex() && <span className="day-today">{t.today}</span>}
                </button>
              ))}
            </div>
            <div className="menu-card" role="tabpanel">
              <div className="menu-card-head">
                <h3>{t.daysLong[day]}</h3>
                {menuDay.nv ? (
                  <span className="pill pill-nv">
                    <Drumstick size={18} aria-hidden="true" /> {t.nonVeg}
                  </span>
                ) : (
                  <span className="pill pill-veg">
                    <Leaf size={18} aria-hidden="true" /> {t.vegOnly}
                  </span>
                )}
                {DEMO && <em className="sample-inline">{t.sample}</em>}
              </div>
              <div className="meals">
                {['b', 'l', 'd'].map((m) => (
                  <div key={m} className="meal">
                    <p className="meal-name">{t.meals[m]}</p>
                    <p className="meal-time">
                      <Clock size={16} aria-hidden="true" /> {t.mealTimes[m]}
                    </p>
                    <ul>
                      {menuDay[m].map((k) => (
                        <li key={k}>{dish[k]}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <ul className="promise">
              {t.foodPromise.map((p) => (
                <li key={p}>
                  <Check size={20} strokeWidth={3} aria-hidden="true" /> {p}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Facilities ---------- */}
        <section id="facilities" className="section section-warm">
          <div className="wrap">
            <div className="section-head">
              <h2>{t.facilitiesTitle}</h2>
            </div>
            <ul className="facilities">
              {FACILITIES.map((f) => {
                const Icon = FAC_ICON[f.icon]
                return (
                  <li key={f.id}>
                    <span className="fac-icon">
                      <Icon size={28} aria-hidden="true" />
                    </span>
                    {t.facilities[f.id]}
                  </li>
                )
              })}
            </ul>
            <h3 className="sub-title">{t.galleryTitle}</h3>
            <div className="gallery">
              {PHOTOS.gallery.map((g) => (
                <Photo key={g.key} src={g.src} label={t.gallery[g.key]} tag={sampleTag} />
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Parents ---------- */}
        <section className="section section-dark">
          <div className="wrap parents">
            <div>
              <ShieldCheck size={48} aria-hidden="true" className="parents-icon" />
              <h2>{t.parentsTitle}</h2>
              <p className="parents-lead">{t.parentsText[who]}</p>
              <ul className="parent-points">
                {t.parents[who].map((p) => (
                  <li key={p.t}>
                    <h3>{p.t}</h3>
                    <p>{p.d}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rules">
              <h3>
                {t.rulesTitle}: {t.whoName[who]}
              </h3>
              <ul>
                {t.rules[who].map((r, i) => (
                  <li key={i}>
                    <Check aria-hidden="true" strokeWidth={2.5} />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- Nearby ---------- */}
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <h2>{t.nearbyTitle}</h2>
            </div>
            <div className="nearby">
              {['work', 'study', 'daily'].map((kind) => {
                const Icon = KIND_ICON[kind]
                return (
                  <div key={kind} className="nearby-col">
                    <h3>
                      <Icon size={22} aria-hidden="true" /> {t.nearbyKinds[kind]}
                    </h3>
                    <ul>
                      {NEARBY.filter((n) => n.kind === kind).map((n) => (
                        <li key={n.name} lang="en">
                          <MapPin size={16} aria-hidden="true" /> {n.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ---------- Visit form ---------- */}
        <section id="visit" className="section section-warm">
          <div className="wrap visit">
            <div className="visit-text">
              <h2>{t.formTitle}</h2>
              <p>{t.formText}</p>
              <a className="big-phone" href={`tel:${PHONE_TEL}`}>
                <Phone size={30} aria-hidden="true" /> {PHONE_DISPLAY}
              </a>
              <p className="visit-time">
                <Clock size={18} aria-hidden="true" /> {t.timings}
              </p>
            </div>
            <form className="form" onSubmit={sendForm} noValidate>
              <label className="field">
                <span>{t.fName}</span>
                <input
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  aria-invalid={formError}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value })
                    setFormError(false)
                  }}
                />
                {formError && <em className="field-error">{t.fNeedName}</em>}
              </label>

              <fieldset className="field">
                <legend>{t.fHostel}</legend>
                <WhoSwitch className="who-switch-form" />
              </fieldset>

              <label className="field">
                <span>{t.fBranch}</span>
                <select value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })}>
                  <option value="">{t.fAnyBranch}</option>
                  {branches.map((b) => (
                    <option key={b.code} value={b.code}>
                      {b.code}
                    </option>
                  ))}
                </select>
              </label>

              <fieldset className="field">
                <legend>{t.fFor}</legend>
                <div className="seg">
                  {t.fForOpts.map((o, i) => (
                    <button type="button" key={o} className={form.as === i ? 'is-on' : ''} aria-pressed={form.as === i} onClick={() => setForm({ ...form, as: i })}>
                      {o}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="field">
                <legend>{t.fRoom}</legend>
                <div className="seg">
                  {ROOMS.map((r, i) => (
                    <button type="button" key={r.id} className={form.room === i ? 'is-on' : ''} aria-pressed={form.room === i} onClick={() => setForm({ ...form, room: i })}>
                      {t.sharing(r.beds)}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="field">
                <legend>{t.fWhen}</legend>
                <div className="seg">
                  {t.fWhenOpts.map((o, i) => (
                    <button type="button" key={o} className={form.when === i ? 'is-on' : ''} aria-pressed={form.when === i} onClick={() => setForm({ ...form, when: i })}>
                      {o}
                    </button>
                  ))}
                </div>
              </fieldset>

              <button type="submit" className="btn btn-wa btn-block">
                <Send size={20} aria-hidden="true" /> {t.fSend}
              </button>
            </form>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="section">
          <div className="wrap faq-wrap">
            <div className="section-head">
              <h2>{t.faqTitle}</h2>
            </div>
            <div className="faq">
              {t.faq.map((f) => (
                <details key={f.q}>
                  <summary>
                    {f.q}
                    <ChevronDown size={22} aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <span className="logo-mark">
              <Lotus size={30} />
            </span>
            <div>
              <strong>{NAME}</strong>
              <p>{t.footerNote}</p>
            </div>
          </div>
          <a className="footer-phone" href={`tel:${PHONE_TEL}`}>
            <Phone size={20} aria-hidden="true" /> {PHONE_DISPLAY}
          </a>
        </div>
      </footer>

      <div className="mobile-bar">
        <a className="mb-call" href={`tel:${PHONE_TEL}`}>
          <Phone size={22} aria-hidden="true" /> {t.call}
        </a>
        <a className="mb-wa" href={whatsappLink(t.waRoom(who, ROOMS.find((r) => r.popular).beds))} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={22} /> {t.whatsapp}
        </a>
      </div>
    </>
  )
}
