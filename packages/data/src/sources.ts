import path from 'node:path';
import { monthsUpTo, ONTIME_LAST, paths, T100_LAST, T100_YEARS, type YearMonth } from './config.ts';

const FAA = 'https://www.faa.gov/airports/planning_capacity';
const PROFILES = 'https://www.faa.gov/sites/faa.gov/files/airports/planning_capacity/profiles';
const OURAIRPORTS = 'https://davidmegginson.github.io/ourairports-data';
const ONTIME =
  'https://transtats.bts.gov/PREZIP/On_Time_Reporting_Carrier_On_Time_Performance_1987_present';

export const T100_FORM_URL =
  'https://www.transtats.bts.gov/DL_SelectFields.aspx?gnoyr_VQ=FMG&QO_fu146_anzr=Nv4%20Pn44vr45';
export const BTS_API_URL = 'https://data.transportation.gov/resource/r495-tyji.json';
const ARCGIS = 'https://services.arcgis.com/xOi1kZaI0eWDREZv/arcgis/rest/services';
export const NTAD_AIRPORTS_URL = `${ARCGIS}/NTAD_Aviation_Facilities/FeatureServer/0/query`;
export const NTAD_RUNWAYS_URL = `${ARCGIS}/Runways_View/FeatureServer/0/query`;

export interface DirectFile {
  file: string;
  url: string;
  zip?: boolean;
}

export const files = {
  t100: (year: number) => path.join(paths.raw, 't100', `t100_${year}.zip`),
  ontime: ({ year, month }: YearMonth) =>
    path.join(paths.raw, 'ontime', `ontime_${year}_${String(month).padStart(2, '0')}.zip`),
  npias: path.join(paths.raw, 'faa', 'NPIAS-2027-2031-App-A.xlsx'),
  enplanements: path.join(paths.raw, 'faa', 'arp-cy2025-all-enplanements.xlsx'),
  ourAirports: path.join(paths.raw, 'ourairports', 'airports.csv'),
  btsSummary: path.join(paths.raw, 'api', 'bts_airport_summary.json'),
  ntadAirports: path.join(paths.raw, 'api', 'ntad_airports.json'),
  ntadRunways: path.join(paths.raw, 'api', 'ntad_runways.json'),
};

export const urls = {
  npias: `${FAA}/npias/2027/NPIAS-2027-2031-App-A.xlsx`,
  enplanements: `${FAA}/passenger_allcargo_stats/passenger/arp-cy2025-all-enplanements.xlsx`,
  ourAirports: `${OURAIRPORTS}/airports.csv`,
  /** The month in the file name has no leading zero. */
  ontime: ({ year, month }: YearMonth) => `${ONTIME}_${year}_${month}.zip`,
  profile: (name: string) => `${PROFILES}/${name}.pdf`,
};

export const t100Years: readonly number[] = T100_YEARS;
export const t100Months = monthsUpTo(T100_LAST);
export const ontimeMonths = monthsUpTo(ONTIME_LAST);

export const smallFiles: DirectFile[] = [
  { file: files.npias, url: urls.npias },
  { file: files.enplanements, url: urls.enplanements },
  { file: files.ourAirports, url: urls.ourAirports },
];

/** Newest first, so an interrupted download still leaves the most useful months. */
export const ontimeFiles: DirectFile[] = ontimeMonths
  .map((m) => ({ file: files.ontime(m), url: urls.ontime(m), zip: true }))
  .reverse();
