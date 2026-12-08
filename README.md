# Gold AI — Starter Website

A responsive bilingual (Arabic/English) dark-gold frontend starter for Android-friendly deployment.

## Included
- Responsive desktop/mobile layout
- Arabic/English toggle and RTL support
- Dark/light theme toggle
- Model selector UI (not connected yet)
- Chat interface preview

## Important
This is a frontend prototype. It does **not** call GPT, Claude, Gemini, or any other model yet.
Do not place provider API keys in `app.js`, `index.html`, or any browser code. The next stage is a backend proxy/serverless function that stores keys securely and enforces rate limits.

## Run
Open `index.html` in a browser, or deploy the folder to a static host such as Netlify.

## Next stage
Add a secure backend endpoint and connect one provider first, then add more providers through a unified model router. Free tiers and quotas depend on each provider; this cannot guarantee unlimited free usage.
