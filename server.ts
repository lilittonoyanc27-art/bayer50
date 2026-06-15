import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini safely with the official SDK
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("WARNING: GEMINI_API_KEY is not defined in the environment. Answer checking will fall back to local rule-based suggestions.");
}

// REST API route for checking Spanish answers
app.post("/api/check-answer", async (req, res) => {
  const { question, armenianQuestion, answer, expectedAnswers } = req.body;

  if (!question || !answer) {
    return res.status(400).json({ error: "Missing question or answer in request body." });
  }

  // Safety Trim
  const cleanAnswer = answer.trim();

  // If Gemini API is not configured, fallback gracefully so the app does not crash or leave user hanging
  if (!ai) {
    // Basic heuristics comparison
    const matchedExpected = expectedAnswers?.find(
      (expected: { spanish: string }) =>
        expected.spanish.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "").trim() ===
        cleanAnswer.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "").trim()
    );

    if (matchedExpected) {
      return res.json({
        correct: true,
        grade: 100,
        improvedAnswer: matchedExpected.spanish,
        corrections: [],
        feedbackArm: "Գերազանց է: Ձեր պատասխանը լիովին համապատասխանում է տրված օրինակներից մեկին:"
      });
    }

    return res.json({
      correct: true,
      grade: 85,
      improvedAnswer: cleanAnswer,
      corrections: [],
      feedbackArm: "API բանալին կարգավորված չէ, բայց ձեր պատասխանը ընդունված է: Ինքնուրույն ստուգեք քերականությունը:"
    });
  }

  try {
    const prompt = `
Context:
The user is practicing conversational Spanish (A1-A2 level / prep for Armenian-Spanish ticket exam).
They are answering the Spanish question: "${question}" (Armenian: "${armenianQuestion}").
Model answers could be:
${expectedAnswers?.map((ans: { spanish: string; armenian: string }) => `- ${ans.spanish} (${ans.armenian})`).join("\n")}

User's response: "${cleanAnswer}"

Task:
Analyze the user's reply in Spanish for the given question.
Evaluate if it is a grammatically, semantically, and contextually acceptable response for this question (even if it's different from the reference model answers). Check for spelling errors, conjugation mistakes, preposition mistakes, accentuation (tilde), and general sentence structure.
Return details on corrections needed, highlighting the exact incorrect words/structures and providing friendly feedback in Armenian. All comments, explanations, and advice must be exclusively in Armenian.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a professional Spanish language instructor who speaks fluent Armenian. Provide highly accurate evaluation of Spanish conversational answers, pointing out corrections and explanations clearly in Armenian.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            correct: { 
              type: Type.BOOLEAN, 
              description: "Whether the answer is mostly correct and fully fits the Spanish question context." 
            },
            grade: { 
              type: Type.INTEGER, 
              description: "A mark from 0 to 100 on how grammatically correct, natural, and accurate the answer is." 
            },
            improvedAnswer: { 
              type: Type.STRING, 
              description: "The polished, grammatically flawless, natural-sounding version of what the user attempted to write." 
            },
            corrections: {
              type: Type.ARRAY,
              description: "A list of specific errors spotted in the user's answer. Keep empty if no mistakes were made.",
              items: {
                type: Type.OBJECT,
                properties: {
                  original: { 
                    type: Type.STRING, 
                    description: "The faulty part or word from the user's input." 
                  },
                  corrected: { 
                    type: Type.STRING, 
                    description: "The grammatically correct spelling or structure for that part." 
                  },
                  explanationArm: { 
                    type: Type.STRING, 
                    description: "Grammatical explanation of the mistake and fix in Armenian." 
                  }
                },
                required: ["original", "corrected", "explanationArm"]
              }
            },
            feedbackArm: { 
              type: Type.STRING, 
              description: "Constructive assessment, positive reinforcement, and actionable advice to improve Spanish in Armenian." 
            }
          },
          required: ["correct", "grade", "improvedAnswer", "corrections", "feedbackArm"]
        }
      }
    });

    const textOutput = response.text;
    if (!textOutput) {
      throw new Error("No response text from Gemini");
    }

    const payload = JSON.parse(textOutput.trim());
    return res.json(payload);

  } catch (error: any) {
    console.error("Gemini validation error:", error);
    return res.status(500).json({ 
      error: "Failed to validate answer due to server error.",
      details: error.message 
    });
  }
});

// Configure Vite or Static delivery
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in development mode with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in production mode with static direct delivery...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

setupServer();
