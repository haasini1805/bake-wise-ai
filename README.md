 Bake Wise – AI Pricing and Profit Assistant
 
**Live demo:** https://bake-wise-ai.vercel.app
 
Bake Wise helps home bakers find the *true* cost of each bake, see whether they are making a profit or a loss, and get a recommended selling price for the margin they want.
 
## Features
- **Recipe input:** ingredients with quantity used, pack size and price, plus labour, electricity/gas, packaging, decoration and wastage.
- **Cost analysis:** total cost, profit or loss per item, margin and markup, a recommended price for a target margin, and a bar chart of the biggest cost drivers.
- **AI assistant:** ask questions such as "Why am I making a loss?" or "price for 30% margin". Questions go to Google Gemini together with your current costing figures. If the AI is unavailable, the built-in calculator replies are used instead.
## How it works
- `index.html` – the whole website (design, calculator and chat).
- `api/chat.js` – a Vercel serverless function that calls the Google Gemini API. The API key is kept on the server and never appears in the page code.
## Run / deploy
1. Push this repository to GitHub and import it into [Vercel](https://vercel.com).
2. Get a free key from [Google AI Studio](https://aistudio.google.com).
3. In Vercel go to **Settings → Environment Variables**, add `GEMINI_API_KEY`, then **Redeploy**.
4. (Optional) set `GEMINI_MODEL` to choose a different Gemini model.
## Try it
Open the live demo, keep or edit the sample ingredients, click **Calculate costs**, then ask the assistant: *"What should I charge?"*
 
## Known limitations
- Prototype only. The sample ingredient prices are assumed for demonstration and are not real bakery data.
- Suggested prices are a guide, not a guarantee. Prices vary by city and ingredient brand.
- AI answers can contain mistakes; check important calculations in a spreadsheet. The cost analysis section is calculated by the page itself, not by the AI.
- Recipes are not saved between visits, and there is no voice or local-language input yet (future scope).
## Project context
Built for the AICW fellowship. Supports SDG 5 (Gender Equality) and SDG 8 (Decent Work and Economic Growth).
 
