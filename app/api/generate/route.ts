import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const { dataset } = await request.json();
  if (!dataset) {
    return Response.json({ error: "Dataset is required" }, { status: 400 });
  }

  const systemPrompt = `You are an expert data scientist specializing in geographic data visualization. Return ONLY valid JSON with this exact structure: {
  "heatmapConfig": {
    "center": [latitude, longitude],
    "zoom": number,
    "colorScale": ["#color1", "#color2", "#color3"],
    "intensityRange": [minIntensity, maxIntensity],
    "radiusPixels": number
  },
  "dataPoints": [{"lat": number, "lng": number, "weight": number, "label": "string"}],
  "insights": ["insight1", "insight2", "insight3"],
  "summary": "string",
  "regions": [{"name": "string", "count": number, "avgIntensity": number, "topLocations": ["loc1", "loc2"]}]
}`;

  const messages = [
    { role: "system", content: systemPrompt },
    { role: "user", content: `Analyze this geographic dataset:\n\n${dataset}` },
  ];

  const apiKey = process.env.OPENAI_API_KEY;
  const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({ model: "deepseek-chat", messages, temperature: 0.3 }),
  });

  if (!response.ok) {
    return Response.json({ error: await response.text() }, { status: response.status });
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content ?? "";
  try {
    return Response.json(JSON.parse(content));
  } catch {
    return Response.json({ raw: content });
  }
}
