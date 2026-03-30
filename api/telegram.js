export default async function handler(req, res) {
  const { method, token, ...params } = req.query;
  const body = req.body;

  if (!token || !method) {
    return res.status(400).json({ error: "Missing token or method" });
  }

  // Build URL with offset/timeout params for getUpdates
  const queryString = new URLSearchParams(params).toString();
  const telegramUrl = `https://api.telegram.org/bot${token}/${method}${queryString ? '?' + queryString : ''}`;

  try {
    const options = {
      method: req.method,
      headers: { "Content-Type": "application/json" },
    };

    if (req.method === "POST" && body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(telegramUrl, options);
    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
