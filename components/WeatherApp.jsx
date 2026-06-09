"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import WeatherBackground from "./WeatherBackground";
import SearchBar from "./SearchBar";
import WeatherCard from "./WeatherCard";
import ForecastRow from "./ForecastRow";
import HourlyForecast from "./HourlyForecast";
import AdviceCard from "./AdviceCard";
import LoadingSpinner from "./LoadingSpinner";
import { pickBestCoordinates, getLocationNote, haversineKm } from "@/lib/location";

const REFRESH_INTERVAL = 10 * 60 * 1000;
const GEO_OPTIONS = {
  enableHighAccuracy: true,
  timeout: 20000,
  maximumAge: 0,
};

async function fetchIpLocation() {
  try {
    const res = await fetch("/api/ip-location");
    if (!res.ok) return null;
    const data = await res.json();
    if (data.lat && data.lon) return data;
  } catch {
    // IP location is optional
  }
  return null;
}

function getGpsPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("unsupported"));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, GEO_OPTIONS);
  });
}

export default function WeatherApp() {
  const [weather, setWeather] = useState(null);
  const [advice, setAdvice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [adviceLoading, setAdviceLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [locationNote, setLocationNote] = useState(null);
  const coordsRef = useRef(null);
  const watchIdRef = useRef(null);
  const locationReasonRef = useRef("gps");
  const hasInitialLocationRef = useRef(false);
  const detectLocationRef = useRef(null);

  const fetchAdvice = useCallback(async (weatherData) => {
    setAdviceLoading(true);
    try {
      const res = await fetch("/api/advice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(weatherData),
      });
      if (res.ok) {
        const data = await res.json();
        setAdvice(data);
      }
    } catch {
      // Advice is non-critical
    } finally {
      setAdviceLoading(false);
    }
  }, []);

  const fetchWeather = useCallback(
    async (lat, lon, { silent = false, cityHint = null } = {}) => {
      if (!silent) {
        setLoading(true);
        setError(null);
      }

      try {
        const params = new URLSearchParams({
          lat: lat.toFixed(6),
          lon: lon.toFixed(6),
        });
        if (cityHint) params.set("cityHint", cityHint);

        const res = await fetch(`/api/weather?${params}`);
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Failed to fetch weather");
        }
        const data = await res.json();
        setWeather(data);
        coordsRef.current = { lat, lon };
        fetchAdvice(data);
      } catch (err) {
        if (!silent) setError(err.message);
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [fetchAdvice]
  );

  const applyLocation = useCallback(
    (best, { silent = false, cityHint = null } = {}) => {
      locationReasonRef.current = best.reason;
      setLocationNote(getLocationNote(best.reason, best.gpsDistance));
      fetchWeather(best.lat, best.lon, { silent, cityHint });
      hasInitialLocationRef.current = true;
    },
    [fetchWeather]
  );

  const resolveLocation = useCallback(async () => {
    setIsDetecting(true);
    setError(null);
    setLocationNote(null);

    const ipPromise = fetchIpLocation();
    const gpsPromise = getGpsPosition().catch(() => null);

    const [ip, gpsResult] = await Promise.all([ipPromise, gpsPromise]);
    setIsDetecting(false);

    const gps = gpsResult
      ? {
          lat: gpsResult.coords.latitude,
          lon: gpsResult.coords.longitude,
          accuracy: gpsResult.coords.accuracy,
        }
      : null;

    const best = pickBestCoordinates(gps, ip);

    if (!best) {
      setLoading(false);
      if (!gps && !ip) {
        setError("Could not detect your location. Try searching for your city.");
      } else if (!gps) {
        setError("Location access denied. Please enable location or search for a city.");
      }
      return;
    }

    const usedIp =
      best.reason === "ip-corrected" ||
      best.reason === "ip-only" ||
      best.reason === "ip-fallback";
    const cityHint = usedIp && ip
      ? [ip.city, ip.region].filter(Boolean).join(", ")
      : null;

    applyLocation(best, { cityHint });
    return best;
  }, [applyLocation]);

  const startWatchingLocation = useCallback(() => {
    if (!navigator.geolocation || watchIdRef.current !== null) return;

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const prev = coordsRef.current;
        if (!prev) return;

        const movedKm = haversineKm(prev.lat, prev.lon, latitude, longitude);
        const wasIpCorrected = locationReasonRef.current === "ip-corrected";

        if (wasIpCorrected && accuracy > 5000) return;
        if (wasIpCorrected && movedKm > 30) return;
        if (!wasIpCorrected && movedKm < 0.5) return;

        fetchWeather(latitude, longitude, { silent: true });
        locationReasonRef.current = "gps";
        setLocationNote(null);
      },
      () => {},
      GEO_OPTIONS
    );
  }, [fetchWeather]);

  const detectLocation = useCallback(async () => {
    const best = await resolveLocation();
    if (best) startWatchingLocation();
  }, [resolveLocation, startWatchingLocation]);

  detectLocationRef.current = detectLocation;

  useEffect(() => {
    detectLocationRef.current();

    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
        watchIdRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const coords = coordsRef.current;
      if (coords) {
        fetchWeather(coords.lat, coords.lon, { silent: true });
      }
    }, REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, [fetchWeather]);

  function handleSearchSelect(place) {
    hasInitialLocationRef.current = true;
    locationReasonRef.current = "manual";
    setLocationNote(null);
    fetchWeather(place.lat, place.lon);
  }

  return (
    <>
      <WeatherBackground
        weatherCode={weather?.weatherCode ?? 0}
        isDay={weather?.isDay ?? 1}
      />

      <div className="min-h-screen px-4 py-6 md:px-8 md:py-10">
        <div className="max-w-4xl mx-auto space-y-6">
          <header className="flex flex-col items-center gap-4">
            <div className="text-center">
              <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Weathy
              </h1>
              <p className="text-white/50 text-sm mt-1">
                Smart weather for smarter days
              </p>
            </div>
            <SearchBar
              onSelect={handleSearchSelect}
              onDetectLocation={detectLocation}
              isDetecting={isDetecting}
            />
          </header>

          {locationNote && !error && (
            <p className="text-center text-white/50 text-xs">{locationNote}</p>
          )}

          {error && !loading && (
            <div className="bg-red-500/20 backdrop-blur-md border border-red-400/30 rounded-2xl p-4 text-center">
              <p className="text-red-200">{error}</p>
              <button
                onClick={detectLocation}
                className="mt-3 px-4 py-2 bg-white/20 rounded-xl text-white text-sm hover:bg-white/30 transition-colors"
              >
                Try Again
              </button>
            </div>
          )}

          {loading && <LoadingSpinner message="Detecting your location..." />}

          {!loading && weather && (
            <main className="space-y-6 animate-fade-in">
              <WeatherCard weather={weather} />
              <AdviceCard advice={advice} isLoading={adviceLoading} />
              <HourlyForecast hourly={weather.hourlyDisplay} />
              <ForecastRow daily={weather.daily} />
            </main>
          )}

          <footer className="text-center text-white/30 text-xs pt-4">
            Data from Open-Meteo · Auto-refreshes every 10 min
          </footer>
        </div>
      </div>
    </>
  );
}
