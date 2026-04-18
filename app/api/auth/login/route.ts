import { loginController } from "@/controllers/auth-controller";

export async function POST(request: Request) {
  try {
    return await loginController(request);
  } catch (error) {
    return Response.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "Falha ao autenticar.",
      },
      { status: 401 },
    );
  }
}
