/**
 * Provisional format validator for Indian Limited Liability Partnership
 * Identification Numbers (LLPIN).
 *
 * Research did not establish a complete official MCA format definition, so this
 * MVP checks only the provisional pattern: 3 uppercase letters, optional hyphen,
 * and 4 digits.
 */

export const LLPIN_REGEX = /^[A-Z]{3}-?\d{4}$/;
export const LLPIN_VALID_MESSAGE =
  'Identifier matches the provisional LLPIN format, but its format and registration details have not been verified against official MCA records.';

/**
 * Formats an accepted LLPIN string into the hyphenated display format `AAA-1234`.
 */
export function formatLLPIN(normalised) {
  const withoutHyphen = normalised.replace('-', '');
  return `${withoutHyphen.slice(0, 3)}-${withoutHyphen.slice(3)}`;
}

/**
 * Builds a helpful error message explaining why an LLPIN candidate failed.
 */
function explainLLPINError(normalised) {
  if (!normalised.includes('-')) {
    return 'Invalid LLPIN format. Expected 3 letters, an optional hyphen, and 4 digits (e.g. AAB-1234 or AAB1234).';
  }

  const parts = normalised.split('-');
  if (parts.length !== 2) {
    return 'Invalid LLPIN format: expected at most one hyphen (e.g. AAB-1234).';
  }

  const [prefix, suffix] = parts;

  if (!/^[A-Z]+$/.test(prefix) && !/^\d+$/.test(suffix)) {
    return `Invalid LLPIN format "${normalised}". Expected 3 uppercase letters followed by 4 digits (e.g. AAB-1234).`;
  }

  if (prefix.length !== 3 || !/^[A-Z]{3}$/.test(prefix)) {
    return `Invalid LLPIN prefix "${prefix}". Expected exactly 3 uppercase letters (e.g. AAB-1234).`;
  }

  if (suffix.length !== 4 || !/^\d{4}$/.test(suffix)) {
    return `Invalid LLPIN suffix "${suffix}". Expected exactly 4 digits (e.g. AAB-1234).`;
  }

  return 'Invalid LLPIN format. Expected 3 letters, an optional hyphen, and 4 digits (e.g. AAB-1234).';
}

/**
 * Validates a provisional LLPIN string.
 *
 * @param {string} rawInput - Raw line entered by the user.
 * @returns {{
 *   isValid: boolean,
 *   normalised: string,
 *   message: string
 * }}
 */
export function validateLLPIN(rawInput) {
  const normalised = String(rawInput ?? '').trim().toUpperCase();

  if (LLPIN_REGEX.test(normalised)) {
    return {
      isValid: true,
      normalised: formatLLPIN(normalised),
      message: LLPIN_VALID_MESSAGE,
    };
  }

  return {
    isValid: false,
    normalised,
    message: explainLLPINError(normalised),
  };
}
