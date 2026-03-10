const express = require("express");
const cors = require("cors");
require("dotenv").config();
const Groq = require("groq-sdk");

const app = express();

app.use(cors());
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

app.get("/", (req, res) => {
  res.send("RoleFit backend is running 🚀");
});

app.post("/categorize", async (req, res) => {
  const { jobRole, candidateText } = req.body;

  if (!jobRole || !candidateText) {
    return res.json({ error: "Job role and candidate text required" });
  }

  try {
    const prompt = `
You are an AI hiring evaluator.

Rules:
- Compare candidate skills with job role.
- Give a match score from 0 to 100.
- Convert score to priority:
  80-100 = High
  50-79 = Medium
  0-49 = Low
- Respond ONLY in JSON.

Output format:
{
  "score": number,
  "priority": "High or Medium or Low",
  "reason": "short reason"
}

Job Role:
${jobRole}

Candidate Profile:
${candidateText}
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0,
    });

    const aiText = completion.choices[0].message.content.trim();

    let result;
    try {
      result = JSON.parse(aiText);
    } catch {
      return res.status(500).json({ error: "Invalid AI JSON", raw: aiText });
    }

    res.json(result);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI failed" });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});