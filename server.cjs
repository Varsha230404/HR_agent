const express = require("express");
const dotenv = require("dotenv");
const Groq = require("groq-sdk");

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static("public"));

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.post("/ask", async (req, res) => {
  try {
    const question = req.body.question;

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",   // Fast + free
      messages: [
        { role: "system", content: "You are an HR Assistant. Answer simply." },
        { role: "user", content: question }
      ]
    });

    return res.json({
      answer: completion.choices[0].message.content
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Groq API error: " + err });
  }
});

app.listen(3000, () => {
  console.log("Running on http://localhost:3000");
});