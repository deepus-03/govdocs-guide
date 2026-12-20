# GovDocs Guide

A directory that helps people find the official government website for important documents (Aadhaar, PAN, Voter ID and more), with simple steps.

Independent project. Not affiliated with the Government of India. It never collects or stores documents or personal data.

## Live site
https://YOUR-VERCEL-LINK.vercel.app

## API
- `GET /api/documents` (optional `?category=Tax`)
- `GET /api/documents/:id`
- `GET /api/search?q=pan`

## Run locally
    npm install
    npm run dev

## Contributing
See CONTRIBUTING.md. Links must be https and end in .gov.in or .nic.in.