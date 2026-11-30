import { useMemo, useState } from 'react'
import { AFRICA_COUNTRIES, AFRICA_REGIONS } from '../../data/africa'
import type { AfricanRegionId, Country } from '../../types/country'
import './LearnPage.css'

const STORAGE_KEY = 'world-atlas:africa-learned'

function flagEmoji(iso2: string) {
  return [...iso2.toUpperCase()].map(char => String.fromCodePoint(char.charCodeAt(0) + 127397)).join('')
}

function readLearned(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
  } catch {
    return []
  }
}

interface LearnPageProps {
  initialRegion?: AfricanRegionId | null
}

export default function LearnPage({ initialRegion = null }: LearnPageProps) {
  const [region, setRegion] = useState<AfricanRegionId | 'all'>(initialRegion ?? 'all')
  const [groupIndex, setGroupIndex] = useState(0)
  const [revealed, setRevealed] = useState<string[]>([])
  const [learned, setLearned] = useState<string[]>(readLearned)

  const countries = useMemo(
    () => AFRICA_COUNTRIES.filter(country => region === 'all' || country.region === region),
    [region],
  )
  const groups = useMemo(() => {
    const result: Country[][] = []
    for (let index = 0; index < countries.length; index += 5) result.push(countries.slice(index, index + 5))
    return result
  }, [countries])
  const currentGroup = groups[groupIndex] ?? []
  const learnedCount = countries.filter(country => learned.includes(country.id)).length

  function changeRegion(value: AfricanRegionId | 'all') {
    setRegion(value)
    setGroupIndex(0)
    setRevealed([])
  }

  function markLearned(countryId: string, isLearned: boolean) {
    const next = isLearned
      ? [...new Set([...learned, countryId])]
      : learned.filter(id => id !== countryId)
    setLearned(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Learning still works for this session if browser storage is unavailable.
    }
  }

  function toggleReveal(countryId: string) {
    setRevealed(current => current.includes(countryId)
      ? current.filter(id => id !== countryId)
      : [...current, countryId])
  }

  return (
    <section className="learn-page">
      <div className="learn-heading">
        <div><span className="section-kicker">ACTIVE LEARNING · AFRICA</span><h1>Learn <em>by region.</em></h1><p className="welcome-copy">Study five countries at a time. Try to name each flag before revealing its answer.</p></div>
        <div className="learn-progress"><strong>{learnedCount}<small> / {countries.length}</small></strong><span>MARKED LEARNED</span></div>
      </div>

      <div className="learn-region-tabs" aria-label="Choose a region">
        <button type="button" className={region === 'all' ? 'active' : ''} onClick={() => changeRegion('all')}>All Africa <span>54</span></button>
        {AFRICA_REGIONS.map(item => <button type="button" key={item.id} className={region === item.id ? 'active' : ''} onClick={() => changeRegion(item.id)}>{item.name.replace('ern Africa', '').replace('ern Africa', '')}<span>{item.countryCount}</span></button>)}
      </div>

      <div className="learn-session-bar">
        <div><span className="panel-overline">YOUR STUDY SESSION</span><strong>{region === 'all' ? 'Africa' : AFRICA_REGIONS.find(item => item.id === region)?.name}</strong></div>
        <div className="group-navigation"><button type="button" onClick={() => { setGroupIndex(index => Math.max(0, index - 1)); setRevealed([]) }} disabled={groupIndex === 0}>←</button><span>GROUP {groups.length ? groupIndex + 1 : 0} <i>/</i> {groups.length}</span><button type="button" onClick={() => { setGroupIndex(index => Math.min(groups.length - 1, index + 1)); setRevealed([]) }} disabled={groupIndex >= groups.length - 1}>→</button></div>
      </div>

      <div className="learn-card-grid">
        {currentGroup.map((country, index) => {
          const isRevealed = revealed.includes(country.id)
          const isLearned = learned.includes(country.id)
          return (
            <article className={`learn-card ${isRevealed ? 'revealed' : ''} ${isLearned ? 'is-learned' : ''}`} key={country.id}>
              <div className="learn-card-top"><span>COUNTRY {String(groupIndex * 5 + index + 1).padStart(2, '0')}</span>{isLearned && <span className="learned-tag">✓ LEARNED</span>}</div>
              <button type="button" className="flag-reveal" onClick={() => toggleReveal(country.id)} aria-expanded={isRevealed} aria-label={isRevealed ? `Hide answer for ${country.name}` : 'Reveal country answer'}>
                <span className="country-flag" aria-hidden="true">{flagEmoji(country.iso2)}</span>
                <span className="reveal-hint">{isRevealed ? 'HIDE ANSWER' : 'GUESS THE COUNTRY · REVEAL'}</span>
              </button>
              {isRevealed ? (
                <div className="learn-answer"><h3>{country.name}</h3><p>{country.capitalNote ? 'Capital' : 'Capital city'}: <strong>{country.capital}</strong></p><small>{AFRICA_REGIONS.find(item => item.id === country.region)?.name}</small></div>
              ) : (
                <div className="learn-prompt"><h3>Do you know it?</h3><p>Say the country name before revealing.</p></div>
              )}
              <div className="learn-card-actions">
                <button type="button" className={isLearned ? 'learned-button active' : 'learned-button'} disabled={!isRevealed} onClick={() => markLearned(country.id, !isLearned)}>{isLearned ? '✓ Learned' : 'I know this'}</button>
                <button type="button" className="reveal-button" onClick={() => toggleReveal(country.id)}>{isRevealed ? 'Hide' : 'Reveal'}</button>
              </div>
            </article>
          )
        })}
      </div>

      <div className="learn-bottom"><span>Progress is saved on this device.</span><button type="button" disabled={groupIndex >= groups.length - 1} onClick={() => { setGroupIndex(index => Math.min(groups.length - 1, index + 1)); setRevealed([]) }}>Next group <span>→</span></button></div>
    </section>
  )
}
