import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

export const ai = genkit({
  plugins: [googleAI({models: [model], apiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY})],
  model: 'googleai/' + model,
});
