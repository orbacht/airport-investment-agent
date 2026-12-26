/**
 * Regions as the US Census Bureau defines them: https://www2.census.gov/geo/docs/maps-data/maps/reg_div.txt
 * New England and Mid-Atlantic (its Middle Atlantic) together are its Northeast region. Territories such as Puerto Rico are in none of them.
 */
export const REGIONS = {
  'New England': ['CT', 'MA', 'ME', 'NH', 'RI', 'VT'],
  'Mid-Atlantic': ['NJ', 'NY', 'PA'],
  Midwest: ['IA', 'IL', 'IN', 'KS', 'MI', 'MN', 'MO', 'ND', 'NE', 'OH', 'SD', 'WI'],
  South: ['AL', 'AR', 'DC', 'DE', 'FL', 'GA', 'KY', 'LA', 'MD', 'MS', 'NC', 'OK', 'SC', 'TN', 'TX', 'VA', 'WV'],
  West: ['AK', 'AZ', 'CA', 'CO', 'HI', 'ID', 'MT', 'NM', 'NV', 'OR', 'UT', 'WA', 'WY'],
} as const;
