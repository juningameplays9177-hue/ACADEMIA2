import Pusher from "pusher";
import { env } from "@/lib/env";

let pusherInstance: Pusher | null = null;

export function getPusherServer() {
  if (!env.PUSHER_APP_ID || !env.PUSHER_KEY || !env.PUSHER_SECRET || !env.PUSHER_CLUSTER) {
    return null;
  }

  if (!pusherInstance) {
    pusherInstance = new Pusher({
      appId: env.PUSHER_APP_ID,
      key: env.PUSHER_KEY,
      secret: env.PUSHER_SECRET,
      cluster: env.PUSHER_CLUSTER,
      useTLS: true,
    });
  }

  return pusherInstance;
}

export async function publishRealtimeEvent(channel: string, event: string, payload: object) {
  const pusher = getPusherServer();

  if (!pusher) {
    return { mocked: true };
  }

  await pusher.trigger(channel, event, payload);
  return { mocked: false };
}
