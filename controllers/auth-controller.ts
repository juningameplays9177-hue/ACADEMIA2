import { NextResponse } from "next/server";
import { authenticate } from "@/services/auth/auth-service";
import { clearSessionCookie } from "@/services/auth/session";

export async function loginController(request: Request) {
  const payload = await request.json();
  const session = await authenticate(payload);

  return NextResponse.json({
    success: true,
    session,
  });
}

export async function logoutController() {
  await clearSessionCookie();

  return NextResponse.json({
    success: true,
  });
}
