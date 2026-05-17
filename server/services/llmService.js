import { GoogleGenerativeAI } from "@google/generative-ai";

const gen_ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function callLLM(sys_prompt, history, user_msg) {
  const model = gen_ai.getGenerativeModel({
  model: "gemini-2.0-flash",
  systemInstruction: sys_prompt,
});

  let prompt = "";

  for (const item of history) {
    const role = item.role === "assistant" ? "Assistant" : "User";
    prompt += `${role}: ${item.content}\n`;
  }

  prompt += `User: ${user_msg}\n`;

  const res = await model.generateContent(prompt);
  const text = res.response.text();

  const clean = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(clean);
}
