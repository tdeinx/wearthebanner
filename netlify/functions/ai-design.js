exports.handler = async function(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const { vibe } = JSON.parse(event.body || '{}');

  if (!vibe) {
    return { statusCode: 400, body: JSON.stringify({ error: 'No vibe provided' }) };
  }

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 400,
      system: `You are a uniform design AI for Wear The Banner, a custom sportswear company. Given a vibe description, output ONLY valid JSON with these exact keys:
{
  "c1": "#hexcolor",
  "c2": "#hexcolor",
  "c3": "#hexcolor",
  "c4": "#hexcolor",
  "pattern": "solid|gradient|geo|lightning|camo|stripes|waves|clean",
  "name": "SUGGESTED TEAM NAME (max 12 chars, ALL CAPS)",
  "summary": "One punchy sentence describing the design (max 15 words)"
}
c1=primary jersey color, c2=secondary, c3=accent/trim, c4=numbers and text color.
Rules: make sure c4 is always readable on c1 (light on dark, dark on light). Output ONLY the JSON object, zero extra text.`,
      messages: [{ role: 'user', content: `Design a uniform for this vibe: "${vibe}"` }]
    })
  });

  const data = await response.json();

  if (!response.ok) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'AI request failed', detail: data })
    };
  }

  const text = data.content[0].text.trim().replace(/```json|```/g, '').trim();

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: text
  };
};
