/**
 * Three-letter company classification codes used at positions 13–15 of a CIN.
 *
 * NOTE: These are secondary-source reference mappings and not a confirmed,
 * exhaustive official MCA lookup table. Keep this file easy to update when
 * authoritative MCA definitions or project research files are available.
 */

export const COMPANY_TYPES = {
  PTC: {
    label: 'Private limited company',
    source: 'secondary',
  },
  PLC: {
    label: 'Public limited company',
    source: 'secondary',
  },
  OPC: {
    label: 'One Person Company',
    source: 'secondary',
  },
  NPL: {
    label: 'Not-for-profit / Section 8 company',
    source: 'secondary',
  },
  GOI: {
    label: 'Government of India company',
    source: 'secondary',
  },
  SGC: {
    label: 'State government company',
    source: 'secondary',
  },
  FTC: {
    label: 'Subsidiary of a foreign company',
    source: 'secondary',
  },
  ULL: {
    label: 'Public limited company with unlimited liability',
    source: 'secondary',
  },
  FLC: {
    label: 'Financial leasing company',
    source: 'secondary',
  },
};

/**
 * Looks up a three-letter CIN company classification code.
 * Returns null when the code is not in the mapping table.
 */
export function getCompanyTypeInfo(code) {
  if (!code) return null;
  return COMPANY_TYPES[code.toUpperCase()] || null;
}
