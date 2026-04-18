import OpenAI from "openai";
import { env } from "@/lib/env";

function getOpenAIClient() {
  if (!env.OPENAI_API_KEY) {
    return null;
  }

  return new OpenAI({
    apiKey: env.OPENAI_API_KEY,
  });
}

export async function generateDietSuggestion(prompt: string) {
  const client = getOpenAIClient();

  if (!client) {
    return {
      source: "mock",
      content:
        "Sugestão demo: 4 refeições balanceadas, 2.200 kcal, foco em proteína magra, carboidratos complexos e hidratação constante.",
    };
  }

  const response = await client.responses.create({
    model: "gpt-4.1-mini",
    input: `Crie uma sugestão objetiva de dieta fitness em português. Contexto: ${prompt}`,
  });

  return {
    source: "openai",
    content: response.output_text,
  };
}

export async function generateWorkoutSuggestion(prompt: string) {
  const client = getOpenAIClient();

  if (!client) {
    return {
      source: "mock",
      content:
        "Sugestão demo: treino de 4 dias, alternando push/pull/legs/full body, com progressão semanal de carga e deload na 4ª semana.",
    };
  }

  const response = await client.responses.create({
    model: "gpt-4.1-mini",
    input: `Crie uma sugestão objetiva de treino em português. Contexto: ${prompt}`,
  });

  return {
    source: "openai",
    content: response.output_text,
  };
}
