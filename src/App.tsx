import { useState } from 'react'
import { AFRICA_COUNTRIES, AFRICA_REGIONS } from './data/africa'
import AfricaMap from './features/explore/AfricaMap'
import LearnPage from './features/learning/LearnPage'
import type { Country } from './types/country'
import './App.css'

type Page = 'Overview' | 'Explore' | 'Learn' | 'Recall' | 'Challenges' | 'Progress'
const pages: { name: Page; icon: string }[] = [
  { name: 'Overview', icon: '⌂' }, { name: 'Explore', icon: '◎' }, { name: 'Learn', icon: '▤' },
  { name: 'Recall', icon: '↗' }, { name: 'Challenges', icon: '◇' }, { name: 'Progress', icon: '▥' },
]
const regions = AFRICA_REGIONS.map(region => ({
  name: region.name,
  count: region.countryCount,
  detail: region.description,
  tone: region.id === 'north' ? 'sand' : region.id === 'west' ? 'blue' : region.id === 'central' ? 'green' : region.id === 'east' ? 'violet' : 'orange',
  letter: region.name[0],
}))

function App() {
  const [page, setPage] = useState<Page>('Overview')
  const [filter, setFilter] = useState('All regions')
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null)
  const [learnRegion, setLearnRegion] = useState<import('./types/country').AfricanRegionId | null>(null)
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => setPage('Overview')} type="button">
          <span className="brand-mark">W</span><span className="brand-copy"><strong>world atlas</strong><small>LEARN THE WORLD</small></span>
        </button>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          {pages.map(item => <button key={item.name} type="button" onClick={() => setPage(item.name)} className={`nav-item ${page === item.name ? 'active' : ''}`}><span className="nav-icon">{item.icon}</span>{item.name}{item.name === 'Challenges' && <span className="nav-soon">SOON</span>}</button>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="streak-card"><span className="streak-icon">✦</span><div><strong>Your journey</strong><p>One country at a time.</p></div></div>
          <div className="profile-row"><div className="avatar">WA</div><div><strong>Explorer</strong><small>Learning account</small></div><span className="profile-dots">···</span></div>
        </div>
      </aside>
      <main className="main-content">
        <header className="topbar"><div className="breadcrumb"><span>Workspace</span><b>/</b><strong>{page}</strong></div><div className="topbar-right"><i className="status-dot" /> YOUR PERSONAL ATLAS <button className="help-button" type="button" aria-label="Help">?</button></div></header>
        <div className="page-wrap">
          {page === 'Learn' ? (
            <LearnPage initialRegion={learnRegion} />
          ) : page === 'Explore' ? (
            <section className="explore-page">
              <div className="explore-heading">
                <div><span className="section-kicker">CONTINENT 01 · 54 COUNTRIES</span><h1>Explore <em>Africa.</em></h1><p className="welcome-copy">Select any country on the map to discover its capital and learn where it belongs.</p></div>
                <button className="back-button" type="button" onClick={() => setPage('Overview')}>← Overview</button>
              </div>
              <div className="explore-layout">
                <div className="explore-map-column">
                  <div className="map-title-row"><div><span className="panel-overline">INTERACTIVE ATLAS</span><h2>Countries of Africa</h2></div><span className="map-count">54 COUNTRIES</span></div>
                  <AfricaMap selectedCountryId={selectedCountry?.id ?? null} onSelectCountry={setSelectedCountry} />
                </div>
                <aside className="country-detail">
                  {selectedCountry ? (
                    <>
                      <span className="panel-overline">COUNTRY PROFILE</span>
                      <div className="country-code">{selectedCountry.iso2}</div>
                      <h2>{selectedCountry.name}</h2>
                      <p className="country-official">{selectedCountry.officialName}</p>
                      <div className="detail-divider" />
                      <div className="detail-field"><span>CAPITAL CITY</span><strong>{selectedCountry.capital}</strong></div>
                      <div className="detail-field"><span>REGION</span><strong>{AFRICA_REGIONS.find(region => region.id === selectedCountry.region)?.name}</strong></div>
                      {selectedCountry.capitalNote && <p className="capital-note">{selectedCountry.capitalNote}</p>}
                      <button className="clear-selection" type="button" onClick={() => setSelectedCountry(null)}>Clear selection</button>
                    </>
                  ) : (
                    <div className="country-empty"><span className="empty-globe">◎</span><h3>Choose a country</h3><p>Click any country on the map to reveal its name, capital and region.</p><span className="empty-count">54 COUNTRIES TO DISCOVER</span></div>
                  )}
                </aside>
              </div>
              <div className="explore-footnote">Map boundaries are simplified for learning and may not represent every territorial dispute.</div>
            </section>
          ) : (
          <>
          <section className="welcome-row">
            <div><div className="eyebrow"><i /> YOUR GEOGRAPHY JOURNEY</div><h1>Explore the world.<br /><em>Remember every country.</em></h1><p className="welcome-copy">Build your world knowledge, one region at a time. Start with the continent closest to home.</p></div>
            <div className="world-stamp"><div className="stamp-ring"><span>195</span><small>COUNTRIES</small><i>✳</i></div></div>
          </section>
          <section>
            <div className="section-heading"><div><span className="section-kicker">YOUR FIRST CONTINENT</span><h2>Africa <span className="heading-count">/ {AFRICA_COUNTRIES.length} countries</span></h2></div><span className="active-pill"><i /> ACTIVE REGION</span></div>
            <div className="africa-panel">
              <div className="africa-copy"><span className="panel-overline">CONTINENT 01</span><h3>Start with<br />what's around you.</h3><p>From the Mediterranean coast to the Cape of Good Hope, get to know all {AFRICA_COUNTRIES.length} countries of Africa.</p><button className="primary-button" type="button" onClick={() => setPage('Explore')}>Explore Africa <span>↗</span></button></div>
              <div className="africa-art" aria-label="Stylised map illustration of Africa"><div className="map-orbit orbit-one" /><div className="map-orbit orbit-two" />
                <svg viewBox="0 0 300 340" role="img" aria-label="Abstract silhouette of Africa"><defs><linearGradient id="land" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#d6bd8a" /><stop offset="100%" stopColor="#8f9b73" /></linearGradient></defs><path d="M91 18 126 10 157 25 179 21 196 43 222 49 235 75 260 90 250 117 268 141 246 164 239 193 217 207 210 239 191 257 182 286 161 320 144 305 137 279 119 256 108 227 88 205 76 177 58 160 48 131 34 110 45 84 54 57 73 39Z" fill="url(#land)" /><path d="m196 43 16-15 23 9 10 22-13 16-20-8Z" fill="#b7a77e" /><path d="m76 177 33 5 21 23 20 29-14 24-28-20-20-28Z" fill="#738b75" /><path d="m161 320 20-34 17-16 12 19-15 31Z" fill="#b8a47b" /><g fill="#e8dfc8"><circle cx="110" cy="95" r="3"/><circle cx="161" cy="143" r="3"/><circle cx="132" cy="188" r="3"/><circle cx="190" cy="210" r="3"/><circle cx="107" cy="230" r="3"/></g></svg>
                <span className="map-caption">AFRICA · 01</span>
              </div>
              <div className="panel-footer"><span><i className="tiny-dot" /> READY TO EXPLORE</span><span>{AFRICA_COUNTRIES.length} COUNTRIES <b>·</b> {AFRICA_REGIONS.length} REGIONS</span></div>
            </div>
          </section>
          <section className="regions-section">
            <div className="section-heading region-heading"><div><span className="section-kicker">BREAK IT DOWN</span><h2>Explore by region</h2></div><label className="region-filter"><span className="sr-only">Filter regions</span><select value={filter} onChange={e => setFilter(e.target.value)}><option>All regions</option>{regions.map(r => <option key={r.name}>{r.name}</option>)}</select></label></div>
            <div className="region-grid">{regions.filter(r => filter === 'All regions' || r.name === filter).map(r => <button className="region-card" key={r.name} type="button" onClick={() => { setLearnRegion(AFRICA_REGIONS.find(region => region.name === r.name)?.id ?? null); setPage('Learn') }}><span className={`region-symbol ${r.tone}`}>{r.letter}</span><span className="region-info"><strong>{r.name}</strong><small>{r.detail}</small></span><span className="region-count"><strong>{r.count}</strong><small>COUNTRIES</small></span><span className="region-arrow">↗</span></button>)}</div>
          </section>
          <footer className="page-footer"><span>WORLD ATLAS <b>·</b> LEARN WITH CURIOSITY</span><span>THE WORLD IS YOURS TO KNOW <i>✳</i></span></footer>
          </>
          )}
        </div>
      </main>
    </div>
  )
}
export default App
