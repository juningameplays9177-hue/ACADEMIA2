import { findUserByEmail, normalizeUserAcademies } from "@/repositories/user-repository";
import { verifyPassword } from "@/services/auth/password";
import { loginSchema, type LoginInput } from "@/services/auth/auth-schema";
import { setSessionCookie } from "@/services/auth/session";
import type { AppSession } from "@/types/app";

export async function authenticate(input: LoginInput): Promise<AppSession> {
  const parsed = loginSchema.parse(input);
  const user = await findUserByEmail(parsed.email);

  if (!user || !user.passwordHash) {
    throw new Error("Credenciais inválidas.");
  }

  const validPassword = await verifyPassword(parsed.password, user.passwordHash);

  if (!validPassword) {
    throw new Error("Credenciais inválidas.");
  }

  const academies = normalizeUserAcademies(user);

  const session: AppSession = {
    userId: user.id,
    role: user.role,
    name: user.name,
    email: user.email,
    avatarUrl: user.avatarUrl ?? undefined,
    academies,
    activeTenantId: undefined,
    activeAcademyName: undefined,
    activeAcademySlug: undefined,
    activeMembershipStatus: undefined,
  };

  await setSessionCookie(session);
  return session;
}
