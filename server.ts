import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Initialize Gemini AI SDK securely on the server side
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || '',
  });

  // API endpoint for AI event planning and suggestions with input validation & sanitization
  app.post('/api/ai/generate', async (req, res) => {
    try {
      const { prompt, systemInstruction } = req.body;
      
      if (!prompt || typeof prompt !== 'string') {
        return res.status(400).json({ error: 'Valid prompt string is required' });
      }

      const sanitizedPrompt = prompt.trim().slice(0, 5000);
      if (sanitizedPrompt.length === 0) {
        return res.status(400).json({ error: 'Prompt cannot be empty' });
      }

      const sanitizedSystemInstruction = typeof systemInstruction === 'string' 
        ? systemInstruction.trim().slice(0, 1000) 
        : undefined;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: sanitizedPrompt,
        config: {
          systemInstruction: sanitizedSystemInstruction || 'You are an expert AI Event Planner and Management assistant. Provide detailed, creative, structured, and actionable event planning advice, budgets, timelines, checklists, and recommendations. IMPORTANT: Write your response in clean, beautifully formatted human-readable markdown prose with bold highlights and bullet points. Never output raw JSON code blocks.',
          temperature: 0.7,
        }
      });

      res.json({ result: response.text });
    } catch (error: any) {
      console.error('Gemini API Error:', error.message || error);
      res.status(500).json({ error: 'Failed to generate AI response. Please try again later.' });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  const port = 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${port}`);
  });
}

startServer();
