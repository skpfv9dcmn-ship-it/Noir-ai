
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { prompt } = req.body || {};

    if (!prompt || typeof prompt !== "string") {
      return res.status(400).json({ error: "Video prompt is required" });
    }

    const apiKey = process.env.KLING_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "Kling API key is not configured"
      });
    }

    const response = await fetch(
      "https://api-singapore.klingai.com/text-to-video/kling-3.0",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt,
          settings: {
            duration: 5,
            resolution: "1080p",
            aspect_ratio: "16:9"
          }
        })
      }
    );

    const data = await response.json();

    return res.status(response.status).json(data);

  } catch (error) {
    return res.status(500).json({
      error: "Video generation request failed"
    });
  }
}
