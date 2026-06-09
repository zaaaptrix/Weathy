import { NextResponse } from "next/server";

function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "";
}

export async function GET(request) {
  try {
    const ip = getClientIp(request);

    const url = ip
      ? `https://ipapi.co/${ip}/json/`
      : "https://ipapi.co/json/";

    const res = await fetch(url, { next: { revalidate: 3600 } });

    if (!res.ok) {
      return NextResponse.json({ error: "IP location unavailable" }, { status: 502 });
    }

    const data = await res.json();

    if (data.error) {
      return NextResponse.json({ error: data.reason || "IP location failed" }, { status: 502 });
    }

    return NextResponse.json({
      lat: data.latitude,
      lon: data.longitude,
      city: data.city,
      region: data.region,
      country: data.country_name,
      source: "ip",
    });
  } catch (error) {
    console.error("IP location error:", error);
    return NextResponse.json({ error: "IP location failed" }, { status: 500 });
  }
}
