<div align="center">

# ⛅ Weathy

### *Weather that thinks ahead — not just forecasts numbers.*

[![Live Demo](https://img.shields.io/badge/Live_Demo-weathy--psi.vercel.app-00C7B7?style=for-the-badge&logo=vercel&logoColor=white)](https://weathy-psi.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

**[Try it live →](https://weathy-psi.vercel.app)**

*A smart weather dashboard with live location, AI-powered advice, cinematic backgrounds, and global city search — built with Next.js.*

<br />

| ☀️ Live Weather | 🧠 Smart Advice | 🌍 Global Search | 🎨 Dynamic UI |
|:---:|:---:|:---:|:---:|
| Real-time data for your exact location | Umbrella, jacket, go-out tips | Any city, anywhere | Backgrounds that match the sky |

</div>

---

## ✨ Why Weathy?

Most weather apps dump data on you. **Weathy tells you what to do with it.**

> *"Should I go out? Do I need an umbrella? When will it clear up?"*

Weathy answers all of that — automatically — the moment you open the app.

<br />

## 🚀 Features

### 📍 Intelligent Location Detection
- Auto-detects your location on launch
- Cross-checks GPS with IP geolocation to fix inaccurate desktop/browser positions
- Reverse geocoding shows your **city name**, not raw coordinates
- Auto-refreshes every 10 minutes + tracks movement

### 🧠 Smart Weather Advice
| Signal | Advice |
|--------|--------|
| Rain probability > 60% or wind > 40 km/h | 🔴 **Stay in** |
| Moderate rain or wind | 🟡 **Go with caution** |
| Clear conditions | 🟢 **Good to go** |

Plus contextual tips: umbrella, jacket, hydration, fog alerts, thunderstorm warnings — and **when the weather will clear up**.

### 🤖 AI Weather Summary *(optional)*
Plug in an OpenAI API key and get human-friendly 2-sentence summaries. No key? Built-in rule-based summaries work just as well.

### 🔍 Global City Search
Search any city worldwide. Results powered by OpenStreetMap/Nominatim with instant weather lookup.

### 🎨 Cinematic Dynamic Backgrounds
The entire UI transforms with the weather:

| Condition | Visual |
|-----------|--------|
| ☀️ Clear / Sunny | Warm amber gradients + animated sun glow |
| 🌧️ Rain | Deep blue tones + falling rain animation |
| ❄️ Snow | Soft whites + drifting snowflakes |
| ⛈️ Thunderstorm | Dark purples + lightning flashes |
| 🌙 Night | Starfield with twinkling stars |
| 🌫️ Fog / Cloudy | Drifting cloud layers |

### 📊 Rich Forecast Dashboard
- **Current conditions** — temperature, feels-like, humidity, wind, rain chance
- **Hourly forecast** — next 12 hours at a glance
- **5-day forecast** — daily highs, lows, and rain probability
- **Glassmorphism UI** — frosted cards, smooth animations, fully responsive

---

## 🖥️ Preview

```
┌─────────────────────────────────────────────────────┐
│                      Weathy                         │
│           Smart weather for smarter days            │
│                                                     │
│   🔍  Search for a city...          📍 My Location  │
│                                                     │
│  ┌─────────────────────────────────────────────┐   │
│  │  Nagpur, Maharashtra          ☀️  34°      │   │
│  │  Partly Cloudy              Feels 36°     │   │
│  │  Humidity 45%  Wind 12km/h  Rain 10%      │   │
│  └─────────────────────────────────────────────┘   │
│                                                     │
│  ┌─────────────────────────────────────────────┐   │
│  │  🟢 Good to Go!                             │   │
│  │  Perfect weather — enjoy your day!          │   │
│  │  🌂 No umbrella needed                      │   │
│  └─────────────────────────────────────────────┘   │
│                                                     │
│  Hourly  │ Mon │ Tue │ Wed │ Thu │ Fri             │
└─────────────────────────────────────────────────────┘
```

> **[→ See it in action](https://weathy-psi.vercel.app)**

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | [Next.js 16](https://nextjs.org) (App Router) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com) |
| **Icons** | [React Icons](https://react-icons.github.io/react-icons/) |
| **Weather Data** | [Open-Meteo API](https://open-meteo.com) — free, no key required |
| **Geocoding** | Nominatim / OpenStreetMap + BigDataCloud |
| **IP Location** | ipapi.co (location accuracy fallback) |
| **AI Summaries** | OpenAI GPT-4o-mini *(optional)* |
| **Deployment** | [Vercel](https://vercel.com) |

---

## 🏗️ Architecture

```
weathy/
├── app/
│   ├── api/
│   │   ├── weather/      # Open-Meteo + reverse geocoding
│   │   ├── search/       # City search (Nominatim)
│   │   ├── advice/       # Smart tips + AI summaries
│   │   └── ip-location/  # IP-based location fallback
│   ├── page.js
│   └── globals.css       # Weather animations
├── components/
│   ├── WeatherApp.jsx    # Main app logic & state
│   ├── WeatherBackground.jsx  # Dynamic animated backgrounds
│   ├── WeatherCard.jsx
│   ├── AdviceCard.jsx
│   ├── ForecastRow.jsx
│   ├── HourlyForecast.jsx
│   └── SearchBar.jsx
└── lib/
    ├── weatherAdvice.js  # Go-out logic & clear-time scanner
    ├── weatherCodes.js   # WMO weather code mappings
    ├── geocoding.js      # Multi-source reverse geocoding
    └── location.js       # GPS vs IP coordinate fusion
```

---

## ⚡ Quick Start

### Prerequisites
- [Node.js](https://nodejs.org) 18+
- npm

### Run locally

```bash
# Clone the repo
git clone https://github.com/zaaaptrix/Weathy.git
cd Weathy

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** — allow location access when prompted.

### Optional: Enable AI summaries

```bash
cp .env.local.example .env.local
```

Add your OpenAI key to `.env.local`:

```env
OPENAI_API_KEY=your_key_here
```

---

## 🌐 Deploy

Weathy is built for [Vercel](https://vercel.com) — zero config:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/zaaaptrix/Weathy)

Or via CLI:

```bash
npx vercel --prod
```

Add `OPENAI_API_KEY` in **Vercel → Settings → Environment Variables** for AI summaries.

---

## 🔌 API Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/weather?lat=&lon=` | GET | Current weather + forecasts |
| `/api/search?q=` | GET | City search |
| `/api/advice` | POST | Smart advice + AI summary |
| `/api/ip-location` | GET | IP-based location fallback |

---

## 🗺️ Roadmap

- [ ] Save favourite cities
- [ ] Weather alerts & notifications
- [ ] Dark / light theme toggle
- [ ] PWA support (install on mobile)
- [ ] Multi-language support

---

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

```bash
git checkout -b feature/your-feature
# make changes
git commit -m "Add your feature"
git push origin feature/your-feature
```

---

## 📄 License

MIT © [zaaaptrix](https://github.com/zaaaptrix)

---

<div align="center">

**Built with ☀️ and Next.js**

[Live Demo](https://weathy-psi.vercel.app) · [Report Bug](https://github.com/zaaaptrix/Weathy/issues) · [Request Feature](https://github.com/zaaaptrix/Weathy/issues)

⭐ *Star this repo if Weathy helped you dress for the weather!*

</div>
