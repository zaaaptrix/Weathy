import WeatherIcon from "./WeatherIcon";

export default function ForecastRow({ daily }) {
  return (
    <div className="bg-white/15 backdrop-blur-xl border border-white/20 rounded-3xl p-5 md:p-6 shadow-2xl">
      <h2 className="text-white/70 text-sm font-medium uppercase tracking-wider mb-4">
        5-Day Forecast
      </h2>
      <div className="grid grid-cols-5 gap-2 md:gap-3">
        {daily.map((day) => (
          <div
            key={day.date}
            className="flex flex-col items-center gap-2 bg-white/10 rounded-2xl p-3 hover:bg-white/15 transition-colors"
          >
            <p className="text-white/70 text-xs md:text-sm font-medium">{day.day}</p>
            <WeatherIcon code={day.weatherCode} size={36} className="text-white/80" />
            <div className="text-center">
              <p className="text-white font-semibold text-sm">{day.tempMax}°</p>
              <p className="text-white/50 text-xs">{day.tempMin}°</p>
            </div>
            {day.rainProbability > 20 && (
              <p className="text-blue-200 text-xs">{day.rainProbability}%</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
