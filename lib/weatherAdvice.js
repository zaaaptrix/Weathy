export function generateAdvice(weather) {
  const {
    temperature,
    apparentTemperature,
    windSpeed,
    rainProbability,
    weatherCode,
    hourly,
  } = weather;

  const tips = [];
  let goOutStatus = "good";
  let goOutMessage = "Great day to go out!";

  if (rainProbability > 60 || windSpeed > 40) {
    goOutStatus = "bad";
    goOutMessage = "Stay in — conditions aren't ideal right now.";
  } else if (rainProbability > 35 || windSpeed > 25) {
    goOutStatus = "caution";
    goOutMessage = "You can go out, but be prepared for changing conditions.";
  }

  if (rainProbability > 40) {
    tips.push({ icon: "umbrella", text: "Take an umbrella — rain is likely." });
  }

  if (temperature < 10 || apparentTemperature < 8) {
    tips.push({ icon: "jacket", text: "Wear a warm jacket — it's quite cold." });
  } else if (temperature < 18 || apparentTemperature < 15) {
    tips.push({ icon: "jacket", text: "A light jacket would be comfortable." });
  }

  if (temperature > 35) {
    tips.push({ icon: "water", text: "Stay hydrated — it's very hot outside." });
  }

  if (windSpeed > 30) {
    tips.push({ icon: "wind", text: "Strong winds expected — hold onto loose items." });
  }

  if (weatherCode >= 45 && weatherCode <= 48) {
    tips.push({ icon: "fog", text: "Low visibility due to fog — drive carefully." });
  }

  if (weatherCode >= 95) {
    tips.push({ icon: "thunder", text: "Thunderstorm alert — avoid open areas." });
  }

  if (tips.length === 0) {
    tips.push({ icon: "sun", text: "Perfect weather — enjoy your day!" });
  }

  const clearTime = findClearTime(hourly);

  return {
    goOutStatus,
    goOutMessage,
    tips,
    clearTime,
  };
}

function findClearTime(hourly) {
  if (!hourly?.time?.length) return null;

  const now = new Date();
  const threshold = 25;

  for (let i = 0; i < hourly.time.length; i++) {
    const hourTime = new Date(hourly.time[i]);
    if (hourTime <= now) continue;

    const rainProb = hourly.precipitation_probability?.[i] ?? 0;
    if (rainProb < threshold) {
      const diffMs = hourTime - now;
      const diffHours = Math.round(diffMs / (1000 * 60 * 60));
      if (diffHours <= 1) return "Weather should clear up very soon.";
      if (diffHours < 24) return `Weather should clear up in about ${diffHours} hours.`;
      return `Weather should clear up by ${hourTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}.`;
    }
  }

  return "Rain may persist for a while — check back later.";
}

export function buildRuleBasedSummary(weather, advice) {
  const { city, temperature, condition, rainProbability, windSpeed } = weather;
  const umbrella = rainProbability > 40 ? "Yes, carry an umbrella." : "No umbrella needed.";
  const clear = advice.clearTime || "Skies look clear ahead.";

  return `In ${city}, it's ${temperature}°C and ${condition.toLowerCase()} with ${rainProbability}% chance of rain. ${umbrella} ${advice.goOutMessage} ${clear}`;
}
