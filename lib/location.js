export function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function pickBestCoordinates(gps, ip) {
  if (!gps && ip) return { lat: ip.lat, lon: ip.lon, reason: "ip-only" };
  if (gps && !ip) return { lat: gps.lat, lon: gps.lon, accuracy: gps.accuracy, reason: "gps" };
  if (!gps && !ip) return null;

  const distance = haversineKm(gps.lat, gps.lon, ip.lat, ip.lon);
  const gpsAccuracyKm = (gps.accuracy || 0) / 1000;

  const gpsUnreliable = gpsAccuracyKm > 15;
  const bigMismatch = distance > 50;

  if (gpsUnreliable || bigMismatch) {
    return {
      lat: ip.lat,
      lon: ip.lon,
      reason: bigMismatch ? "ip-corrected" : "ip-fallback",
      gpsDistance: Math.round(distance),
    };
  }

  return { lat: gps.lat, lon: gps.lon, accuracy: gps.accuracy, reason: "gps" };
}

export function getLocationNote(reason, gpsDistance) {
  switch (reason) {
    case "ip-corrected":
      return `Location corrected to your city (browser was ~${gpsDistance} km off).`;
    case "ip-fallback":
      return "Using network-based location — browser GPS was inaccurate.";
    case "ip-only":
      return "Using network-based location.";
    default:
      return null;
  }
}
