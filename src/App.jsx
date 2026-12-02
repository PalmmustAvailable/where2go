import React, { createContext, useContext, useMemo, useState } from 'react'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Bookmark, Check, ChevronDown,
  Clock3, Globe2, Instagram, Mail, Menu, Search, Send, X
} from 'lucide-react'
import { copy, stories, trends } from './data'

const LanguageContext = createContext(null)
const useLanguage = () => useContext(LanguageContext)

function LanguageToggle() {
  const { lang, setLang } = useLanguage()
  return <div className="language-toggle" aria-label="Choose language">
    <button className={lang === 'th' ? 'active' : ''} onClick={() => setLang('th')} aria-pressed={lang === 'th'}>TH</button>
    <span />
    <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')} aria-pressed={lang === 'en'}>EN</button>
  </div>
}

function Header() {
  const { lang, t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navIds = ['destinations', 'events', 'hidden', 'alerts', 'food']
  return <>
    <header className="site-header">
      <a className="brand" href="#" aria-label="Elsewhere Thailand home">
        <span className="brand-mark">e<span>.</span></span>
        <span className="brand-copy"><strong>{t.brand}</strong><small>{t.descriptor}</small></span>
      </a>
      <nav className={`main-nav ${menuOpen ? 'open' : ''}`}>
        {t.nav.map((item, i) => <a key={navIds[i]} href={i === 3 ? '#alerts' : '#latest'} onClick={() => setMenuOpen(false)}>{item}</a>)}
      </nav>
      <div className="header-actions">
        <button className="icon-button search-trigger" onClick={() => setSearchOpen(v => !v)} aria-label="Toggle search"><Search size={19}/></button>
        <LanguageToggle />
        <a className="subscribe-link" href="#newsletter">{t.subscribe}<ArrowUpRight size={15}/></a>
        <button className="icon-button mobile-menu" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>
    {searchOpen && <div className="search-panel">
      <Search size={19}/><input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder={t.search}/>
      {query && <button className="icon-button" onClick={() => setQuery('')} aria-label="Clear search"><X size={17}/></button>}
      <button className="search-close" onClick={() => setSearchOpen(false)}>Close</button>
    </div>}
  </>
}

function Hero() {
  const { t, lang } = useLanguage()
  const [active, setActive] = useState(0)
  const heroImages = [
    'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1800&q=90',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=90',
    'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1800&q=90'
  ]
  return <section className="hero-section">
    <div className="section-kicker"><span className="kicker-line"/>{t.eyebrow}<span className="kicker-dot"/></div>
    <div className="hero-grid">
      <article className="hero-feature" style={{ backgroundImage: `url(${heroImages[active]})` }}>
        <div className="hero-shade"/>
        <div className="hero-content">
          <span className="eyebrow-pill"><span className="live-dot"/>{t.breaking}</span>
          <h1>{t.heroTitle}</h1>
          <p>{t.heroText}</p>
          <a className="button button-coral" href="#latest">{t.readStory}<ArrowUpRight size={17}/></a>
        </div>
        <div className="hero-bottom"><span>01 / 03</span><div className="hero-dots">{heroImages.map((_, i) => <button key={i} className={active === i ? 'selected' : ''} onClick={() => setActive(i)} aria-label={`Show feature ${i + 1}`}/>)}</div></div>
      </article>
      <div className="trend-column">
        <div className="trend-heading"><span>{t.trending}</span><span className="trend-rule"/></div>
        {trends.map((item, i) => <a className={`trend-card trend-${i + 1}`} href="#latest" key={item.id}>
          <img src={item.image} alt="" />
          <div className="trend-overlay"/>
          <div className="trend-copy"><span>{item.tag[lang]}</span><h3>{item.title[lang]}</h3></div>
          <span className="trend-arrow"><ArrowUpRight size={18}/></span>
        </a>)}
      </div>
    </div>
  </section>
}

function Filters({ selected, setSelected }) {
  const { t } = useLanguage()
  return <div className="filter-row" role="group" aria-label="Filter stories by region">
    {t.filters.map((filter, i) => {
      const value = ['All', 'North', 'South', 'Isan', 'Bangkok', 'Festivals'][i]
      return <button key={value} className={`filter-pill ${selected === value ? 'selected' : ''}`} onClick={() => setSelected(value)}>{filter}{selected === value && <span className="filter-count">{i === 0 ? '06' : '•'}</span>}</button>
    })}
  </div>
}

function StoryCard({ story, saved, onSave }) {
  const { lang, t } = useLanguage()
  return <article className="story-card">
    <a className="story-image" href="#newsletter"><img src={story.image} alt={story.title[lang]}/><span className="category-badge">{story.category[lang]}</span></a>
    <div className="story-body">
      <div className="story-meta"><span>{story.date}</span><span className="meta-dot"/> <span><Clock3 size={13}/>{story.read} {t.minRead}</span></div>
      <div className="story-title-row"><h3><a href="#newsletter">{story.title[lang]}</a></h3><button className={`bookmark-button ${saved ? 'saved' : ''}`} onClick={onSave} aria-label={saved ? t.saved : t.save} title={saved ? t.saved : t.save}>{saved ? <Check size={17}/> : <Bookmark size={17}/>}</button></div>
      <p>{story.excerpt[lang]}</p>
      <a className="text-link" href="#newsletter">{t.readStory}<ArrowUpRight size={14}/></a>
    </div>
  </article>
}

function Latest() {
  const { t, lang } = useLanguage()
  const [selected, setSelected] = useState('All')
  const [saved, setSaved] = useState([])
  const [search, setSearch] = useState('')
  const filtered = useMemo(() => stories.filter(s => {
    const regionMatch = selected === 'All' || s.region === selected
    const q = search.toLowerCase()
    const text = `${s.title.en} ${s.title.th} ${s.excerpt.en} ${s.excerpt.th}`.toLowerCase()
    return regionMatch && (!q || text.includes(q))
  }), [selected, search])
  return <section className="latest-section" id="latest">
    <div className="section-heading">
      <div><div className="section-kicker"><span className="kicker-line"/>{t.dateLabel} · 02 DEC 2026</div><h2>{t.latest}<span className="heading-period">.</span></h2></div>
      <label className="inline-search"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder={t.search}/></label>
    </div>
    <Filters selected={selected} setSelected={setSelected}/>
    {filtered.length ? <div className="story-grid">{filtered.map(story => <StoryCard key={story.id} story={story} saved={saved.includes(story.id)} onSave={() => setSaved(prev => prev.includes(story.id) ? prev.filter(id => id !== story.id) : [...prev, story.id])}/>)}</div> : <div className="empty-state">{t.searchEmpty}</div>}
    <div className="view-all-wrap"><button className="button button-outline" onClick={() => { setSelected('All'); setSearch('') }}>{t.viewAll}<ArrowRight size={16}/></button></div>
  </section>
}

function Alerts() {
  const { t } = useLanguage()
  const [visible, setVisible] = useState(true)
  if (!visible) return null
  return <section className="alert-banner" id="alerts">
    <div className="alert-icon"><Globe2 size={19}/></div>
    <div className="alert-label">{t.alertsTitle}</div><p>{t.alert}</p>
    <a href="#latest">{t.alertLink}<ArrowUpRight size={14}/></a>
    <button className="alert-close" onClick={() => setVisible(false)} aria-label="Dismiss alert"><X size={17}/></button>
  </section>
}

function Newsletter() {
  const { t } = useLanguage()
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)
  function submit(e) {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setMessage(t.emailInvalid); setSuccess(false); return }
    setMessage(t.emailSuccess); setSuccess(true); setEmail('')
  }
  return <section className="newsletter" id="newsletter">
    <div className="newsletter-art"><span className="art-circle art-one"/><span className="art-circle art-two"/><span className="art-word">ELSE<br/>WHERE</span><ArrowDownRight className="art-arrow" size={58}/></div>
    <div className="newsletter-content"><span className="section-kicker">A NOTE FROM ELSEWHERE</span><h2>{t.newsletterTitle}</h2><p>{t.newsletterText}</p>
      <form onSubmit={submit} className="newsletter-form"><div className="email-field"><Mail size={17}/><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder={t.email} aria-label={t.email}/></div><button className="button button-dark" type="submit">{t.join}<Send size={15}/></button></form>
      {message && <div className={`form-message ${success ? 'success' : ''}`}>{message}</div>}
    </div>
  </section>
}

function Footer() {
  const { t } = useLanguage()
  const headings = [t.explore, t.about, t.follow, t.legal]
  return <footer className="footer">
    <div className="footer-top"><a className="brand footer-brand" href="#"><span className="brand-mark">e<span>.</span></span><span className="brand-copy"><strong>{t.brand}</strong><small>{t.descriptor}</small></span></a><p>{t.footerText}</p><a className="back-top" href="#">BACK TO TOP <ArrowUpRight size={14}/></a></div>
    <div className="footer-links">{headings.map((heading, i) => <div key={heading}><h4>{heading}</h4>{t.footerLinks[i].map(link => <a href="#latest" key={link}>{link}</a>)}</div>)}</div>
    <div className="footer-bottom"><span>© 2026 ELSEWHERE THAILAND</span><span>INDEPENDENTLY CURATED · BANGKOK, THAILAND</span><a href="https://www.instagram.com/" aria-label="Instagram"><Instagram size={16}/></a></div>
  </footer>
}

function App() {
  const [lang, setLang] = useState('en')
  const t = copy[lang]
  return <LanguageContext.Provider value={{ lang, setLang, t }}>
    <div className={`app ${lang === 'th' ? 'thai' : ''}`}>
      <Header/>
      <main><Hero/><Alerts/><Latest/><Newsletter/></main>
      <Footer/>
    </div>
  </LanguageContext.Provider>
}

export default App
