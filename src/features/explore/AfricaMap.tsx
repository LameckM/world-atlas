import { useEffect, useMemo, useState } from 'react'
import { geoMercator, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { Feature, FeatureCollection, Geometry } from 'geojson'
import type { GeometryCollection, Topology } from 'topojson-specification'
import worldAtlasUrl from 'world-atlas/countries-50m.json?url'
import { AFRICA_COUNTRIES } from '../../data/africa'
import type { Country } from '../../types/country'
import './AfricaMap.css'

type CountryFeature = Feature<Geometry, { name?: string }> & { id?: string | number }
type CountriesTopology = Topology<{ countries: GeometryCollection }>

const ISO_NUMERIC_TO_ALPHA3: Record<string, string> = {
  '012': 'DZA', '818': 'EGY', '434': 'LBY', '504': 'MAR', '729': 'SDN', '788': 'TUN',
  '204': 'BEN', '854': 'BFA', '132': 'CPV', '384': 'CIV', '270': 'GMB', '288': 'GHA',
  '324': 'GIN', '624': 'GNB', '430': 'LBR', '466': 'MLI', '478': 'MRT', '562': 'NER',
  '566': 'NGA', '686': 'SEN', '694': 'SLE', '768': 'TGO',
  '024': 'AGO', '120': 'CMR', '140': 'CAF', '148': 'TCD', '178': 'COG', '180': 'COD',
  '226': 'GNQ', '266': 'GAB', '678': 'STP',
  '108': 'BDI', '174': 'COM', '262': 'DJI', '232': 'ERI', '231': 'ETH', '404': 'KEN',
  '450': 'MDG', '454': 'MWI', '480': 'MUS', '508': 'MOZ', '646': 'RWA', '690': 'SYC',
  '706': 'SOM', '728': 'SSD', '834': 'TZA', '800': 'UGA', '894': 'ZMB', '716': 'ZWE',
  '072': 'BWA', '748': 'SWZ', '426': 'LSO', '516': 'NAM', '710': 'ZAF',
}

interface AfricaMapProps {
  selectedCountryId: string | null
  onSelectCountry: (country: Country) => void
}

export default function AfricaMap({ selectedCountryId, onSelectCountry }: AfricaMapProps) {
  const [countries, setCountries] = useState<CountryFeature[]>([])
  const [loadError, setLoadError] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch(worldAtlasUrl)
      .then(response => {
        if (!response.ok) throw new Error('Could not load map data')
        return response.json() as Promise<CountriesTopology>
      })
      .then(topology => {
        const collection = feature(topology, topology.objects.countries) as FeatureCollection<Geometry, { name?: string }>
        if (!cancelled) setCountries(collection.features as CountryFeature[])
      })
      .catch(() => {
        if (!cancelled) setLoadError(true)
      })
    return () => { cancelled = true }
  }, [])

  const countryById = useMemo(() => new Map(AFRICA_COUNTRIES.map(country => [country.id, country])), [])
  const paths = useMemo(() => {
    if (!countries.length) return []
    const africaFeatures = countries.flatMap(countryFeature => {
      const numericId = String(countryFeature.id ?? '').padStart(3, '0')
      const alpha3 = ISO_NUMERIC_TO_ALPHA3[numericId]
      const country = alpha3 ? countryById.get(alpha3) : undefined
      return country ? [{ feature: countryFeature, country }] : []
    })
    const collection: FeatureCollection<Geometry> = {
      type: 'FeatureCollection',
      features: africaFeatures.map(item => item.feature),
    }
    const projection = geoMercator().fitExtent([[16, 14], [684, 470]], collection)
    const pathGenerator = geoPath(projection)
    return africaFeatures.map(item => ({
      id: item.country.id,
      name: item.country.name,
      d: pathGenerator(item.feature) ?? '',
    }))
  }, [countries, countryById])

  if (loadError) return <div className="map-message" role="status">The map could not load. Check your connection and refresh the page.</div>
  if (!countries.length) return <div className="map-loading" role="status"><span className="map-spinner" /> Preparing Africa's map…</div>

  return (
    <div className="africa-map-wrap">
      <svg className="africa-map-svg" viewBox="0 0 700 490" role="group" aria-label="Interactive map of Africa. Select a country to see its capital.">
        {paths.map(country => (
          <path
            key={country.id}
            d={country.d}
            className={`map-country ${selectedCountryId === country.id ? 'selected' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={country.name}
            aria-pressed={selectedCountryId === country.id}
            onClick={() => {
              const selected = countryById.get(country.id)
              if (selected) onSelectCountry(selected)
            }}
            onKeyDown={event => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                const selected = countryById.get(country.id)
                if (selected) onSelectCountry(selected)
              }
            }}
          >
            <title>{country.name}</title>
          </path>
        ))}
      </svg>
      <div className="map-legend"><span><i className="legend-country" /> Select a country</span><span><i className="legend-selected" /> Selected</span></div>
    </div>
  )
}
