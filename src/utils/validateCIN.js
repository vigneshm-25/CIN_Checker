/**
 * Structural validator for 21-character Indian Corporate Identification Numbers (CIN).
 *
 * NOTE: The incorporation year range check is an application-level defensive rule,
 * not an official MCA rule. Edit `CIN_YEAR_CONFIG` below to adjust it.
 */

export const CIN_YEAR_CONFIG = {
  minYear: 1800,
  getMaxYear: () => new Date().getFullYear(),
};

const CIN_LENGTH = 21;
const FIVE_DIGITS = /^\d{5}$/;
const TWO_LETTERS = /^[A-Z]{2}$/;
const FOUR_DIGITS = /^\d{4}$/;
const THREE_LETTERS = /^[A-Z]{3}$/;
const SIX_DIGITS = /^\d{6}$/;

/**
 * Validates a CIN string strictly following the 10-step order.
 *
 * @param {string} rawInput - Raw line entered by the user.
 * @returns {{
 *   isValid: boolean,
 *   normalised: string,
 *   error: string | null,
 *   failedStep: number | null
 * }}
 */
export function validateCIN(rawInput) {
  // Step 1: Trim leading and trailing whitespace.
  const trimmed = String(rawInput ?? '').trim();

  // Step 2: Convert alphabetic characters to uppercase.
  const normalised = trimmed.toUpperCase();

  // Step 3: Check exact length of 21 characters.
  if (normalised.length !== CIN_LENGTH) {
    return {
      isValid: false,
      normalised,
      error: `Invalid length: got ${normalised.length} character${normalised.length === 1 ? '' : 's'}, expected exactly ${CIN_LENGTH} characters.`,
      failedStep: 3,
    };
  }

  // Step 4: Check the first character is L (Listed) or U (Unlisted).
  const listingCode = normalised.charAt(0);
  if (listingCode !== 'L' && listingCode !== 'U') {
    return {
      isValid: false,
      normalised,
      error: `Invalid listing indicator "${listingCode}" at position 1. Expected "L" (Listed) or "U" (Unlisted).`,
      failedStep: 4,
    };
  }

  // Step 5: Check positions 2–6 contain digits only (5-digit NIC/industry code).
  const industryCode = normalised.slice(1, 6);
  if (!FIVE_DIGITS.test(industryCode)) {
    return {
      isValid: false,
      normalised,
      error: `Invalid industry/NIC code "${industryCode}" at positions 2–6. Expected 5 digits only.`,
      failedStep: 5,
    };
  }

  // Step 6: Check positions 7–8 contain uppercase letters (2-letter state code).
  const stateCode = normalised.slice(6, 8);
  if (!TWO_LETTERS.test(stateCode)) {
    return {
      isValid: false,
      normalised,
      error: `Invalid state code "${stateCode}" at positions 7–8. Expected 2 uppercase letters (A–Z).`,
      failedStep: 6,
    };
  }

  // Step 7: Check positions 9–12 contain digits only (4-digit incorporation year).
  const yearText = normalised.slice(8, 12);
  if (!FOUR_DIGITS.test(yearText)) {
    return {
      isValid: false,
      normalised,
      error: `Invalid incorporation year "${yearText}" at positions 9–12. Expected 4 digits only.`,
      failedStep: 7,
    };
  }

  // Step 8: Check incorporation year is within the configured defensive range.
  const year = Number(yearText);
  const minYear = CIN_YEAR_CONFIG.minYear;
  const maxYear = CIN_YEAR_CONFIG.getMaxYear();
  if (year < minYear || year > maxYear) {
    return {
      isValid: false,
      normalised,
      error: `Incorporation year ${year} is out of the allowed range (${minYear}–${maxYear}).`,
      failedStep: 8,
    };
  }

  // Step 9: Check positions 13–15 contain uppercase letters (3-letter classification code).
  const companyTypeCode = normalised.slice(12, 15);
  if (!THREE_LETTERS.test(companyTypeCode)) {
    return {
      isValid: false,
      normalised,
      error: `Invalid company classification code "${companyTypeCode}" at positions 13–15. Expected 3 uppercase letters (A–Z).`,
      failedStep: 9,
    };
  }

  // Step 10: Check positions 16–21 contain digits only (6-digit registration number).
  const registrationNumber = normalised.slice(15, 21);
  if (!SIX_DIGITS.test(registrationNumber)) {
    return {
      isValid: false,
      normalised,
      error: `Invalid registration number "${registrationNumber}" at positions 16–21. Expected 6 digits only.`,
      failedStep: 10,
    };
  }

  return {
    isValid: true,
    normalised,
    error: null,
    failedStep: null,
  };
}
