import assert from 'node:assert/strict';
import { validateCIN, CIN_YEAR_CONFIG } from '../src/utils/validateCIN.js';
import { validateLLPIN, LLPIN_VALID_MESSAGE } from '../src/utils/validateLLPIN.js';
import { decodeCIN } from '../src/utils/decodeCIN.js';
import { processIdentifiers } from '../src/utils/processIdentifiers.js';

const currentYear = CIN_YEAR_CONFIG.getMaxYear();
let passed = 0;

function test(name, fn) {
  try {
    fn();
    passed += 1;
    console.log(`PASS: ${name}`);
  } catch (error) {
    console.error(`FAIL: ${name}`);
    console.error(`      ${error.message}`);
    process.exitCode = 1;
  }
}

// ---------- CIN Tests (all 15 required inputs) ----------

const validCINDecodeExpectations = [
  {
    input: 'L17110MH1973PLC019786',
    listingCode: 'L',
    industryCode: '17110',
    stateCode: 'MH',
    stateName: 'Maharashtra',
    incorporationYear: '1973',
    companyTypeCode: 'PLC',
    companyTypeName: 'Public limited company',
    registrationNumber: '019786',
    warningCount: 0,
  },
  {
    input: 'U74999TN2020PTC123456',
    listingCode: 'U',
    industryCode: '74999',
    stateCode: 'TN',
    stateName: 'Tamil Nadu',
    incorporationYear: '2020',
    companyTypeCode: 'PTC',
    companyTypeName: 'Private limited company',
    registrationNumber: '123456',
    warningCount: 0,
  },
  {
    input: 'U12345DL2021OPC123456',
    listingCode: 'U',
    industryCode: '12345',
    stateCode: 'DL',
    stateName: 'Delhi',
    incorporationYear: '2021',
    companyTypeCode: 'OPC',
    companyTypeName: 'One Person Company',
    registrationNumber: '123456',
    warningCount: 0,
  },
  {
    input: 'l17110mh1973plc019786',
    listingCode: 'L',
    industryCode: '17110',
    stateCode: 'MH',
    stateName: 'Maharashtra',
    incorporationYear: '1973',
    companyTypeCode: 'PLC',
    companyTypeName: 'Public limited company',
    registrationNumber: '019786',
    warningCount: 0,
  },
  {
    input: 'L17110ZZ1973PLC019786',
    listingCode: 'L',
    industryCode: '17110',
    stateCode: 'ZZ',
    stateName: null,
    incorporationYear: '1973',
    companyTypeCode: 'PLC',
    companyTypeName: 'Public limited company',
    registrationNumber: '019786',
    warningCount: 1,
  },
  {
    input: 'L17110MH1973XYZ019786',
    listingCode: 'L',
    industryCode: '17110',
    stateCode: 'MH',
    stateName: 'Maharashtra',
    incorporationYear: '1973',
    companyTypeCode: 'XYZ',
    companyTypeName: null,
    registrationNumber: '019786',
    warningCount: 1,
  },
];

for (const expected of validCINDecodeExpectations) {
  test(`CIN valid/warning: ${expected.input}`, () => {
    const res = validateCIN(expected.input);
    assert.equal(res.isValid, true);
    const decoded = decodeCIN(res.normalised);
    assert.equal(decoded.listingCode, expected.listingCode);
    assert.equal(decoded.industryCode, expected.industryCode);
    assert.equal(decoded.stateCode, expected.stateCode);
    assert.equal(decoded.stateName, expected.stateName);
    assert.equal(decoded.incorporationYear, expected.incorporationYear);
    assert.equal(decoded.companyTypeCode, expected.companyTypeCode);
    assert.equal(decoded.companyTypeName, expected.companyTypeName);
    assert.equal(decoded.registrationNumber, expected.registrationNumber);
    assert.equal(decoded.warnings.length, expected.warningCount);
  });
}

const invalidCINExpectations = [
  { input: 'L17110MH1973PLC01978', step: 3, desc: '20 characters (too short)' },
  { input: 'L17110MH1973PLC0197867', step: 3, desc: '22 characters (too long)' },
  { input: 'X17110MH1973PLC019786', step: 4, desc: 'invalid listing indicator' },
  { input: 'L17A10MH1973PLC019786', step: 5, desc: 'letter in NIC code' },
  { input: 'L17110M11973PLC019786', step: 6, desc: 'digit in state code' },
  { input: 'L17110MH19ABPLC019786', step: 7, desc: 'letters in year' },
  {
    input: `L17110MH${currentYear + 1}PLC019786`,
    step: 8,
    desc: `future year (${currentYear + 1})`,
  },
  { input: 'L17110MH1973PL1019786', step: 9, desc: 'digit in classification code' },
  { input: 'L17110MH1973PLC01978A', step: 10, desc: 'letter in registration number' },
];

for (const item of invalidCINExpectations) {
  test(`CIN invalid (${item.desc}): ${item.input}`, () => {
    const res = validateCIN(item.input);
    assert.equal(res.isValid, false);
    assert.equal(res.failedStep, item.step);
    assert.ok(res.error && res.error.length > 0);
  });
}

// Verify specific 2027 test case explicitly
test('CIN specific year test: L17110MH2027PLC019786', () => {
  const res = validateCIN('L17110MH2027PLC019786');
  assert.equal(res.isValid, false);
  assert.equal(res.failedStep, 8);
});

// Verify historical alias support
test('CIN historical alias OR -> Odisha', () => {
  const res = validateCIN('L17110OR1998PLC005432');
  assert.equal(res.isValid, true);
  const decoded = decodeCIN(res.normalised);
  assert.equal(decoded.stateName, 'Odisha');
  assert.equal(decoded.stateIsAlias, true);
  assert.equal(decoded.warnings.length, 0);
});

// ---------- LLPIN Tests (all 9 required inputs) ----------

const validLLPINs = [
  { input: 'AAB-1234', normalised: 'AAB-1234' },
  { input: 'ABD-0345', normalised: 'ABD-0345' },
  { input: 'AAB1234', normalised: 'AAB-1234' },
  { input: 'aab-1234', normalised: 'AAB-1234' },
];

for (const item of validLLPINs) {
  test(`LLPIN valid-looking: ${item.input}`, () => {
    const res = validateLLPIN(item.input);
    assert.equal(res.isValid, true);
    assert.equal(res.normalised, item.normalised);
    assert.equal(res.message, LLPIN_VALID_MESSAGE);
  });
}

const invalidLLPINs = ['AB-1234', 'AABC-1234', 'AAB-12345', '123-ABCD', 'AAB-12A4'];
for (const input of invalidLLPINs) {
  test(`LLPIN invalid: ${input}`, () => {
    const res = validateLLPIN(input);
    assert.equal(res.isValid, false);
    assert.ok(res.message && res.message.length > 0);
  });
}

// ---------- Batch / Mixed / Edge-Case Tests ----------

test('Empty textarea returns empty array', () => {
  assert.deepEqual(processIdentifiers(''), []);
  assert.deepEqual(processIdentifiers('   \n  \n\t\n'), []);
});

test('Mixed valid/invalid batch with blank lines, whitespace, and duplicates', () => {
  const input = [
    '',
    '  L17110MH1973PLC019786  ',
    '   ',
    'l17110mh1973plc019786',
    'L17110ZZ1973PLC019786',
    'L17110MH1973XYZ019786',
    'AAB1234',
    'AAB-12A4',
    'NOT-A-VALID-ID',
    'RANDOM',
  ].join('\n');

  const results = processIdentifiers(input);
  // Blank lines ignored -> 8 non-empty lines, duplicates NOT removed
  assert.equal(results.length, 8);

  // Row 1: whitespace preserved, valid CIN
  assert.equal(results[0].originalInput, '  L17110MH1973PLC019786  ');
  assert.equal(results[0].normalised, 'L17110MH1973PLC019786');
  assert.equal(results[0].status, 'valid');
  assert.equal(results[0].isDuplicate, false);

  // Row 2: duplicate kept & marked
  assert.equal(results[1].originalInput, 'l17110mh1973plc019786');
  assert.equal(results[1].normalised, 'L17110MH1973PLC019786');
  assert.equal(results[1].status, 'valid');
  assert.equal(results[1].isDuplicate, true);

  // Row 3: unrecognised state code -> warning
  assert.equal(results[2].status, 'warning');
  assert.match(results[2].message, /Unrecognised code/i);

  // Row 4: unrecognised company classification -> warning
  assert.equal(results[3].status, 'warning');
  assert.match(results[3].message, /Unrecognised code/i);

  // Row 5: unhyphenated LLPIN normalised to AAA-1234, not decoded
  assert.equal(results[4].type, 'LLPIN');
  assert.equal(results[4].normalised, 'AAB-1234');
  assert.equal(results[4].status, 'unverified');
  assert.equal(results[4].statusLabel, 'Possible LLPIN – MCA verification unavailable');
  assert.equal(results[4].decoded, null);
  assert.equal(
    results[4].message,
    'Identifier matches the provisional LLPIN format, but its format and registration details have not been verified against official MCA records.'
  );

  // Row 6: invalid LLPIN does not block other entries
  assert.equal(results[5].type, 'LLPIN');
  assert.equal(results[5].status, 'invalid');
  assert.equal(results[5].decoded, null);

  // Row 7 & 8: unknown malformed inputs explain accepted formats
  assert.equal(results[6].type, 'Unknown');
  assert.equal(results[6].status, 'invalid');
  assert.match(results[6].message, /21-character CIN/i);
  assert.match(results[6].message, /LLPIN/i);

  assert.equal(results[7].type, 'Unknown');
  assert.equal(results[7].status, 'invalid');
  assert.match(results[7].message, /Accepted formats/i);
});

test('Invalid CIN never decodes fields', () => {
  const results = processIdentifiers('X17110MH1973PLC019786');
  assert.equal(results.length, 1);
  assert.equal(results[0].status, 'invalid');
  assert.equal(results[0].decoded, null);
});

console.log(`\nTotal passed: ${passed}`);
