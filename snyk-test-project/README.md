# snyk-test-project

A **deliberately vulnerable** Node.js/Express app for exercising Snyk **Open Source (SCA)** and **Code (SAST)** scanning. Do **not** deploy this — every issue below is intentional.

## Setup

```bash
npm install        # SCA: scans dependencies in package.json
npm start          # runs the app on :3000 (optional)
snyk test          # SCA results
snyk code test     # SAST results
```

## Intended SCA findings (vulnerable dependencies)

| Package        | Version | Issue (approx. severity) |
|----------------|---------|--------------------------|
| `minimist`     | 1.2.0   | Prototype Pollution (medium) |
| `semver`       | 5.7.0   | ReDoS (medium) |
| `dot-prop`     | 4.2.0   | Prototype Pollution (medium) |
| `moment`       | 2.18.1  | ReDoS (medium) |
| `ms`           | 0.7.0   | ReDoS (low) |
| `lodash`       | 4.17.11 | Prototype Pollution / others |

## Intended SAST findings (vulnerable code)

| File | Issue | CWE |
|------|-------|-----|
| `src/profile.js` | Reflected XSS | CWE-79 |
| `src/redirect.js` | Open Redirect | CWE-601 |
| `src/auth.js` | Hardcoded secret | CWE-798 |
| `src/auth.js` | Weak hash (MD5) | CWE-327 |
| `src/auth.js` | Insecure randomness for token | CWE-338 |

> Severities are assigned by Snyk's engine and shift as advisory data updates — treat the labels above as approximate.
