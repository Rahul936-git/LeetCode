import dotenv from "dotenv";
dotenv.config();

import { GoogleGenerativeAI } from "@google/generative-ai";

const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function main(msg) {
  try {
    const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });

    const response = await model.generateContent(msg);

    return response.response.text();
  } catch (err) {
    console.error("Gemini Error:", err);
    return "Sorry, AI is not responding.";
  }
}

export default main;


// import dotenv from "dotenv";
// dotenv.config();

// import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// async function main(msg) {
// const response = await ai.models.generateContent({
//     model: "gemini-3.0-pro",
//     contents:msg
//   });
//   return response.text;
// }

// export default main;

