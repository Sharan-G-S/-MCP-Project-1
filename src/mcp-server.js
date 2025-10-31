import 'dotenv/config';

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { GoogleGenerativeAI } from '@google/generative-ai';

const server = new Server(
  { name: 'ai-mcp-starter', version: '0.1.0' },
  {
    capabilities: {
      tools: {}
    }
  }
);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const defaultModel = process.env.GEMINI_MODEL || 'gemini-pro';

server.addTool({
  name: 'ask_ai',
  description: 'Get a helpful answer from an AI model. Provide a user prompt and optional system instruction and model.',
  inputSchema: {
    type: 'object',
    properties: {
      prompt: { type: 'string', description: 'User prompt/question.' },
      system: { type: 'string', description: 'Optional system instruction to steer the assistant.' },
      model: { type: 'string', description: 'Optional Gemini model, defaults to gemini-pro.' },
      temperature: { type: 'number', description: 'Optional temperature 0-2, default 0.2.' }
    },
    required: ['prompt']
  },
  async handler({ prompt, system, model, temperature }) {
    const modelInstance = genAI.getGenerativeModel({ 
      model: model || defaultModel,
      generationConfig: {
        temperature: typeof temperature === 'number' ? temperature : 0.2,
      }
    });

    let fullPrompt = prompt;
    if (system && typeof system === 'string' && system.trim().length > 0) {
      fullPrompt = `${system}\n\n${prompt}`;
    }

    const result = await modelInstance.generateContent(fullPrompt);
    const response = await result.response;
    const text = response.text() || '';

    return {
      content: [
        {
          type: 'text',
          text
        }
      ]
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error('Fatal server error:', err);
  process.exit(1);
});


