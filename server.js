import express from "express";
import fetch from "node-fetch";

const app = express();

app.get("/api/search", async (req, res) => {
  const { q, engine = "google", safe = "active", page = 0 } = req.query;
  const serpapiKey = "a4a8bbd86ccd4bffb62f4b234c49bc0d351c0b5a65262bf3afbcc22b473e8c0f";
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
  }

  try {
    const r = await fetch(`https://serpapi.com/search.json?${params}`);
    const data = await r.json();
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Search failed" });
  }
});

app.use(express.static(".")); // Serve HTML from current folder

app.listen(8080, () => console.log("Server running at http://127.0.0.1:8080"));
