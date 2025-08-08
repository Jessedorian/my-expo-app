// index.js
import 'dotenv/config'; // <-- add this as the very first import

import bodyParser from 'body-parser';
import cors from 'cors';
import express from 'express';
import OpenAI from 'openai';

const app = express();
app.use(cors());
app.use(bodyParser.json());

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post('/generate', async (req, res) => {
  try {
    const { age, theme, characters, lesson, funny } = req.body;

    const messages = [
      { role: 'system', content: 'You write short, funny, age-appropriate bedtime stories with simple language and dialogue like “Name: \\"quote\\"”. Keep it warm, kind, and easy to read aloud.' },
      { role: 'user', content: `Create a bedtime story.\nAge: ${age}\nTheme: ${theme}\nCharacters: ${characters}\nLesson: ${lesson}\nFunny: ${funny}\nRules: Use simple words; dialogue lines start with the character name.` },
    ];

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages,
      temperature: 0.8,
      max_tokens: 600,
    });

    const story = completion.choices[0]?.message?.content?.trim() || 'Oops, no story generated.';
    res.json({ story });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Story generation failed' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`API listening on http://0.0.0.0:${PORT}`);
});

app.get('/health', (req, res) => res.json({ ok: true }));