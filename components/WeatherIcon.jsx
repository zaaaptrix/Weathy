"use client";

import {
  WiDaySunny,
  WiCloud,
  WiCloudy,
  WiRain,
  WiSnow,
  WiThunderstorm,
  WiFog,
  WiSprinkle,
} from "react-icons/wi";
import { getWeatherInfo } from "@/lib/weatherCodes";

const ICONS = {
  clear: WiDaySunny,
  "partly-cloudy": WiCloudy,
  cloudy: WiCloud,
  drizzle: WiSprinkle,
  rain: WiRain,
  snow: WiSnow,
  thunder: WiThunderstorm,
  fog: WiFog,
};

export default function WeatherIcon({ code, size = 64, className = "" }) {
  const info = getWeatherInfo(code);
  const Icon = ICONS[info.icon] || WiCloud;

  return <Icon size={size} className={className} />;
}
