import { NextResponse } from "next/server";
import { generateAdvice, buildRuleBasedSummary } from "@/lib/weatherAdvice";

export async function POST(request) {
  try {
    const weather = await request.json();
    const advice = generateAdvice(weather);

    let aiSummary = buildRuleBasedSummary(weather, advice);

    const apiKey = process.env.OPENAI_API_KEY;
    if (apiKey) {
      try {
        const prompt = `Given this weather forecast for ${weather.city}:
- Temperature: ${weather.temperature}°C (feels like ${weather.apparentTemperature}°C)
- Condition: ${weather.condition}
- Rain probability: ${weather.rainProbability}%
- Wind speed: ${weather.windSpeed} km/h
- Go out advice: ${advice.goOutMessage}
- Clear time: ${advice.clearTime || "N/A"}

Write a friendly 2-sentence human summary answering: should I carry an umbrella? When will it clear up? Should I go out?`;

        const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
            max_tokens: 150,
            temperature: 0.7,
          }),
        });

        if (aiRes.ok) {
          const aiData = await aiRes.json();
          aiSummary = aiData.choices?.[0]?.message?.content || aiSummary;
        }
      } catch {
        // Fall back to rule-based summary
      }
    }

    return NextResponse.json({ ...advice, aiSummary });
  } catch (error) {
    console.error("Advice API error:", error);
    return NextResponse.json({ error: "Failed to generate advice" }, { status: 500 });
  }
}
