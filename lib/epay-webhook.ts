// epay-webhook.ts — copia este archivo en tu proyecto
import crypto from "node:crypto";

/**
 * Devuelve true si el webhook viene de E-Pay y no es una repetición antigua.
 * - rawBody: el cuerpo EXACTO recibido (string o Buffer), sin pasar por JSON.parse.
 * - header:  valor de la cabecera EPay-Signature.
 * - secret:  secreto de firma del entorno (whsec_...).
 */
export function verifyEPayWebhook(
  rawBody: string | Buffer,
  header: string | null | undefined,
  secret: string,
  toleranceSeconds = 300,
): boolean {
  if (!header) return false;

  const parts: Record<string, string> = {};
  for (const item of header.split(",")) {
    const i = item.indexOf("=");
    if (i > 0) parts[item.slice(0, i).trim()] = item.slice(i + 1).trim();
  }

  // 1. Rechaza firmas antiguas (protección frente a repeticiones).
  const timestamp = Number(parts.t);
  if (
    !Number.isFinite(timestamp) ||
    Math.abs(Date.now() / 1000 - timestamp) > toleranceSeconds
  )
    return false;

  // 2. Recalcula el HMAC-SHA256 de "<t>.<cuerpo>" y compáralo en tiempo constante.
  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${parts.t}.`)
    .update(rawBody)
    .digest();
  const received = Buffer.from(parts.v1 ?? "", "hex");
  return (
    received.length === expected.length &&
    crypto.timingSafeEqual(expected, received)
  );
}
