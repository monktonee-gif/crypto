import 'dotenv/config';
import express from 'express';
import OpenAI from 'openai';

const app = express();
const port = process.env.PORT || 3000;
const model = process.env.MODEL || 'gpt-4.1-mini';

if (!process.env.OPENAI_API_KEY) {
  console.error('Missing OPENAI_API_KEY. Add it to your .env file.');
  process.exit(1);
}

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.use(express.json({ limit: '1mb' }));
app.use(express.static('public'));

app.post('/api/chat', async (req, res) => {
  const { messages } = req.body;

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'messages must be a non-empty array.' });
  }

  try {
    const response = await client.responses.create({
      model,
      input: messages,
      temperature: 0.7
    });

    const text = response.output_text?.trim() || 'I could not generate a response.';
    res.json({ text, model });
  } catch (error) {
    console.error('OpenAI API error:', error);
    res.status(500).json({ error: 'Failed to generate response from the model.' });
  }
});

app.listen(port, () => {
  console.log(`Chatbot running at http://localhost:${port}`);
  console.log(`Using model: ${model}`);
});
