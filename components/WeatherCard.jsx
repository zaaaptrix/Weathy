import WeatherIcon from "./WeatherIcon";

export default function WeatherCard({ weather }) {
  return (
    <div className="bg-white/15 backdrop-blur-xl border border-white/20 rounded-3xl p-6 md:p-8 shadow-2xl">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-white/70 text-sm font-medium uppercase tracking-wider">
            Current Weather
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-white mt-1">{weather.city}</h1>
          <p className="text-white/60 text-lg mt-1">{weather.condition}</p>
        </div>
        <div className="flex items-center gap-4">
          <WeatherIcon code={weather.weatherCode} size={80} className="text-white/90 -my-2" />
          <div className="text-right">
            <p className="text-6xl md:text-7xl font-light text-white leading-none">
              {weather.temperature}°
            </p>
            <p className="text-white/60 text-sm mt-1">
              Feels like {weather.apparentTemperature}°
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/10">
        <Stat label="Humidity" value={`${weather.humidity}%`} />
        <Stat label="Wind" value={`${weather.windSpeed} km/h`} />
        <Stat label="Rain Chance" value={`${weather.rainProbability}%`} />
        <Stat label="Precipitation" value={`${weather.precipitation} mm`} />
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="bg-white/10 rounded-xl p-3 text-center">
      <p className="text-white/50 text-xs uppercase tracking-wide">{label}</p>
      <p className="text-white font-semibold text-lg mt-0.5">{value}</p>
    </div>
  );
}
