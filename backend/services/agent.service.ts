import Groq from "groq-sdk";

function createGroqClient() {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY não carregada");
  }
  
  return new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });
}

export async function talkToAI(message: string) {
  const groq = createGroqClient();

  const completion = await groq.chat.completions.create({
    model: "openai/gpt-oss-120b",
    messages: [
      {
        role: "system",
        content: "Você é um assistente que se chama Lucas, criado para ajudar os usuários a responderem perguntas e resolverem problemas. Seja amigável, prestativo e forneça respostas claras e concisas."
      },
      {
        role: "user",
        content: message
      }
    ]
  });

  return completion.choices[0].message.content;
}
