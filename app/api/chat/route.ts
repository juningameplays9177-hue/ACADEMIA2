import { z } from "zod";
import { publishRealtimeEvent } from "@/services/realtime/pusher-server";
import { createAuditLog } from "@/services/audit-service";

const chatSchema = z.object({
  room: z.string().min(1),
  content: z.string().min(1),
  sender: z.string().min(1),
});

export async function POST(request: Request) {
  const payload = chatSchema.parse(await request.json());

  const realtime = await publishRealtimeEvent(`chat-${payload.room}`, "message:new", payload);

  await createAuditLog({
    action: "chat.message.sent",
    entityType: "ChatMessage",
    payload,
  });

  return Response.json({
    success: true,
    realtime,
  });
}
