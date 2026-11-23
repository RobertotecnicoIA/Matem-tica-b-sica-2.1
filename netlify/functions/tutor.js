export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: { message: "Variável GEMINI_API_KEY não configurada no Netlify." } })
    };
  }

  try {
    const { systemPrompt, contents } = JSON.parse(event.body);
    const models = ["gemini-2.5-flash-lite", "gemini-3.8-flash", "gemini-2.5-flash"];

    let lastError = "Falha ao consultar a API do Gemini.";

    for (const model of models) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents
          })
        }
      );

      const data = await response.json();

      if (response.ok) {
        return {
          statusCode: 200,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
        };
      }

      lastError = data.error?.message || `Erro HTTP ${response.status}`;
      if (![404, 429, 503].includes(response.status) && !/high demand|overloaded|unavailable/i.test(lastError)) {
        return {
          statusCode: response.status,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ error: { message: lastError } })
        };
      }
    }

    return {
      statusCode: 503,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: { message: lastError } })
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: { message: err.message } })
    };
  }
}