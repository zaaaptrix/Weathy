# Weathy — Smart Weather App

A beautiful, feature-rich weather app built with Next.js and Tailwind CSS.

## Features

- **Auto location detection** — Opens with your local weather as the default dashboard
- **Smart advice** — Go out / stay in, umbrella, jacket, and more
- **City search** — Look up weather for any place worldwide
- **Dynamic backgrounds** — Animated gradients that change with weather conditions
- **5-day & hourly forecast** — Full forecast at a glance
- **AI summaries** — Optional OpenAI-powered weather summaries

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Optional: AI Summaries

Copy `.env.local.example` to `.env.local` and add your OpenAI API key:

```
OPENAI_API_KEY=your_key_here
```

Without a key, the app uses built-in rule-based summaries.

## Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repo
3. Add `OPENAI_API_KEY` as an environment variable (optional)
4. Click Deploy

## Tech Stack

- Next.js 16 (App Router)
- Tailwind CSS 4
- Open-Meteo API (free, no key needed)
- Nominatim / OpenStreetMap (geocoding)
- OpenAI API (optional AI summaries)
