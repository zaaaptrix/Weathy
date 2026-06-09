function pickFromBdcAdministrative(localityInfo) {
  const admin = localityInfo?.administrative;
  if (!Array.isArray(admin) || admin.length === 0) return null;

  const cityEntry = admin.find(
    (a) =>
      a.description?.toLowerCase().includes("city") ||
      a.description?.toLowerCase().includes("municipality")
  );
  if (cityEntry?.name) return cityEntry.name.replace(/ district$/i, "").trim();

  const populated = [...admin]
    .filter((a) => a.adminLevel >= 6)
    .sort((a, b) => (b.order ?? 0) - (a.order ?? 0));

  if (populated[0]?.name) {
    return populated[0].name.replace(/ district$/i, "").replace(/ Muncipal Corporation$/i, "").trim();
  }

  return null;
}

export function resolveLocationName(geo) {
  if (!geo) return "Unknown Location";

  const locality =
    geo.city ||
    geo.town ||
    geo.municipality ||
    geo.suburb ||
    geo.neighbourhood ||
    geo.village ||
    geo.hamlet ||
    geo.locality;

  const parts = [];
  if (locality) parts.push(locality);

  const region = geo.state || geo.principalSubdivision || geo.region;
  if (region && region !== locality) parts.push(region);

  if (parts.length > 0) return parts.join(", ");

  if (geo.display_name) {
    const segments = geo.display_name.split(",").map((s) => s.trim());
    const citySegment = segments.find(
      (s, i) => i > 0 && !s.match(/^\d/) && s.length > 2
    );
    if (citySegment) return `${citySegment}, ${segments[segments.length - 1]}`;
    return segments.slice(0, 2).join(", ");
  }

  return "Unknown Location";
}

export async function reverseGeocode(lat, lon) {
  const results = await Promise.allSettled([
    reverseGeocodeNominatim(lat, lon),
    reverseGeocodeBigDataCloud(lat, lon),
  ]);

  const names = results
    .filter((r) => r.status === "fulfilled" && r.value)
    .map((r) => r.value);

  if (names.length === 0) return { city: "Unknown Location", source: "none" };

  const withCity = names.find((n) => n.city && !n.city.includes("Unknown"));
  return withCity || names[0];
}

async function reverseGeocodeNominatim(lat, lon) {
  const nomUrl = new URL("https://nominatim.openstreetmap.org/reverse");
  nomUrl.searchParams.set("lat", lat);
  nomUrl.searchParams.set("lon", lon);
  nomUrl.searchParams.set("format", "json");
  nomUrl.searchParams.set("addressdetails", "1");
  nomUrl.searchParams.set("zoom", "14");
  nomUrl.searchParams.set("accept-language", "en");

  const nomRes = await fetch(nomUrl.toString(), {
    headers: { "User-Agent": "Weathy/1.0 (weather-app)" },
    next: { revalidate: 3600 },
  });

  if (!nomRes.ok) return null;

  const data = await nomRes.json();
  const addr = data.address || {};

  return {
    city: resolveLocationName({
      city: addr.city,
      town: addr.town,
      municipality: addr.municipality,
      suburb: addr.suburb,
      neighbourhood: addr.neighbourhood,
      village: addr.village,
      state: addr.state,
      display_name: data.display_name,
    }),
    source: "nominatim",
  };
}

async function reverseGeocodeBigDataCloud(lat, lon) {
  const bdcUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`;
  const bdcRes = await fetch(bdcUrl, { next: { revalidate: 3600 } });

  if (!bdcRes.ok) return null;

  const data = await bdcRes.json();
  const adminCity = pickFromBdcAdministrative(data.localityInfo);

  return {
    city: resolveLocationName({
      city: adminCity || data.city,
      locality: data.locality,
      principalSubdivision: data.principalSubdivision,
      countryName: data.countryName,
    }),
    source: "bigdatacloud",
  };
}
