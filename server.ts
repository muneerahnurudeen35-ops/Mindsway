import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Body parser
app.use(express.json({ limit: "25mb" }));

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Health check endpoint
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// API: Generate structured multi-format learning unit
app.post("/api/generate-lesson", async (req: Request, res: Response) => {
  try {
    const { topic, preferences, learnerLevel, uploadedContext } = req.body;
    if (!topic && !uploadedContext) {
      return res.status(400).json({ error: "Topic or study content is required." });
    }

    const ai = getGeminiClient();

    const prompt = `
You are Mindsway's expert pedagogical AI engine.
Your task is to take the topic/material: "${topic || "Uploaded Study Material"}"
Target learner level: "${learnerLevel || "General / Undergraduate"}"
User preferred learning formats: ${(preferences || ["reading", "visual", "interactive", "audio"]).join(", ")}
${uploadedContext ? `User Provided Material Excerpt: """${uploadedContext.slice(0, 4000)}"""` : ""}

Generate a complete, deeply educational, multi-format learning module adhering strictly to this JSON format:
{
  "id": "unique-id-slug",
  "title": "Clear, engaging topic title",
  "category": "Science | Technology | Medicine | Humanities | Business | Mathematics | General",
  "difficulty": "Beginner | Intermediate | Advanced",
  "estimatedMinutes": 15,
  "overview": "2-3 sentence engaging overview of what and why the user is learning this.",
  "keyConcepts": [
    {
      "id": "c1",
      "name": "Concept name",
      "summary": "1 sentence definition"
    }
  ],
  "readingContent": {
    "sections": [
      {
        "id": "sec-1",
        "heading": "Section Heading",
        "content": "Detailed explanatory text with markdown bolding for important terms.",
        "keyTerms": [
          { "term": "Key Term", "definition": "Clear concise definition" }
        ],
        "callout": "Optional mnemonic, pro tip, or real-world intuition"
      }
    ],
    "summary": "Concise key takeaway bullet points",
    "practicalExamples": [
      "Real-world application or industry example 1",
      "Real-world application 2"
    ]
  },
  "audioContent": {
    "tutorPersona": "Encouraging, crystal-clear expert tutor",
    "fullScript": "Engaging conversational transcript of the whole audio lesson.",
    "sections": [
      {
        "timestamp": "0:00",
        "heading": "Introduction & Big Picture",
        "narration": "Friendly conversational hook explaining why this matters..."
      },
      {
        "timestamp": "1:30",
        "heading": "Core Mechanism",
        "narration": "Step-by-step breakdown using intuitive analogies..."
      },
      {
        "timestamp": "3:00",
        "heading": "Summary & Practical Takeaway",
        "narration": "Wrap-up reinforcing the main memory anchor..."
      }
    ]
  },
  "visualContent": {
    "diagrams": [
      {
        "id": "diag-1",
        "title": "Interactive Conceptual Architecture / Flow",
        "type": "concept-map",
        "takeaway": "Key visual pattern to remember",
        "nodes": [
          { "id": "n1", "label": "Primary Source / Trigger", "description": "Initiates the mechanism", "color": "#3B82F6" },
          { "id": "n2", "label": "Core Processor / Chamber", "description": "Performs the transformation", "color": "#10B981" },
          { "id": "n3", "label": "Outcome / System Distribution", "description": "Delivers the final output", "color": "#8B5CF6" }
        ],
        "connections": [
          { "from": "n1", "to": "n2", "label": "Flows into / Activates" },
          { "from": "n2", "to": "n3", "label": "Yields / Propels" }
        ],
        "steps": [
          { "step": 1, "title": "Phase 1: Inflow", "description": "Detailed visual explanation of initial phase" },
          { "step": 2, "title": "Phase 2: Conversion", "description": "Detailed visual explanation of transformation" },
          { "step": 3, "title": "Phase 3: Output", "description": "Detailed visual explanation of final state" }
        ],
        "svgIllustration": "<svg viewBox='0 0 600 240' class='w-full h-auto'>...</svg>"
      }
    ]
  },
  "interactiveContent": {
    "activities": [
      {
        "id": "act-1",
        "type": "scenario-decision",
        "title": "Real-World Decision Simulator",
        "instruction": "Evaluate the condition and choose the most effective approach:",
        "scenario": {
          "scenarioText": "A concrete realistic case study applying the concepts...",
          "options": [
            { "text": "Option A approach", "feedback": "Detailed explanation of why this works or fails", "isBest": false },
            { "text": "Option B approach", "feedback": "Optimal choice: explains the underlying concept mechanism perfectly.", "isBest": true },
            { "text": "Option C approach", "feedback": "Common misconception explanation", "isBest": false }
          ]
        }
      },
      {
        "id": "act-2",
        "type": "clickable-breakdown",
        "title": "Component & Mechanism Explorer",
        "instruction": "Click each component to inspect its role, function, and relationship:",
        "clickableParts": [
          { "id": "p1", "label": "Component Alpha", "detail": "Detailed role and behavioral explanation in the system.", "icon": "Layers" },
          { "id": "p2", "label": "Component Beta", "detail": "Function, biochemical or algorithmic details.", "icon": "Cpu" },
          { "id": "p3", "label": "Component Gamma", "detail": "Regulatory control and feedback loops.", "icon": "Activity" }
        ]
      },
      {
        "id": "act-3",
        "type": "drag-drop-matching",
        "title": "Concept & Function Matcher",
        "instruction": "Match each fundamental principle with its operational definition:",
        "matchingPairs": [
          { "left": "Principle A", "right": "Operational definition A" },
          { "left": "Principle B", "right": "Operational definition B" },
          { "left": "Principle C", "right": "Operational definition C" }
        ]
      }
    ]
  },
  "videoContent": {
    "microSlides": [
      {
        "id": "slide-1",
        "title": "1. The Big Picture & Motivation",
        "durationSec": 15,
        "visualCue": "Overview schematic with highlighted primary node",
        "spokenText": "Welcome! Let's understand how this works from first principles...",
        "bulletPoints": [
          "Core objective & fundamental principle",
          "Why traditional intuition might be misleading"
        ],
        "animationType": "fade-up"
      },
      {
        "id": "slide-2",
        "title": "2. The Key Mechanism in Action",
        "durationSec": 20,
        "visualCue": "Dynamic process flow animation showing interactions",
        "spokenText": "Notice what happens when the primary stimulus is applied...",
        "bulletPoints": [
          "Sequential stage-by-stage progression",
          "Crucial feedback loops"
        ],
        "animationType": "slide-in"
      },
      {
        "id": "slide-3",
        "title": "3. Critical Edge Cases & Master Rule",
        "durationSec": 15,
        "visualCue": "Comparison matrix highlighting high-stakes differences",
        "spokenText": "Remember this master rule whenever you analyze test scenarios...",
        "bulletPoints": [
          "The one golden rule to remember",
          "Common test trap to avoid"
        ],
        "animationType": "zoom-pulse"
      }
    ]
  },
  "flashcards": [
    {
      "id": "fc-1",
      "front": "What is the primary function of ...?",
      "back": "Precise, memorable explanation.",
      "mnemonic": "Memory hook: Think of ...",
      "conceptTag": "c1",
      "leitnerBox": 1
    },
    {
      "id": "fc-2",
      "front": "How does ... differ from ...?",
      "back": "Key distinction with contrasting keywords.",
      "mnemonic": "Contrast rule: ...",
      "conceptTag": "c1",
      "leitnerBox": 1
    },
    {
      "id": "fc-3",
      "front": "What happens if ... is inhibited/modified?",
      "back": "Direct causal chain of effects.",
      "conceptTag": "c1",
      "leitnerBox": 1
    }
  ],
  "quiz": [
    {
      "id": "q-1",
      "type": "multiple-choice",
      "question": "Clear conceptual question testing understanding rather than mere recall?",
      "options": ["Plausible distractor A", "Correct accurate answer", "Plausible distractor C", "Plausible distractor D"],
      "correctAnswer": "Correct accurate answer",
      "explanation": "Why this answer is scientifically/conceptually sound, and why distractors are misconceptions.",
      "conceptTested": "Concept name",
      "hint": "Think about the primary driving force behind the process."
    },
    {
      "id": "q-2",
      "type": "true-false",
      "question": "Is it true that [common misconception statement]?",
      "options": ["True", "False"],
      "correctAnswer": "False",
      "explanation": "Explains the subtle nuance that makes this false.",
      "conceptTested": "Concept name",
      "hint": "Consider the condition under which the feedback loop reverses."
    },
    {
      "id": "q-3",
      "type": "scenario",
      "question": "Scenario: Given a situation where X increases while Y is constrained, what is the expected outcome?",
      "options": ["Outcome 1", "Outcome 2 (Correct)", "Outcome 3", "Outcome 4"],
      "correctAnswer": "Outcome 2 (Correct)",
      "explanation": "Step-by-step causal breakdown of the scenario.",
      "conceptTested": "Concept name",
      "hint": "Remember the conservation or balancing principle."
    },
    {
      "id": "q-4",
      "type": "short-answer",
      "question": "In one key term, what mechanism is responsible for maintaining equilibrium in this system?",
      "correctAnswer": "Homeostasis",
      "explanation": "Detailed breakdown of the term and its application here.",
      "conceptTested": "Concept name",
      "hint": "Starts with H, refers to physiological/systemic self-regulation."
    }
  ]
}
Return ONLY valid JSON matching this schema.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        systemInstruction: "You are Mindsway's AI engine. Always output thorough, academically accurate, clean JSON without markdown code fences or unescaped characters.",
      },
    });

    const text = response.text || "{}";
    const parsedData = JSON.parse(text);
    return res.json(parsedData);
  } catch (error: any) {
    console.error("Error generating lesson:", error);
    return res.status(500).json({ error: error.message || "Failed to generate lesson." });
  }
});

// API: AI Tutor Chat (conversational tutor with difficulty & misconception handling)
app.post("/api/tutor-chat", async (req: Request, res: Response) => {
  try {
    const { topicTitle, history, message, userWeakAreas, currentFormat } = req.body;
    const ai = getGeminiClient();

    const systemInstruction = `
You are Mindsway's AI Personal Tutor for the topic "${topicTitle || "General Knowledge"}".
Your persona: Warm, supportive, inquisitive, pedagogically brilliant.
Current learning mode the user is in: ${currentFormat || "Reading / Exploration"}.
${userWeakAreas && userWeakAreas.length > 0 ? `The learner has previously struggled with: ${userWeakAreas.join(", ")}. Keep special attention on explaining these with intuitive analogies.` : ""}

Guidelines:
1. Explain concepts concisely with vivid real-world analogies.
2. Ask 1 gentle follow-up question to test their understanding or prompt active recall.
3. If they sound confused, break it down into simpler baby steps ("Let's think of it like...").
4. If they got something right, give warm, specific encouragement.
5. Keep answers formatted nicely with bullet points and bold terms.
`;

    const formattedContents = [
      ...(history || []).map((h: { role: string; content: string }) => ({
        role: h.role === "user" ? "user" : "model",
        parts: [{ text: h.content }],
      })),
      {
        role: "user",
        parts: [{ text: message }],
      },
    ];

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: formattedContents as any,
      config: {
        systemInstruction,
      },
    });

    return res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Error in tutor chat:", error);
    return res.status(500).json({ error: error.message || "Failed to get tutor response." });
  }
});

// API: Adaptive Remedial Explanation when user fails a concept/quiz question
app.post("/api/remedial-explain", async (req: Request, res: Response) => {
  try {
    const { concept, question, wrongAnswer, correctAnswer, previousFormat } = req.body;
    const ai = getGeminiClient();

    const prompt = `
The learner struggled with the concept "${concept}".
They attempted question: "${question}"
They incorrectly chose: "${wrongAnswer}"
The correct answer is: "${correctAnswer}"
They previously learned via format: "${previousFormat || "Reading"}".

Generate an adaptive, simplified remedial breakdown:
1. Identify the exact misconception behind their mistake.
2. Explain the concept using a completely NEW intuitive analogy (different from standard textbook).
3. Provide a quick 1-sentence "Mental Check Rule" to never get it wrong again.
4. Recommend which learning format they should switch to right now (e.g. Visual Diagram, Interactive Simulation, or Audio Tutor) and why.
5. Provide a quick micro check question to re-test them immediately.

Return in JSON format:
{
  "misconceptionAnalysis": "string",
  "simplifiedExplanation": "string",
  "newAnalogy": "string",
  "goldenRule": "string",
  "recommendedFormat": "visual | interactive | audio | tutor",
  "formatReasoning": "string",
  "microCheckQuestion": {
    "question": "string",
    "options": ["string", "string", "string"],
    "correctAnswer": "string",
    "explanation": "string"
  }
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        systemInstruction: "You are Mindsway's Adaptive Remediation Specialist. Always output clean valid JSON.",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json(parsed);
  } catch (error: any) {
    console.error("Error in remedial explanation:", error);
    return res.status(500).json({ error: error.message || "Failed to generate remedial breakdown." });
  }
});

// API: Parse Study Material (PDF, notes, image text) into structured learning unit
app.post("/api/parse-material", async (req: Request, res: Response) => {
  try {
    const { rawText, fileBase64, mimeType, fileName } = req.body;
    const ai = getGeminiClient();

    let parts: any[] = [];

    if (fileBase64 && mimeType) {
      parts.push({
        inlineData: {
          data: fileBase64,
          mimeType: mimeType,
        },
      });
      parts.push({
        text: `Analyze this uploaded document/notes/file ("${fileName || "study material"}"). Extract the core subject, main topics, and generate a structured outline of learning units.`,
      });
    } else if (rawText) {
      parts.push({
        text: `Analyze these study notes / text: """${rawText}""". Extract the main subject, breakdown of key topics, and summary.`,
      });
    } else {
      return res.status(400).json({ error: "No document content provided." });
    }

    const promptInstructions = `
Extract and return JSON:
{
  "suggestedTitle": "Title of the study module",
  "detectedCategory": "Science | Technology | Medicine | Humanities | Business | Mathematics | General",
  "keyTopics": ["Topic 1", "Topic 2", "Topic 3"],
  "summary": "Executive summary of the uploaded material",
  "extractedKeyTerms": [
    { "term": "Term", "definition": "Definition" }
  ]
}
`;
    parts.push({ text: promptInstructions });

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: parts,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json(parsed);
  } catch (error: any) {
    console.error("Error parsing material:", error);
    return res.status(500).json({ error: error.message || "Failed to parse study material." });
  }
});

// Setup Vite development middleware or static production serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Mindsway server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
