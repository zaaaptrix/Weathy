import { NextResponse } from "next/server";
import { getWeatherInfo } from "@/lib/weatherCodes";
import { reverseGeocode } from "@/lib/geocoding";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const latParam = searchParams.get("lat");
  const lonParam = searchParams.get("lon");

  if (latParam === null || lonParam === null) {
    return NextResponse.json(
      { error: "Latitude and longitude are required" },
      { status: 400 }
    );
  }

  const lat = parseFloat(latParam);
  const lon = parseFloat(lonParam);
  const cityHint = searchParams.get("cityHint");

  if (Number.isNaN(lat) || Number.isNaN(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
    return NextResponse.json({ error: "Invalid coordinates" }, { status: 400 });
  }

  try {
    const weatherUrl = new URL("https://api.open-meteo.com/v1/forecast");
    weatherUrl.searchParams.set("latitude", lat);
    weatherUrl.searchParams.set("longitude", lon);
    weatherUrl.searchParams.set(
      "current",
      "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,precipitation,is_day"
    );
    weatherUrl.searchParams.set(
      "hourly",
      "temperature_2m,precipitation_probability,weather_code,wind_speed_10m"
    );
    weatherUrl.searchParams.set(
      "daily",
      "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max"
    );
    weatherUrl.searchParams.set("timezone", "auto");
    weatherUrl.searchParams.set("forecast_days", "7");

    const [weatherRes, geoResult] = await Promise.all([
      fetch(weatherUrl.toString(), { next: { revalidate: 300 } }),
      reverseGeocode(lat, lon),
    ]);

    if (!weatherRes.ok) {
      return NextResponse.json({ error: "Failed to fetch weather data" }, { status: 502 });
    }

    const weatherData = await weatherRes.json();
    const city = cityHint || geoResult.city;

    const current = weatherData.current;
    const condition = getWeatherInfo(current.weather_code);

    const dailyForecast = weatherData.daily.time.slice(0, 5).map((date, i) => ({
      date,
      day: new Date(date).toLocaleDateString("en-US", { weekday: "short" }),
      weatherCode: weatherData.daily.weather_code[i],
      tempMax: Math.round(weatherData.daily.temperature_2m_max[i]),
      tempMin: Math.round(weatherData.daily.temperature_2m_min[i]),
      rainProbability: weatherData.daily.precipitation_probability_max[i],
    }));

    const hourlySlice = weatherData.hourly.time.slice(0, 24).map((time, i) => ({
      time,
      hour: new Date(time).toLocaleTimeString("en-US", { hour: "numeric", hour12: true }),
      temperature: Math.round(weatherData.hourly.temperature_2m[i]),
      rainProbability: weatherData.hourly.precipitation_probability[i],
      weatherCode: weatherData.hourly.weather_code[i],
    }));

    const maxRainToday = Math.max(
      ...weatherData.hourly.precipitation_probability.slice(0, 24)
    );

    return NextResponse.json({
      city,
      lat,
      lon,
      temperature: Math.round(current.temperature_2m),
      apparentTemperature: Math.round(current.apparent_temperature),
      humidity: current.relative_humidity_2m,
      windSpeed: Math.round(current.wind_speed_10m),
      precipitation: current.precipitation,
      rainProbability: maxRainToday,
      weatherCode: current.weather_code,
      condition: condition.label,
      mood: condition.mood,
      isDay: current.is_day,
      daily: dailyForecast,
      hourly: {
        time: weatherData.hourly.time,
        precipitation_probability: weatherData.hourly.precipitation_probability,
        temperature_2m: weatherData.hourly.temperature_2m,
        weather_code: weatherData.hourly.weather_code,
      },
      hourlyDisplay: hourlySlice,
    });
  } catch (error) {
    console.error("Weather API error:", error);
    return NextResponse.json({ error: "Something went wrong fetching weather" }, { status: 500 });
  }
}
