import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { env } from "@/lib/env";
import type { AppSession } from "@/types/app";

const SESSION_COOKIE = "fitprime_session";
const secret = new TextEncoder().encode(env.JWT_SECRET);

type LegacySessionPayload = Partial<AppSession> & {
  tenantId?: string;
  academyName?: string;
  academySlug?: string;
};

function normalizeSession(payload: LegacySessionPayload): AppSession {
  const academies = Array.isArray(payload.academies)
    ? payload.academies
    : payload.tenantId && payload.academyName && payload.academySlug
      ? [
          {
            tenantId: payload.tenantId,
            name: payload.academyName,
            slug: payload.academySlug,
            status: "ACTIVE" as const,
          },
        ]
      : [];

  return {
    userId: payload.userId ?? "",
    role: payload.role ?? "STUDENT",
    name: payload.name ?? "",
    email: payload.email ?? "",
    avatarUrl: payload.avatarUrl,
    academies,
    activeTenantId: payload.activeTenantId ?? payload.tenantId,
    activeAcademyName: payload.activeAcademyName ?? payload.academyName,
    activeAcademySlug: payload.activeAcademySlug ?? payload.academySlug,
    activeMembershipStatus: payload.activeMembershipStatus ?? "ACTIVE",
  };
}

export async function createSessionToken(session: AppSession) {
  return new SignJWT(session)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
}

export async function setSessionCookie(session: AppSession) {
  const token = await createSessionToken(session);
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return token;
}

export async function updateActiveTenant(tenantId: string) {
  const session = await getSession();

  if (!session) {
    return null;
  }

  const academy = (session.academies ?? []).find((item) => item.tenantId === tenantId);

  if (!academy) {
    throw new Error("Academia não vinculada ao usuário.");
  }

  if (academy.status !== "ACTIVE") {
    throw new Error("Academia indisponível no momento.");
  }

  const nextSession: AppSession = {
    ...session,
    activeTenantId: academy.tenantId,
    activeAcademyName: academy.name,
    activeAcademySlug: academy.slug,
    activeMembershipStatus: academy.membershipStatus ?? "ACTIVE",
  };

  await setSessionCookie(nextSession);
  return nextSession;
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token) {
    return null;
  }

  try {
    const result = await jwtVerify<LegacySessionPayload>(token, secret);
    return normalizeSession(result.payload);
  } catch {
    return null;
  }
}

export const sessionCookieName = SESSION_COOKIE;
