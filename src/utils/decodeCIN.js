/**
 * Decodes a structurally valid 21-character CIN into readable components.
 *
 * Always run `validateCIN` before calling this function.
 * Never rejects a CIN for an unfamiliar NIC code, state code, or company type.
 */

import { getStateInfo } from '../data/stateCodes.js';
import { getCompanyTypeInfo } from '../data/companyTypes.js';

const LISTING_LABELS = {
  L: 'Listed',
  U: 'Unlisted',
};

/**
 * Extracts and maps fields from a normalised, structurally valid CIN.
 *
 * @param {string} normalisedCIN - Uppercase 21-character CIN that passed validateCIN.
 */
export function decodeCIN(normalisedCIN) {
  const listingCode = normalisedCIN.charAt(0);
  const industryCode = normalisedCIN.slice(1, 6);
  const stateCode = normalisedCIN.slice(6, 8);
  const incorporationYear = normalisedCIN.slice(8, 12);
  const companyTypeCode = normalisedCIN.slice(12, 15);
  const registrationNumber = normalisedCIN.slice(15, 21);

  const stateInfo = getStateInfo(stateCode);
  const companyTypeInfo = getCompanyTypeInfo(companyTypeCode);

  const warnings = [];

  if (!stateInfo) {
    warnings.push(`Unrecognised code: state code "${stateCode}" is not in the reference mapping.`);
  }

  if (!companyTypeInfo) {
    warnings.push(
      `Unrecognised code: company classification "${companyTypeCode}" is not in the reference mapping.`
    );
  }

  return {
    listingCode,
    listingStatus: LISTING_LABELS[listingCode] || listingCode,
    industryCode,
    stateCode,
    stateName: stateInfo ? stateInfo.name : null,
    stateIsAlias: Boolean(stateInfo?.isAlias),
    stateNote: stateInfo?.note || null,
    incorporationYear,
    companyTypeCode,
    companyTypeName: companyTypeInfo ? companyTypeInfo.label : null,
    registrationNumber,
    warnings,
  };
}
