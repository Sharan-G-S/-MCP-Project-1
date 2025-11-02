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
const defaultModel = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

// API endpoint for chat
app.post('/api/chat', async (req, res) => {
  try {
    const { prompt, system, model } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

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

    res.json({ response: text });
  } catch (error) {
    console.error('Error generating content:', error);
    
    let errorMessage = error.message || 'Failed to generate response';
    let statusCode = 500;
    
    // Handle specific API errors with helpful messages
    if (errorMessage.includes('429') || errorMessage.includes('Quota exceeded') || errorMessage.includes('RATE_LIMIT_EXCEEDED')) {
      statusCode = 429;
      if (errorMessage.includes('quota_limit_value":"0"')) {
        errorMessage = 'API Quota Error: Your Gemini API key has no quota allocated (quota limit is 0). Please:\n\n' +
          '1. Check that the Generative Language API is enabled in Google Cloud Console\n' +
          '2. Verify your API key has proper permissions\n' +
          '3. Request a quota increase at: https://cloud.google.com/docs/quotas/help/request_increase\n' +
          '4. Try creating a new API key from: https://makersuite.google.com/app/apikey';
      } else {
        errorMessage = 'Rate Limit Exceeded: Too many requests. Please wait a minute and try again.';
      }
    } else if (errorMessage.includes('401') || errorMessage.includes('API key')) {
      statusCode = 401;
      errorMessage = 'Invalid API Key: Please check your GEMINI_API_KEY in the .env file.';
    }
    
    res.status(statusCode).json({ error: errorMessage });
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

