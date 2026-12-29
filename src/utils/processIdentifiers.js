/**
 * Batch processor for multiline mixed CIN / LLPIN input.
 *
 * - Ignores blank lines.
 * - Preserves original input text (trimmed only for comparison display when needed).
 * - Does not silently remove duplicates.
 * - Ensures one invalid entry never interrupts the rest of the batch.
 */

import { validateCIN } from './validateCIN.js';
import { validateLLPIN, LLPIN_REGEX } from './validateLLPIN.js';
import { decodeCIN } from './decodeCIN.js';

const UNKNOWN_FORMAT_MESSAGE =
  'Could not determine identifier type. Accepted formats: 21-character CIN (e.g. L17110MH1973PLC019786) or provisional LLPIN with 3 letters, optional hyphen, and 4 digits (e.g. AAB-1234 or AAB1234).';

/**
 * Determines whether a normalised non-empty line is a CIN candidate,
 * an LLPIN candidate, or an unrecognised format.
 *
 * @param {string} normalised
 * @returns {'CIN' | 'LLPIN' | 'UNKNOWN'}
 */
export function detectIdentifierType(normalised) {
  // Exact provisional LLPIN match (with or without hyphen).
  if (LLPIN_REGEX.test(normalised)) {
    return 'LLPIN';
  }

  // Short hyphenated values (6–9 chars) are likely attempted LLPINs (e.g. AB-1234, AABC-1234, 123-ABCD).
  if (normalised.includes('-') && normalised.length >= 6 && normalised.length <= 10) {
    return 'LLPIN';
  }

  // Strings close to CIN length (18–25 chars, no hyphen) are treated as CIN candidates
  // so the user receives a precise step-by-step CIN error message.
  if (!normalised.includes('-') && normalised.length >= 18 && normalised.length <= 25) {
    return 'CIN';
  }

  return 'UNKNOWN';
}

/**
 * Processes raw multiline textarea content into structured result objects.
 *
 * @param {string} rawText - Full textarea contents.
 * @returns {Array<object>} Ordered array of result records (duplicates retained).
 */
export function processIdentifiers(rawText) {
  if (!rawText || !rawText.trim()) {
    return [];
  }

  const lines = rawText.split(/\r?\n/);
  const results = [];
  const seenCounts = new Map();

  lines.forEach((rawLine, lineIndex) => {
    // Ignore blank / whitespace-only lines.
    if (rawLine.trim() === '') {
      return;
    }

    const originalInput = rawLine;
    const preNormalised = rawLine.trim().toUpperCase();
    const detectedType = detectIdentifierType(preNormalised);

    // Track duplicate counts for display transparency without removing rows.
    let normalisedForKey = preNormalised;
    let entry;

    if (detectedType === 'CIN') {
      const validation = validateCIN(rawLine);
      normalisedForKey = validation.normalised;

      if (validation.isValid) {
        const decoded = decodeCIN(validation.normalised);
        const hasWarnings = decoded.warnings.length > 0;

        entry = {
          id: `${lineIndex + 1}-${validation.normalised}`,
          lineNumber: lineIndex + 1,
          originalInput,
          normalised: validation.normalised,
          type: 'CIN',
          status: hasWarnings ? 'warning' : 'valid',
          statusLabel: hasWarnings ? 'Warning' : 'Valid format',
          mcaVerified: false,
          decoded,
          warnings: decoded.warnings,
          message: hasWarnings
            ? decoded.warnings.join(' ')
            : 'Valid 21-character CIN structure. Not verified with MCA.',
        };
      } else {
        entry = {
          id: `${lineIndex + 1}-${validation.normalised}`,
          lineNumber: lineIndex + 1,
          originalInput,
          normalised: validation.normalised,
          type: 'CIN',
          status: 'invalid',
          statusLabel: 'Invalid format',
          mcaVerified: false,
          decoded: null,
          warnings: [],
          message: validation.error,
        };
      }
    } else if (detectedType === 'LLPIN') {
      const validation = validateLLPIN(rawLine);
      normalisedForKey = validation.normalised;

      if (validation.isValid) {
        entry = {
          id: `${lineIndex + 1}-${validation.normalised}`,
          lineNumber: lineIndex + 1,
          originalInput,
          normalised: validation.normalised,
          type: 'LLPIN',
          status: 'unverified',
          statusLabel: 'Possible LLPIN – MCA verification unavailable',
          mcaVerified: false,
          decoded: null,
          warnings: [],
          message: validation.message,
        };
      } else {
        entry = {
          id: `${lineIndex + 1}-${validation.normalised}`,
          lineNumber: lineIndex + 1,
          originalInput,
          normalised: validation.normalised,
          type: 'LLPIN',
          status: 'invalid',
          statusLabel: 'Invalid format',
          mcaVerified: false,
          decoded: null,
          warnings: [],
          message: validation.message,
        };
      }
    } else {
      entry = {
        id: `${lineIndex + 1}-${preNormalised}`,
        lineNumber: lineIndex + 1,
        originalInput,
        normalised: preNormalised,
        type: 'Unknown',
        status: 'invalid',
        statusLabel: 'Invalid format',
        mcaVerified: false,
        decoded: null,
        warnings: [],
        message: UNKNOWN_FORMAT_MESSAGE,
      };
    }

    const previousCount = seenCounts.get(normalisedForKey) || 0;
    seenCounts.set(normalisedForKey, previousCount + 1);
    entry.isDuplicate = previousCount > 0;
    entry.rowNumber = results.length + 1;

    results.push(entry);
  });

  return results;
}
