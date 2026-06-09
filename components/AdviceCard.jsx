import {
  IoUmbrella,
  IoShirt,
  IoWater,
  IoWarning,
  IoCheckmarkCircle,
  IoCloseCircle,
  IoAlertCircle,
  IoSunny,
  IoThunderstorm,
} from "react-icons/io5";

const TIP_ICONS = {
  umbrella: IoUmbrella,
  jacket: IoShirt,
  water: IoWater,
  wind: IoWarning,
  fog: IoWarning,
  thunder: IoThunderstorm,
  sun: IoSunny,
};

const STATUS_CONFIG = {
  good: {
    icon: IoCheckmarkCircle,
    label: "Good to Go!",
    bg: "bg-emerald-500/20 border-emerald-400/30",
    text: "text-emerald-300",
    badge: "bg-emerald-500/30",
  },
  caution: {
    icon: IoAlertCircle,
    label: "Go with Caution",
    bg: "bg-amber-500/20 border-amber-400/30",
    text: "text-amber-300",
    badge: "bg-amber-500/30",
  },
  bad: {
    icon: IoCloseCircle,
    label: "Stay In",
    bg: "bg-red-500/20 border-red-400/30",
    text: "text-red-300",
    badge: "bg-red-500/30",
  },
};

export default function AdviceCard({ advice, isLoading }) {
  if (isLoading) {
    return (
      <div className="bg-white/15 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl animate-pulse">
        <div className="h-6 bg-white/10 rounded w-1/3 mb-4" />
        <div className="h-4 bg-white/10 rounded w-full mb-2" />
        <div className="h-4 bg-white/10 rounded w-2/3" />
      </div>
    );
  }

  if (!advice) return null;

  const status = STATUS_CONFIG[advice.goOutStatus] || STATUS_CONFIG.good;
  const StatusIcon = status.icon;

  return (
    <div className="space-y-4">
      <div
        className={`backdrop-blur-xl border rounded-3xl p-6 shadow-2xl ${status.bg}`}
      >
        <div className="flex items-center gap-3 mb-3">
          <div className={`p-2 rounded-xl ${status.badge}`}>
            <StatusIcon className={`text-2xl ${status.text}`} />
          </div>
          <div>
            <h2 className={`text-xl font-bold ${status.text}`}>{status.label}</h2>
            <p className="text-white/70 text-sm mt-0.5">{advice.goOutMessage}</p>
          </div>
        </div>

        {advice.clearTime && (
          <p className="text-white/60 text-sm bg-white/5 rounded-xl px-4 py-2 mt-2">
            🕐 {advice.clearTime}
          </p>
        )}
      </div>

      <div className="bg-white/15 backdrop-blur-xl border border-white/20 rounded-3xl p-5 md:p-6 shadow-2xl">
        <h3 className="text-white/70 text-sm font-medium uppercase tracking-wider mb-4">
          What to Bring
        </h3>
        <div className="space-y-3">
          {advice.tips.map((tip, i) => {
            const TipIcon = TIP_ICONS[tip.icon] || IoSunny;
            return (
              <div key={i} className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3">
                <TipIcon className="text-white/70 text-xl shrink-0" />
                <p className="text-white/90 text-sm">{tip.text}</p>
              </div>
            );
          })}
        </div>
      </div>

      {advice.aiSummary && (
        <div className="bg-white/15 backdrop-blur-xl border border-white/20 rounded-3xl p-5 md:p-6 shadow-2xl">
          <h3 className="text-white/70 text-sm font-medium uppercase tracking-wider mb-3">
            AI Weather Summary
          </h3>
          <p className="text-white/90 leading-relaxed">{advice.aiSummary}</p>
        </div>
      )}
    </div>
  );
}
