export default async function handler(req, res) {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    return res.status(200).end();
  }

  const { q, engine = "google", safe = "active", page = 0 } = req.query;
  const serpapiKey = process.env.SERPAPI_KEY;
  const pageSize = 10;

  const params = new URLSearchParams({
    q,
    api_key: serpapiKey,
    num: String(pageSize),
  });

  if (engine === "google") {
    if (page > 0) params.set("start", String(page * pageSize));
    params.set("engine", "google");
    params.set("safe", safe);
  } else if (engine === "bing") {
    params.set("engine", "bing");
    if (page > 0) params.set("offset", String(page * pageSize));
    params.set("safe", safe === "active" ? "moderate" : "off");
  }

  try {
    const r = await fetch(`https://serpapi.com/search.json?${params}`);
    const text = await r.text();
    console.log("SerpAPI raw response:", text);

    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      data = { error: "Invalid JSON from SerpAPI", raw: text };
    }

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(200).json(data);
  } catch (err) {
    console.error("Search error:", err);
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(500).json({ error: "Search failed" });
  }
}
