// server.js

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const { OpenAI } = require('openai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// ✅ Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public'))); // serve static frontend files

// ✅ OpenAI setup
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// ✅ Feedback Route
app.post('/get-feedback', async (req, res) => {
  const { essay } = req.body;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: `
You are a certified IELTS writing examiner. Evaluate the following Academic IELTS Writing Task 2 essay based on the official IELTS public band descriptors.

Use this structure:
1. Task Response
2. Coherence and Cohesion
3. Lexical Resource
4. Grammatical Range and Accuracy

For each criterion:
- Give a rounded-up band score (e.g., 6.5 or 7).
- Give up to 3 pieces of feedback using this format:
  <mark>[what was wrong]</mark> ➜ To fix it: <strong>[correction or suggestion]</strong>

At the end, write:
The most important thing to fix: <strong>[summary]</strong>

Then insert the corrected essay below using this delimiter:

---CORRECTED ESSAY---

Revise the essay using <mark>highlighted</mark> errors and [bracketed] corrections.
          `.trim(),
        },
        { role: 'user', content: essay },
      ],
    });

    const feedback = response.choices[0].message.content;
    console.log("✅ OpenAI Response:\n", feedback);
    res.json({ feedback });

  } catch (error) {
    console.error("❌ Error:", error);
    res.status(500).json({ error: 'Something went wrong while generating feedback.' });
  }
});

// ✅ Catch-all route for index.html (for deployment)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
