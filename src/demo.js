import 'dotenv/config';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Simple local demo that reuses the same AI logic as the MCP tool
// so you can verify your API key and model produce output without
// needing an external MCP-compatible client.

async function run() {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

  const modelInstance = genAI.getGenerativeModel({
    model,
    generationConfig: {
      temperature: 0.2,
    }
  });

  const prompt = 'You are a concise helpful assistant.\n\nIn one sentence, explain Model Context Protocol (MCP).';

  const result = await modelInstance.generateContent(prompt);
  const response = await result.response;
  const text = response.text() || '(no content)';

  console.log('\nDemo output:\n');
  console.log(text);
}

run().catch((err) => {
  console.error('Demo failed:', err?.message || err);
  process.exit(1);
});


