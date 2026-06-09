import { NextResponse } from "next/server";

function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "";
}

function isPrivateIp(ip) {
  if (!ip) return true;
  if (ip === "::1" || ip === "127.0.0.1" || ip.startsWith("192.168.")) return true;
  if (ip.startsWith("10.") || ip.startsWith("172.")) return true;
  if (ip.startsWith("fc") || ip.startsWith("fd") || ip.startsWith("fe80")) return true;
  return false;
}

async function fetchFromIpWhoIs(ip) {
  const url = ip ? `https://ipwho.is/${ip}` : "https://ipwho.is/";
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) return null;

  const data = await res.json();
  if (!data.success) return null;

  return {
    lat: data.latitude,
    lon: data.longitude,
    city: data.city,
    region: data.region,
    country: data.country,
    source: "ipwhois",
  };
}

async function fetchFromIpApi(ip) {
  const base = ip
    ? `http://ip-api.com/json/${ip}`
    : "http://ip-api.com/json";
  const url = `${base}?fields=status,message,lat,lon,city,regionName,country`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) return null;

  const data = await res.json();
  if (data.status !== "success") return null;

  return {
    lat: data.lat,
    lon: data.lon,
    city: data.city,
    region: data.regionName,
    country: data.country,
    source: "ip-api",
  };
}

export async function GET(request) {
  try {
    const rawIp = getClientIp(request);
    const ip = isPrivateIp(rawIp) ? null : rawIp;

    const result =
      (await fetchFromIpWhoIs(ip)) ||
      (await fetchFromIpApi(ip));

    if (!result) {
      return NextResponse.json({ error: "IP location unavailable" }, { status: 502 });
    }

    return NextResponse.json({
      lat: result.lat,
      lon: result.lon,
      city: result.city,
      region: result.region,
      country: result.country,
      source: result.source,
    });
  } catch (error) {
    console.error("IP location error:", error);
    return NextResponse.json({ error: "IP location failed" }, { status: 500 });
  }
}
