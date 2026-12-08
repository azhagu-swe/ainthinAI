# Security Policy

## Architecture & Threat Surface

Ainthinai is a client-only static React + Three.js application with no backend server, database, authentication cookies, or API keys. All corpus data is static and compiled at build time.

## Supported Versions

Only the latest commit on the `main` branch (and the corresponding GitHub Pages deployment) is supported with security updates.

## Reporting a Vulnerability

If you discover a security vulnerability (for example, DOM XSS, CSP bypass, prototype-key confusion, or CI/CD supply-chain exposure):

1. **Do not** open a public GitHub issue with exploit details.
2. Report it privately using GitHub **Security Advisories** (`Security` → `Advisories` → `Report a vulnerability` on `azhagu-swe/ainthinAI`), or email the maintainer (`azhagu.swe@gmail.com`).
3. Include steps to reproduce, affected file(s), and impact assessment. You can expect an acknowledgment within 72 hours.
