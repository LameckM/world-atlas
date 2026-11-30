export type AfricanRegionId =
  | 'north'
  | 'west'
  | 'central'
  | 'east'
  | 'south'

export interface Country {
  /** ISO 3166-1 alpha-3 code, used as the stable country ID. */
  id: string
  name: string
  officialName: string
  capital: string
  /** Clarifies countries with multiple or commonly confused capitals. */
  capitalNote?: string
  iso2: string
  iso3: string
  region: AfricanRegionId
  /** Accepted alternative names for search and recall checking. */
  aliases: string[]
}

export interface CountryRegion {
  id: AfricanRegionId
  name: string
  description: string
  countryCount: number
}
