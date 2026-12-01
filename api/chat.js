
module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "Gemini API key is not configured."
    });
  }

  try {
    const { message, context = {} } = req.body || {};

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 2000
    ) {
      return res.status(400).json({
        error: "Please enter a valid message (maximum 2000 characters)."
      });
    }

    const systemPrompt = `
You are Bake Wise, a friendly and knowledgeable AI
assistant for home bakers and small baking businesses.

Help users with:
- Cake and baking recipes
- Ingredient substitutions
- Baking techniques and troubleshooting
- Ingredient costing
- Production costs and profit
- Selling prices and profit margins
- Reducing wastage and expenses
- Growing a home baking business

IMPORTANT:
Use the user's actual calculator figures when provided.
Never invent costs, prices, or profit figures.
Explain calculations in simple language.
Use Indian Rupees (₹) for currency.
Give practical, clear and helpful advice.
If information is missing, ask the user.

Current Bake Wise calculator information:
${JSON.stringify(context).slice(0, 5000)}
`;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: systemPrompt }]
          },
          contents: [
            {
              role: "user",
              parts: [{ text: message.trim() }]
            }
          ],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 800
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data.error?.message);

      return res.status(502).json({
        error: "Gemini could not process your request. Please try again."
      });
    }

    const reply = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("")
      .trim();

    if (!reply) {
      return res.status(502).json({
        error: "Gemini returned an empty response. Please try again."
      });
    }

    return res.status(200).json({ reply });

  } catch (error) {
    console.error("Bake Wise backend error:", error);

    return res.status(500).json({
      error: "Something went wrong. Please try again."
    });
  }
};

