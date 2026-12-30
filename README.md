# CIN Checker – Indian Company & LLP Identifier Validator

A web-based validation tool for checking **Corporate Identification Numbers (CINs)** and **Limited Liability Partnership Identification Numbers (LLPINs)** issued in India.

**Live Demo:** https://cin-checker-gbu4.vercel.app/

**GitHub Repository:** https://github.com/vigneshm-25/CIN_Checker

---

## Overview

CIN Checker is a web application designed to help users validate Indian CIN and LLPIN identifiers quickly and efficiently.

Instead of manually checking identifier formats, users can enter multiple CINs or LLPINs, one per line, and receive structured validation results.

The application checks the identifier format and extracts relevant information from valid identifiers wherever supported by the format.

## Features

- **Multiple Input Validation:** Enter multiple CINs and LLPINs, with one identifier per line.
- **CIN Validation:** Checks the structure and format of Corporate Identification Numbers.
- **LLPIN Validation:** Checks the structure and format of Limited Liability Partnership Identification Numbers.
- **Detailed Results:** Displays validation status and relevant decoded information.
- **Error Handling:** Identifies invalid inputs and provides appropriate error feedback.
- **Responsive Interface:** Designed to work across desktop and mobile screen sizes.
- **Instant Results:** Performs validation directly through the application's validation logic.

## Information Extracted

For structurally valid CINs, the application can identify supported information such as:

- Listing status
- Industry or activity code
- State or Union Territory code
- Year of incorporation
- Company classification
- Registration number

For LLPINs, the application checks the identifier structure and displays the information supported by its format.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| JavaScript | Application logic |
| Vite | Development server and build tool |
| CSS | Styling and responsive design |
| Node.js | Development and test environment |
| Vercel | Application deployment |
| Git & GitHub | Version control and source code management |

## How It Works

1. The user enters one or more CINs or LLPINs.
2. The application processes the input and separates individual identifiers.
3. Each identifier is passed through the corresponding validation logic.
4. The application checks the identifier against the expected structural rules.
5. Valid identifiers are decoded to extract supported information.
6. Invalid identifiers are returned with appropriate validation errors.
7. Results are displayed in a structured format.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/vigneshm-25/CIN_Checker.git
```

### Navigate to the Project Directory

```bash
cd CIN_Checker
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal to access the application.

## Running Tests

Run the project's validation tests using:

```bash
node tests/runTests.mjs
```

The test suite is intended to check the application's validation behaviour against different input cases.

## Deployment

The application is deployed using **Vercel**.

Live application:

https://cin-checker-gbu4.vercel.app/

## Important Note

This application performs **structural validation and format-based decoding** of CINs and LLPINs.

A structurally valid identifier does not necessarily confirm that the corresponding company or LLP currently exists, is active, or has a particular listing status in the official Ministry of Corporate Affairs (MCA) records.

Unless connected to an authoritative registry source, the application should not be treated as an official MCA verification service.

## Future Improvements

- Integration with authoritative MCA data sources, subject to availability and access.
- Additional validation rules and edge-case coverage.
- Improved validation feedback and result export functionality.
- Enhanced accessibility and user experience.

## Author

**Vignesh M S**

GitHub: https://github.com/vigneshm-25

---

*Developed as part of the FileSure CIN Checker technical assessment.*
