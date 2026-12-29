/**
 * Indian State and Union Territory codes used at positions 7–8 of a CIN.
 *
 * NOTE: No project-specific research files were supplied in this workspace.
 * These mappings are compiled from commonly cited secondary-source MCA /
 * ROC state-code references and are kept here so they are easy to review,
 * update, or replace.
 *
 * Historical / alternate aliases are preserved with `isAlias: true` and a
 * short `note` because a company's CIN normally remains unchanged after
 * state renaming, bifurcation, or code updates.
 */

export const STATE_CODES = {
  AN: { name: 'Andaman and Nicobar Islands', source: 'secondary' },
  AP: { name: 'Andhra Pradesh', source: 'secondary' },
  AR: { name: 'Arunachal Pradesh', source: 'secondary' },
  AS: { name: 'Assam', source: 'secondary' },
  BR: { name: 'Bihar', source: 'secondary' },
  CH: { name: 'Chandigarh', source: 'secondary' },
  CT: { name: 'Chhattisgarh', source: 'secondary' },
  CG: {
    name: 'Chhattisgarh',
    isAlias: true,
    note: 'Alternate/historical code for Chhattisgarh (commonly CT in MCA records)',
    source: 'secondary',
  },
  DD: {
    name: 'Daman and Diu',
    isAlias: true,
    note: 'Former standalone Union Territory; retained in historical CINs',
    source: 'secondary',
  },
  DL: { name: 'Delhi', source: 'secondary' },
  DN: {
    name: 'Dadra and Nagar Haveli',
    isAlias: true,
    note: 'Former standalone Union Territory; retained in historical CINs',
    source: 'secondary',
  },
  GA: { name: 'Goa', source: 'secondary' },
  GJ: { name: 'Gujarat', source: 'secondary' },
  HP: { name: 'Himachal Pradesh', source: 'secondary' },
  HR: { name: 'Haryana', source: 'secondary' },
  JH: { name: 'Jharkhand', source: 'secondary' },
  JK: { name: 'Jammu and Kashmir', source: 'secondary' },
  KA: { name: 'Karnataka', source: 'secondary' },
  KL: { name: 'Kerala', source: 'secondary' },
  LA: { name: 'Ladakh', source: 'secondary' },
  LD: { name: 'Lakshadweep', source: 'secondary' },
  MH: { name: 'Maharashtra', source: 'secondary' },
  ML: { name: 'Meghalaya', source: 'secondary' },
  MN: { name: 'Manipur', source: 'secondary' },
  MP: { name: 'Madhya Pradesh', source: 'secondary' },
  MZ: { name: 'Mizoram', source: 'secondary' },
  NL: { name: 'Nagaland', source: 'secondary' },
  OD: { name: 'Odisha', source: 'secondary' },
  OR: {
    name: 'Odisha',
    isAlias: true,
    note: 'Historical code for Orissa (updated to OD)',
    source: 'secondary',
  },
  PB: { name: 'Punjab', source: 'secondary' },
  PY: { name: 'Puducherry', source: 'secondary' },
  RJ: { name: 'Rajasthan', source: 'secondary' },
  SK: { name: 'Sikkim', source: 'secondary' },
  TG: {
    name: 'Telangana',
    isAlias: true,
    note: 'Alternate/historical code for Telangana (commonly TS)',
    source: 'secondary',
  },
  TN: { name: 'Tamil Nadu', source: 'secondary' },
  TR: { name: 'Tripura', source: 'secondary' },
  TS: { name: 'Telangana', source: 'secondary' },
  UK: {
    name: 'Uttarakhand',
    isAlias: true,
    note: 'Alternate code for Uttarakhand (commonly UT)',
    source: 'secondary',
  },
  UP: { name: 'Uttar Pradesh', source: 'secondary' },
  UR: {
    name: 'Uttarakhand',
    isAlias: true,
    note: 'Historical code for Uttaranchal/Uttarakhand',
    source: 'secondary',
  },
  UA: {
    name: 'Uttarakhand',
    isAlias: true,
    note: 'Historical code for Uttaranchal (renamed to Uttarakhand)',
    source: 'secondary',
  },
  UT: { name: 'Uttarakhand', source: 'secondary' },
  WB: { name: 'West Bengal', source: 'secondary' },
};

/**
 * Looks up a two-letter CIN state code.
 * Returns null when the code is not in the mapping table.
 */
export function getStateInfo(code) {
  if (!code) return null;
  return STATE_CODES[code.toUpperCase()] || null;
}
