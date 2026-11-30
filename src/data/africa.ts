import type { Country, CountryRegion, AfricanRegionId } from '../types/country'

/**
 * Africa's 54 sovereign states.
 *
 * Regional grouping follows the five-region learning structure used by World
 * Atlas. Some geographic organisations classify a few border countries
 * differently; keep this project grouping consistent across the app.
 */
export const AFRICA_COUNTRIES: Country[] = [
  // Northern Africa — 6
  { id: 'DZA', name: 'Algeria', officialName: "People's Democratic Republic of Algeria", capital: 'Algiers', iso2: 'DZ', iso3: 'DZA', region: 'north', aliases: [] },
  { id: 'EGY', name: 'Egypt', officialName: 'Arab Republic of Egypt', capital: 'Cairo', iso2: 'EG', iso3: 'EGY', region: 'north', aliases: [] },
  { id: 'LBY', name: 'Libya', officialName: 'State of Libya', capital: 'Tripoli', iso2: 'LY', iso3: 'LBY', region: 'north', aliases: [] },
  { id: 'MAR', name: 'Morocco', officialName: 'Kingdom of Morocco', capital: 'Rabat', iso2: 'MA', iso3: 'MAR', region: 'north', aliases: [] },
  { id: 'SDN', name: 'Sudan', officialName: 'Republic of the Sudan', capital: 'Khartoum', iso2: 'SD', iso3: 'SDN', region: 'north', aliases: [] },
  { id: 'TUN', name: 'Tunisia', officialName: 'Tunisian Republic', capital: 'Tunis', iso2: 'TN', iso3: 'TUN', region: 'north', aliases: [] },

  // Western Africa — 16
  { id: 'BEN', name: 'Benin', officialName: 'Republic of Benin', capital: 'Porto-Novo', capitalNote: 'Official capital; Cotonou is the seat of government.', iso2: 'BJ', iso3: 'BEN', region: 'west', aliases: [] },
  { id: 'BFA', name: 'Burkina Faso', officialName: 'Burkina Faso', capital: 'Ouagadougou', iso2: 'BF', iso3: 'BFA', region: 'west', aliases: [] },
  { id: 'CPV', name: 'Cabo Verde', officialName: 'Republic of Cabo Verde', capital: 'Praia', iso2: 'CV', iso3: 'CPV', region: 'west', aliases: ['Cape Verde'] },
  { id: 'CIV', name: "Côte d'Ivoire", officialName: "Republic of Côte d'Ivoire", capital: 'Yamoussoukro', capitalNote: 'Official capital; Abidjan remains the principal economic centre and hosts many government functions.', iso2: 'CI', iso3: 'CIV', region: 'west', aliases: ['Ivory Coast', 'Cote d’Ivoire'] },
  { id: 'GMB', name: 'The Gambia', officialName: 'Republic of The Gambia', capital: 'Banjul', iso2: 'GM', iso3: 'GMB', region: 'west', aliases: ['Gambia'] },
  { id: 'GHA', name: 'Ghana', officialName: 'Republic of Ghana', capital: 'Accra', iso2: 'GH', iso3: 'GHA', region: 'west', aliases: [] },
  { id: 'GIN', name: 'Guinea', officialName: 'Republic of Guinea', capital: 'Conakry', iso2: 'GN', iso3: 'GIN', region: 'west', aliases: ['Guinea-Conakry'] },
  { id: 'GNB', name: 'Guinea-Bissau', officialName: 'Republic of Guinea-Bissau', capital: 'Bissau', iso2: 'GW', iso3: 'GNB', region: 'west', aliases: [] },
  { id: 'LBR', name: 'Liberia', officialName: 'Republic of Liberia', capital: 'Monrovia', iso2: 'LR', iso3: 'LBR', region: 'west', aliases: [] },
  { id: 'MLI', name: 'Mali', officialName: 'Republic of Mali', capital: 'Bamako', iso2: 'ML', iso3: 'MLI', region: 'west', aliases: [] },
  { id: 'MRT', name: 'Mauritania', officialName: 'Islamic Republic of Mauritania', capital: 'Nouakchott', iso2: 'MR', iso3: 'MRT', region: 'west', aliases: [] },
  { id: 'NER', name: 'Niger', officialName: 'Republic of the Niger', capital: 'Niamey', iso2: 'NE', iso3: 'NER', region: 'west', aliases: [] },
  { id: 'NGA', name: 'Nigeria', officialName: 'Federal Republic of Nigeria', capital: 'Abuja', iso2: 'NG', iso3: 'NGA', region: 'west', aliases: [] },
  { id: 'SEN', name: 'Senegal', officialName: 'Republic of Senegal', capital: 'Dakar', iso2: 'SN', iso3: 'SEN', region: 'west', aliases: [] },
  { id: 'SLE', name: 'Sierra Leone', officialName: 'Republic of Sierra Leone', capital: 'Freetown', iso2: 'SL', iso3: 'SLE', region: 'west', aliases: [] },
  { id: 'TGO', name: 'Togo', officialName: 'Togolese Republic', capital: 'Lomé', iso2: 'TG', iso3: 'TGO', region: 'west', aliases: ['Lome'] },

  // Central Africa — 9
  { id: 'AGO', name: 'Angola', officialName: 'Republic of Angola', capital: 'Luanda', iso2: 'AO', iso3: 'AGO', region: 'central', aliases: [] },
  { id: 'CMR', name: 'Cameroon', officialName: 'Republic of Cameroon', capital: 'Yaoundé', iso2: 'CM', iso3: 'CMR', region: 'central', aliases: ['Yaounde'] },
  { id: 'CAF', name: 'Central African Republic', officialName: 'Central African Republic', capital: 'Bangui', iso2: 'CF', iso3: 'CAF', region: 'central', aliases: ['CAR'] },
  { id: 'TCD', name: 'Chad', officialName: 'Republic of Chad', capital: "N'Djamena", iso2: 'TD', iso3: 'TCD', region: 'central', aliases: ['Ndjamena', "N'Djaména"] },
  { id: 'COG', name: 'Republic of the Congo', officialName: 'Republic of the Congo', capital: 'Brazzaville', iso2: 'CG', iso3: 'COG', region: 'central', aliases: ['Congo-Brazzaville', 'Congo Republic'] },
  { id: 'COD', name: 'Democratic Republic of the Congo', officialName: 'Democratic Republic of the Congo', capital: 'Kinshasa', iso2: 'CD', iso3: 'COD', region: 'central', aliases: ['DR Congo', 'DRC', 'Congo-Kinshasa'] },
  { id: 'GNQ', name: 'Equatorial Guinea', officialName: 'Republic of Equatorial Guinea', capital: 'Malabo', iso2: 'GQ', iso3: 'GNQ', region: 'central', aliases: [] },
  { id: 'GAB', name: 'Gabon', officialName: 'Gabonese Republic', capital: 'Libreville', iso2: 'GA', iso3: 'GAB', region: 'central', aliases: [] },
  { id: 'STP', name: 'São Tomé and Príncipe', officialName: 'Democratic Republic of São Tomé and Príncipe', capital: 'São Tomé', iso2: 'ST', iso3: 'STP', region: 'central', aliases: ['Sao Tome and Principe', 'Sao Tome'] },

  // Eastern Africa — 18
  { id: 'BDI', name: 'Burundi', officialName: 'Republic of Burundi', capital: 'Gitega', iso2: 'BI', iso3: 'BDI', region: 'east', aliases: [] },
  { id: 'COM', name: 'Comoros', officialName: 'Union of the Comoros', capital: 'Moroni', iso2: 'KM', iso3: 'COM', region: 'east', aliases: [] },
  { id: 'DJI', name: 'Djibouti', officialName: 'Republic of Djibouti', capital: 'Djibouti', iso2: 'DJ', iso3: 'DJI', region: 'east', aliases: [] },
  { id: 'ERI', name: 'Eritrea', officialName: 'State of Eritrea', capital: 'Asmara', iso2: 'ER', iso3: 'ERI', region: 'east', aliases: [] },
  { id: 'ETH', name: 'Ethiopia', officialName: 'Federal Democratic Republic of Ethiopia', capital: 'Addis Ababa', iso2: 'ET', iso3: 'ETH', region: 'east', aliases: [] },
  { id: 'KEN', name: 'Kenya', officialName: 'Republic of Kenya', capital: 'Nairobi', iso2: 'KE', iso3: 'KEN', region: 'east', aliases: [] },
  { id: 'MDG', name: 'Madagascar', officialName: 'Republic of Madagascar', capital: 'Antananarivo', iso2: 'MG', iso3: 'MDG', region: 'east', aliases: [] },
  { id: 'MWI', name: 'Malawi', officialName: 'Republic of Malawi', capital: 'Lilongwe', iso2: 'MW', iso3: 'MWI', region: 'east', aliases: [] },
  { id: 'MUS', name: 'Mauritius', officialName: 'Republic of Mauritius', capital: 'Port Louis', iso2: 'MU', iso3: 'MUS', region: 'east', aliases: [] },
  { id: 'MOZ', name: 'Mozambique', officialName: 'Republic of Mozambique', capital: 'Maputo', iso2: 'MZ', iso3: 'MOZ', region: 'east', aliases: [] },
  { id: 'RWA', name: 'Rwanda', officialName: 'Republic of Rwanda', capital: 'Kigali', iso2: 'RW', iso3: 'RWA', region: 'east', aliases: [] },
  { id: 'SYC', name: 'Seychelles', officialName: 'Republic of Seychelles', capital: 'Victoria', iso2: 'SC', iso3: 'SYC', region: 'east', aliases: [] },
  { id: 'SOM', name: 'Somalia', officialName: 'Federal Republic of Somalia', capital: 'Mogadishu', iso2: 'SO', iso3: 'SOM', region: 'east', aliases: [] },
  { id: 'SSD', name: 'South Sudan', officialName: 'Republic of South Sudan', capital: 'Juba', iso2: 'SS', iso3: 'SSD', region: 'east', aliases: [] },
  { id: 'TZA', name: 'Tanzania', officialName: 'United Republic of Tanzania', capital: 'Dodoma', iso2: 'TZ', iso3: 'TZA', region: 'east', aliases: [] },
  { id: 'UGA', name: 'Uganda', officialName: 'Republic of Uganda', capital: 'Kampala', iso2: 'UG', iso3: 'UGA', region: 'east', aliases: [] },
  { id: 'ZMB', name: 'Zambia', officialName: 'Republic of Zambia', capital: 'Lusaka', iso2: 'ZM', iso3: 'ZMB', region: 'east', aliases: [] },
  { id: 'ZWE', name: 'Zimbabwe', officialName: 'Republic of Zimbabwe', capital: 'Harare', iso2: 'ZW', iso3: 'ZWE', region: 'east', aliases: [] },

  // Southern Africa — 5
  { id: 'BWA', name: 'Botswana', officialName: 'Republic of Botswana', capital: 'Gaborone', iso2: 'BW', iso3: 'BWA', region: 'south', aliases: [] },
  { id: 'SWZ', name: 'Eswatini', officialName: 'Kingdom of Eswatini', capital: 'Mbabane', capitalNote: 'Administrative capital; Lobamba is the royal and legislative capital.', iso2: 'SZ', iso3: 'SWZ', region: 'south', aliases: ['Swaziland'] },
  { id: 'LSO', name: 'Lesotho', officialName: 'Kingdom of Lesotho', capital: 'Maseru', iso2: 'LS', iso3: 'LSO', region: 'south', aliases: [] },
  { id: 'NAM', name: 'Namibia', officialName: 'Republic of Namibia', capital: 'Windhoek', iso2: 'NA', iso3: 'NAM', region: 'south', aliases: [] },
  { id: 'ZAF', name: 'South Africa', officialName: 'Republic of South Africa', capital: 'Pretoria', capitalNote: 'Administrative capital; Cape Town is legislative and Bloemfontein is traditionally identified as the judicial capital.', iso2: 'ZA', iso3: 'ZAF', region: 'south', aliases: ['RSA'] },
]

const regionDetails: { id: AfricanRegionId; name: string; description: string }[] = [
  { id: 'north', name: 'Northern Africa', description: 'Mediterranean coast and Sahara' },
  { id: 'west', name: 'Western Africa', description: 'Atlantic coast and Sahel' },
  { id: 'central', name: 'Central Africa', description: 'Congo Basin and neighbouring countries' },
  { id: 'east', name: 'Eastern Africa', description: 'Horn, Great Lakes and Indian Ocean' },
  { id: 'south', name: 'Southern Africa', description: 'The southern end of the continent' },
]

export const AFRICA_REGIONS: CountryRegion[] = regionDetails.map(region => ({
  ...region,
  countryCount: AFRICA_COUNTRIES.filter(country => country.region === region.id).length,
}))

export const getAfricanCountriesByRegion = (region: AfricanRegionId): Country[] =>
  AFRICA_COUNTRIES.filter(country => country.region === region)

export const getAfricanCountry = (id: string): Country | undefined =>
  AFRICA_COUNTRIES.find(country => country.id === id.toUpperCase())
