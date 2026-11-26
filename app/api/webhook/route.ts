// app/api/epay/webhook/route.ts (Next.js, App Router)
import { verifyEPayWebhook } from "@/lib/epay-webhook";

export async function POST(request: Request) {
  const rawBody = await request.text(); // texto sin procesar: no uses request.json()
  const ok = verifyEPayWebhook(
    rawBody,
    request.headers.get("epay-signature"),
    process.env.EPAY_WEBHOOK_SECRET!,
  );
  if (!ok) return new Response("Firma inválida", { status: 400 });

  const event = JSON.parse(rawBody);
  // Procesa cada evento una sola vez: guarda event.id y descarta duplicados.
  if (event.type === "payment.succeeded") {
    console.log(
      `Su producto ${event.data.payment_link.product.name} fue pagado correctamente al numero ${event.data.payment_link.metadata.phone} con el metodo de pago ${event.data.payment_link.payment.provider}`,
    );
  }
  return new Response(null, { status: 200 });
}

// Pages Router (pages/api/epay/webhook.ts): desactiva el parser y lee el stream.
//   export const config = { api: { bodyParser: false } };
//   const chunks: Buffer[] = [];
//   for await (const chunk of req) chunks.push(chunk);
//   const rawBody = Buffer.concat(chunks);
