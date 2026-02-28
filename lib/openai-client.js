// lib/openai-client.js
const OpenAI = require('openai');
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function generateCluesBatch(answers, difficulty='medium') {
  // Batch prompt: request JSON array. Use temperature=0 for deterministic results.
  const prompt = `You are a concise crossword clue writer.
For each answer in the list, produce a JSON object with fields:
{"answer":"...","clue":"single short clue (no uses of the answer)","hint":"short hint (<=6 words)","difficulty":"easy|medium|hard"}
Return a valid JSON array only.

Difficulty context: ${difficulty}

Answers:
${JSON.stringify(answers)}
`;

  const resp = await client.responses.create({
    model: "gpt-4o-mini",
    input: prompt,
    temperature: 0
  });

  // openai responses API returns structured content in resp.output; find text
  const text = resp.output?.[0]?.content?.map(c => c.text).join('') || resp.output_text || '';
  try {
    const parsed = JSON.parse(text);
    return parsed;
  } catch (err) {
    // fallback: simple single-clue generation loop
    // NOTE: in prod, you should robustly retry / validate
    console.warn('OpenAI parse failed', err);
    return answers.map(a => ({answer: a, clue: `Definition of ${a}`, hint: `see ${a}`, difficulty}));
  }
}

module.exports = { generateCluesBatch };