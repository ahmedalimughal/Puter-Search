export default async function handler(req, res) {
  const { q, engine = "google", safe = "active", page = 0 } = req.query;

  const serpapiKey = process.env.SERPAPI_KEY; // API key env vars me rakho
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
    const data = await r.json();
    res.setHeader("Access-Control-Allow-Origin", "*"); // CORS allow
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: "Search failed" });
  }
}
