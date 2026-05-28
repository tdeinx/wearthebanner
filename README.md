# Wear The Banner

Custom uniforms & apparel site with AI Design Studio.

## Stack
- Vanilla HTML/CSS/JS — no framework
- Netlify Functions (serverless) for AI proxy
- Anthropic Claude API (Haiku) for vibe-to-design generator

## Structure
```
index.html              — Main site
design-tool.html        — AI Design Studio
netlify.toml            — Netlify config
netlify/functions/
  ai-design.js          — Claude API proxy function
```

## Deploy
1. Connect repo to Netlify
2. Add environment variable: `ANTHROPIC_API_KEY`
3. Deploy — functions auto-detected via netlify.toml

## Images
Add jersey photos to root folder:
- IMG_7405.JPEG
- IMG_7410.JPEG
- IMG_7411.JPEG
- IMG_7413.JPEG
- IMG_7414.JPEG
- IMG_7415.JPEG
- IMG_7416.JPEG
