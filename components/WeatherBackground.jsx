"use client";

import { getMoodFromCode } from "@/lib/weatherCodes";

const MOOD_STYLES = {
  sunny: {
    gradient: "from-amber-400 via-orange-400 to-yellow-300",
    accent: "bg-yellow-300/30",
  },
  cloudy: {
    gradient: "from-slate-500 via-gray-500 to-slate-400",
    accent: "bg-white/20",
  },
  rainy: {
    gradient: "from-slate-700 via-blue-800 to-indigo-900",
    accent: "bg-blue-300/20",
  },
  snowy: {
    gradient: "from-slate-300 via-blue-200 to-indigo-200",
    accent: "bg-white/40",
  },
  stormy: {
    gradient: "from-purple-900 via-indigo-950 to-slate-900",
    accent: "bg-purple-400/20",
  },
  foggy: {
    gradient: "from-gray-400 via-slate-400 to-gray-500",
    accent: "bg-white/25",
  },
  night: {
    gradient: "from-indigo-950 via-slate-900 to-purple-950",
    accent: "bg-indigo-300/10",
  },
};

function RainDrops() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 40 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-0.5 bg-blue-200/40 rounded-full animate-rain"
          style={{
            left: `${(i * 2.5) % 100}%`,
            height: `${12 + (i % 3) * 8}px`,
            animationDelay: `${(i % 10) * 0.15}s`,
            animationDuration: `${0.6 + (i % 4) * 0.2}s`,
          }}
        />
      ))}
    </div>
  );
}

function Snowflakes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="absolute text-white/60 animate-snow text-xs"
          style={{
            left: `${(i * 3.3) % 100}%`,
            animationDelay: `${(i % 8) * 0.4}s`,
            animationDuration: `${3 + (i % 5)}s`,
            fontSize: `${8 + (i % 4) * 4}px`,
          }}
        >
          ❄
        </div>
      ))}
    </div>
  );
}

function SunGlow() {
  return (
    <div className="absolute top-10 right-10 md:top-16 md:right-20 pointer-events-none">
      <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-yellow-200/40 animate-pulse-slow blur-xl" />
      <div className="absolute inset-2 rounded-full bg-yellow-100/60 animate-spin-slow" />
    </div>
  );
}

function Clouds() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-20 left-10 w-32 h-12 bg-white/20 rounded-full blur-sm animate-drift" />
      <div className="absolute top-40 right-20 w-48 h-16 bg-white/15 rounded-full blur-sm animate-drift-reverse" />
      <div className="absolute top-60 left-1/3 w-40 h-14 bg-white/10 rounded-full blur-sm animate-drift" style={{ animationDelay: "2s" }} />
    </div>
  );
}

function Lightning() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-0 bg-white/0 animate-lightning" />
    </div>
  );
}

export default function WeatherBackground({ weatherCode, isDay }) {
  const mood = getMoodFromCode(weatherCode, isDay);
  const style = MOOD_STYLES[mood] || MOOD_STYLES.cloudy;

  return (
    <div
      className={`fixed inset-0 bg-gradient-to-br ${style.gradient} transition-all duration-1000 ease-in-out -z-10`}
    >
      <div className={`absolute inset-0 ${style.accent} transition-opacity duration-1000`} />

      {mood === "sunny" && <SunGlow />}
      {(mood === "cloudy" || mood === "foggy") && <Clouds />}
      {mood === "rainy" && <RainDrops />}
      {mood === "snowy" && <Snowflakes />}
      {mood === "stormy" && (
        <>
          <RainDrops />
          <Lightning />
        </>
      )}
      {mood === "night" && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
              style={{
                left: `${(i * 5.2) % 100}%`,
                top: `${(i * 7.3) % 60}%`,
                animationDelay: `${(i % 6) * 0.5}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
