import 'dotenv/config';
import express from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const defaultModel = process.env.GEMINI_MODEL || 'gemini-pro';

// API endpoint for chat
app.post('/api/chat', async (req, res) => {
  try {
    const { prompt, system, model, temperature } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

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

    res.json({ response: text });
  } catch (error) {
    console.error('Error generating content:', error);
    res.status(500).json({ error: error.message || 'Failed to generate response' });
  }
});

// Serve index.html for root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
  console.log(`\n🚀 Server running at http://localhost:${PORT}`);
  console.log(`📝 Open your browser and navigate to the URL above\n`);
});

