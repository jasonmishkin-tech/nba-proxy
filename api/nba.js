export default async function handler(req, res) {
  try {
    // Get today’s date in YYYY-MM-DD format
    const date = req.query.date || new Date().toISOString().split("T")[0];

    // balldontlie API URL with today’s date
    const url = `https://api.balldontlie.io/v1/games?dates[]=${date}&per_page=100`;

    // Fetch from balldontlie using your API key
    const response = await fetch(url, {
      headers: {
        "Authorization": "f7cc3675-7ae5-468d-96b6-7f6688c2208a", // your API key
        "Accept": "application/json"
      }
    });

    // Parse JSON data
    const data = await response.json();

    // Allow CORS so Mtoko in Caffeine can fetch
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(200).json(data);
  } catch (err) {
    // Error handling
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(500).json({ error: err.message });
  }
}

