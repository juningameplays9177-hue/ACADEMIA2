import { z } from "zod";
import { generateWorkoutSuggestion } from "@/services/ai/openai-service";
import { createAuditLog } from "@/services/audit-service";

const schema = z.object({
  prompt: z.string().min(10),
});

export async function POST(request: Request) {
  const { prompt } = schema.parse(await request.json());
  const result = await generateWorkoutSuggestion(prompt);

  await createAuditLog({
    action: "ai.workout.generated",
    entityType: "AiSuggestion",
    payload: {
      prompt,
      source: result.source,
    },
  });

  return Response.json(result);
}
