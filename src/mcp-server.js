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
const defaultModel = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

server.addTool({
  name: 'ask_ai',
  description: 'Get a helpful answer from an AI model. Provide a user prompt and optional system instruction and model.',
  inputSchema: {
    type: 'object',
    properties: {
      prompt: { type: 'string', description: 'User prompt/question.' },
      system: { type: 'string', description: 'Optional system instruction to steer the assistant.' },
      model: { type: 'string', description: 'Optional Gemini model, defaults to gemini-2.5-flash.' }
    },
    required: ['prompt']
  },
  async handler({ prompt, system, model }) {
    try {
      const modelInstance = genAI.getGenerativeModel({ 
        model: model || defaultModel,
        generationConfig: {
          temperature: 0.2,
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
    } catch (error) {
      let errorMessage = error.message || 'Failed to generate response';
      
      // Provide helpful error messages
      if (errorMessage.includes('429') || errorMessage.includes('Quota exceeded') || errorMessage.includes('RATE_LIMIT_EXCEEDED')) {
        if (errorMessage.includes('quota_limit_value":"0"')) {
          errorMessage = 'API Quota Error: Your Gemini API key has no quota allocated. Please check Google Cloud Console, enable the Generative Language API, and request a quota increase.';
        } else {
          errorMessage = 'Rate Limit Exceeded: Too many requests. Please wait and try again.';
        }
      } else if (errorMessage.includes('401') || errorMessage.includes('API key')) {
        errorMessage = 'Invalid API Key: Please check your GEMINI_API_KEY configuration.';
      }
      
      return {
        content: [
          {
            type: 'text',
            text: `Error: ${errorMessage}`
          }
        ],
        isError: true
      };
    }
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


