import WeatherIcon from "./WeatherIcon";

export default function HourlyForecast({ hourly }) {
  if (!hourly?.length) return null;

  return (
    <div className="bg-white/15 backdrop-blur-xl border border-white/20 rounded-3xl p-5 md:p-6 shadow-2xl">
      <h2 className="text-white/70 text-sm font-medium uppercase tracking-wider mb-4">
        Hourly Forecast
      </h2>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
        {hourly.slice(0, 12).map((hour) => (
          <div
            key={hour.time}
            className="flex flex-col items-center gap-2 bg-white/10 rounded-2xl p-3 min-w-[72px] shrink-0"
          >
            <p className="text-white/60 text-xs">{hour.hour}</p>
            <WeatherIcon code={hour.weatherCode} size={28} className="text-white/80" />
            <p className="text-white font-semibold text-sm">{hour.temperature}°</p>
            {hour.rainProbability > 10 && (
              <p className="text-blue-200 text-xs">{hour.rainProbability}%</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
