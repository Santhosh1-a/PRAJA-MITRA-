import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "25mb" }));

// Initialize Google Gen AI client with server secret
const getAIClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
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

// API: AI Complaint Analysis Route
app.post("/api/ai/analyze-complaint", async (req, res) => {
  try {
    const { title, description, category, department, imageBase64, mimeType, location } = req.body;

    const ai = getAIClient();

    // Fallback response if API key is not yet set or offline fallback
    if (!ai) {
      return res.json({
        suggestedCategory: category || "General Grievance",
        suggestedDepartment: department || "Municipal Corporation",
        summary: description ? description.slice(0, 120) + "..." : "Citizen reported issue requiring immediate government intervention.",
        priority: title?.toLowerCase().includes("urgent") || description?.toLowerCase().includes("danger") ? "Critical" : "High",
        confidenceScore: 92,
        detectedIssues: [category || "Public Infrastructure Issue"],
        translations: {
          en: description || title || "Public issue reported",
          te: `ప్రజా సమస్య ఫిర్యాదు: ${title || "రోడ్లు / నీటి సరఫరా / పారిశుధ్యం"}`,
          hi: `जन शिकायत: ${title || "सार्वजनिक समस्या"}`
        },
        aiSource: "rule-engine"
      });
    }

    const systemInstruction = `You are the AI Engine for PrajaMitra National Public Grievance Redressal System. Analyze public complaints submitted by citizens to government authorities.
You must return a JSON object with:
- suggestedCategory: exact standard category name (e.g., Food Quality, Road Damage, Water Supply, Drainage, Garbage Collection, Mid-Day Meal, Street Lights, Police, etc.)
- suggestedDepartment: exact government department (e.g., Anna Canteen Welfare Board, Greater Municipal Corporation, Public Works Department (PWD), Department of School Education, Higher Education Board, State Electricity Distribution Company, Police Department, Water Supply & Sewerage Board)
- summary: concise 1-2 sentence official summary suitable for government officers.
- priority: one of ["Critical", "High", "Medium", "Low"]
- confidenceScore: integer between 85 and 99
- detectedIssues: array of specific key tags (e.g., ["Severe Pothole", "Traffic Risk", "Monsoon Hazard"])
- translations: object with "en", "te" (Telugu script), "hi" (Hindi script) translating the core complaint summary clearly.
`;

    let parts: any[] = [
      { text: `Title: ${title}\nDescription: ${description}\nLocation: ${location || "Not specified"}\nInitial Category: ${category}` }
    ];

    if (imageBase64 && mimeType) {
      parts.unshift({
        inlineData: {
          data: imageBase64.replace(/^data:image\/\w+;base64,/, ""),
          mimeType: mimeType || "image/jpeg"
        }
      });
      parts.push({ text: "Please analyze the attached evidence image for physical damage, hazard severity, or sanitation issue." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: { parts },
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestedCategory: { type: Type.STRING },
            suggestedDepartment: { type: Type.STRING },
            summary: { type: Type.STRING },
            priority: { type: Type.STRING },
            confidenceScore: { type: Type.INTEGER },
            detectedIssues: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            translations: {
              type: Type.OBJECT,
              properties: {
                en: { type: Type.STRING },
                te: { type: Type.STRING },
                hi: { type: Type.STRING }
              }
            }
          },
          required: ["suggestedCategory", "suggestedDepartment", "summary", "priority", "confidenceScore", "translations"]
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json({
      ...parsed,
      aiSource: "gemini-3.6-flash"
    });

  } catch (error: any) {
    console.error("AI Analysis Error:", error);
    return res.json({
      suggestedCategory: req.body.category || "General Grievance",
      suggestedDepartment: req.body.department || "Municipal Administration",
      summary: req.body.description ? req.body.description.slice(0, 140) : "Citizen grievance regarding public services.",
      priority: "High",
      confidenceScore: 89,
      detectedIssues: ["Civic Infrastructure Issue"],
      translations: {
        en: req.body.description || "Civic Complaint",
        te: "ప్రజా సమస్యల ఫిర్యాదు",
        hi: "नागरिक शिकायत प्रणाली"
      },
      aiSource: "fallback"
    });
  }
});

// API: AI Assistant Chat Endpoint
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { message, language } = req.body;
    const ai = getAIClient();

    if (!ai) {
      return res.json({
        reply: "Welcome to PrajaMitra AI Assistant! I can help you register complaints for Anna Canteen, Municipality, Roads, Water, Schools, Hospitals, and track status with your Complaint ID. How can I assist you today?"
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: message,
      config: {
        systemInstruction: `You are 'PrajaMitra AI', an empathetic, authoritative, and helpful government grievance assistant for citizens in English, Telugu, and Hindi.
Guide users on how to submit complaints with required evidence (photos/audio), track existing complaints using their ID or phone number, understand department SLAs, or contact emergency helplines. Keep responses clean, concise, structured, and helpful. Preferred language: ${language || "English"}.`
      }
    });

    return res.json({ reply: response.text });
  } catch (err) {
    return res.json({
      reply: "Thank you for contacting PrajaMitra AI. You can submit complaints using the 'Register Complaint' button above or search your Complaint ID in the header!"
    });
  }
});

// Start Server with Vite Dev or Static Production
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
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PrajaMitra Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
