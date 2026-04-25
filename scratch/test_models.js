import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.VITE_GEMINI_API_KEY);

async function listModels() {
  try {
    const models = await genAI.getGenerativeModel({ model: 'gemini-1.5-flash' }); // Just to test key
    console.log('Testing API key...');
    const result = await models.generateContent('hi');
    console.log('API Key is valid.');
    
    // listModels is not directly available in standard SDK but we can try to guess or use REST
    console.log('Available models might be found via REST but let us try gemini-2.0-flash as fallback if 3 fails.');
  } catch (e) {
    console.error('Error:', e);
  }
}

listModels();
