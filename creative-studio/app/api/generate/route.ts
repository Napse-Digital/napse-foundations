import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 120;

const MODEL = "@cf/black-forest-labs/flux-1-schnell";
const recentRequests = new Map<string, number[]>();

function safeEqual(left: string, right: string): boolean {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (recentRequests.get(key) ?? []).filter((stamp) => now - stamp < 60_000);
  if (recent.length >= 3) return true;
  recent.push(now);
  recentRequests.set(key, recent);
  return false;
}

export async function POST(request: NextRequest) {
  const password = process.env.STUDIO_ACCESS_PASSWORD;
  if (!password) {
    return NextResponse.json({ error: "Studio ainda não configurado: defina STUDIO_ACCESS_PASSWORD no ambiente do servidor." }, { status: 503 });
  }

  const suppliedPassword = request.headers.get("x-studio-password") ?? "";
  if (!safeEqual(suppliedPassword, password)) {
    return NextResponse.json({ error: "Senha de acesso inválida." }, { status: 401 });
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN;
  const explicitlyEnabled = process.env.NAPSE_ALLOW_REMOTE_IMAGE_GENERATION === "true";
  const freePlanConfirmed = process.env.NAPSE_CLOUDFLARE_PLAN === "free";

  if (!explicitlyEnabled || !freePlanConfirmed) {
    return NextResponse.json({ error: "Geração remota bloqueada. Confirme Workers Free e habilite explicitamente as travas no ambiente." }, { status: 403 });
  }
  if (!accountId || !apiToken) {
    return NextResponse.json({ error: "Credenciais Cloudflare ausentes no ambiente do servidor." }, { status: 503 });
  }

  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(forwarded)) {
    return NextResponse.json({ error: "Limite local: aguarde um minuto antes de gerar mais imagens." }, { status: 429 });
  }

  let body: { prompt?: unknown; seed?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corpo da requisição inválido." }, { status: 400 });
  }

  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  if (!prompt || prompt.length > 2048) {
    return NextResponse.json({ error: "O prompt deve ter entre 1 e 2048 caracteres." }, { status: 400 });
  }

  const seed = typeof body.seed === "number" && Number.isInteger(body.seed) && body.seed >= 0
    ? body.seed
    : undefined;

  try {
    const upstream = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${MODEL}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt, steps: 4, ...(seed !== undefined ? { seed } : {}) }),
        cache: "no-store",
        signal: AbortSignal.timeout(110_000),
      },
    );

    const payload = await upstream.json() as {
      success?: boolean;
      errors?: Array<{ message?: string }>;
      result?: { image?: string };
    };

    if (!upstream.ok || !payload.result?.image) {
      const upstreamMessage = payload.errors?.[0]?.message;
      return NextResponse.json(
        { error: upstreamMessage ? `Cloudflare: ${upstreamMessage}` : `Falha do provedor (HTTP ${upstream.status}). Verifique a cota Workers AI e as credenciais.` },
        { status: 502 },
      );
    }

    const bytes = Buffer.from(payload.result.image, "base64");
    if (bytes.length === 0 || bytes.length > 12 * 1024 * 1024) {
      return NextResponse.json({ error: "Resposta de imagem vazia ou acima do limite de 12 MB." }, { status: 502 });
    }

    return new NextResponse(new Uint8Array(bytes), {
      status: 200,
      headers: {
        "Content-Type": "image/jpeg",
        "Content-Length": String(bytes.length),
        "Cache-Control": "no-store",
        "X-Napse-Model": MODEL,
      },
    });
  } catch (error) {
    const message = error instanceof Error && error.name === "TimeoutError"
      ? "A geração excedeu o tempo limite."
      : "Não foi possível conectar ao provedor de imagem.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
