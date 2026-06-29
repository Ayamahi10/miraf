// Cette route protège ta clé API : le navigateur appelle /api/guidance,
// et c'est CE fichier (côté serveur) qui parle à Anthropic.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });

  const { message } = req.body || {};
  if (!message) return res.status(400).json({ error: "missing_message" });

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1000,
        system: "أنت مستشار توجيه تعليمي متخصص في المنظومة التربوية الجزائرية. أجب بالعربية بشكل موجز ومفيد.",
        messages: [{ role: "user", content: message }],
      }),
    });
    const data = await r.json();
    const answer = data.content?.map((b) => b.text || "").join("") || "";
    res.status(200).json({ answer });
  } catch (e) {
    res.status(500).json({ error: "server_error" });
  }
}
