export function getWeatherInfo(code) {
  const map = {
    0: { label: "Clear Sky", icon: "clear", mood: "sunny" },
    1: { label: "Mainly Clear", icon: "clear", mood: "sunny" },
    2: { label: "Partly Cloudy", icon: "partly-cloudy", mood: "cloudy" },
    3: { label: "Overcast", icon: "cloudy", mood: "cloudy" },
    45: { label: "Foggy", icon: "fog", mood: "foggy" },
    48: { label: "Depositing Rime Fog", icon: "fog", mood: "foggy" },
    51: { label: "Light Drizzle", icon: "drizzle", mood: "rainy" },
    53: { label: "Moderate Drizzle", icon: "drizzle", mood: "rainy" },
    55: { label: "Dense Drizzle", icon: "drizzle", mood: "rainy" },
    61: { label: "Slight Rain", icon: "rain", mood: "rainy" },
    63: { label: "Moderate Rain", icon: "rain", mood: "rainy" },
    65: { label: "Heavy Rain", icon: "rain", mood: "rainy" },
    71: { label: "Slight Snow", icon: "snow", mood: "snowy" },
    73: { label: "Moderate Snow", icon: "snow", mood: "snowy" },
    75: { label: "Heavy Snow", icon: "snow", mood: "snowy" },
    80: { label: "Slight Showers", icon: "rain", mood: "rainy" },
    81: { label: "Moderate Showers", icon: "rain", mood: "rainy" },
    82: { label: "Violent Showers", icon: "rain", mood: "rainy" },
    95: { label: "Thunderstorm", icon: "thunder", mood: "stormy" },
    96: { label: "Thunderstorm with Hail", icon: "thunder", mood: "stormy" },
    99: { label: "Thunderstorm with Heavy Hail", icon: "thunder", mood: "stormy" },
  };

  return map[code] || { label: "Unknown", icon: "cloudy", mood: "cloudy" };
}

export function getMoodFromCode(code, isDay = 1) {
  const info = getWeatherInfo(code);
  if (!isDay && info.mood === "sunny") return "night";
  return info.mood;
}
