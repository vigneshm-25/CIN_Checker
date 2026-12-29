/**
 * Structural test data for quick demonstration of CIN Checker.
 * These examples illustrate valid formats, unrecognised-code warnings,
 * provisional LLPINs, case/whitespace normalisation, duplicates, and errors.
 * They are NOT claimed to be real or verified MCA records.
 */

export const SAMPLE_IDENTIFIERS = [
  'L17110MH1973PLC019786',
  'U74999TN2020PTC123456',
  'U12345DL2021OPC123456',
  '  l17110mh1973plc019786  ',
  'L17110ZZ1973PLC019786',
  'L17110MH1973XYZ019786',
  'L17110OR1998PLC005432',
  'AAB-1234',
  'aab1234',
  'ABD-0345',
  '',
  'L17110MH2027PLC019786',
  'X17110MH1973PLC019786',
  'AAB-12A4',
  'L17110MH1973PLC019786',
].join('\n');
