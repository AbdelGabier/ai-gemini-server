import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const GEMINI_KEY = process.env.GEMINI_KEY;

app.post("/ask", async (req, res) => {
  try {
    const question = req.body.question;

    if (!question || question.length > 300) {
      return res.json({ answer: "سؤال غير صالح" });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            { parts: [{ text: question }] }
          ]
        })
      }
    );

    const data = await response.json();
    const answer =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "لم أستطع الرد الآن";

    res.json({ answer });
  } catch {
    res.json({ answer: "خطأ في السيرفر" });
  }
});

app.listen(3000, () => {
  console.log("Server running");
});
