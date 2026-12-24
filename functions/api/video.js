const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});

async function verifyTurnstile(token, secret, remoteip) {
  if (!token || !secret) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (remoteip) body.set("remoteip", remoteip);
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body
  });
  if (!response.ok) return false;
  const result = await response.json();
  return result.success === true;
}

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  if (request.headers.get("origin") && request.headers.get("origin") !== url.origin) {
    return json({ error: "Geçersiz istek kaynağı." }, 403);
  }
  if (!env.MAGIC_HOUR_API_KEY) return json({ error: "Video servisi henüz yapılandırılmadı." }, 503);

  if (request.method === "POST") {
    let input;
    try { input = await request.json(); } catch { return json({ error: "Geçersiz istek." }, 400); }
    const prompt = String(input.prompt || "").trim();
    if (!prompt || prompt.length > 1200) return json({ error: "İstem 1–1200 karakter olmalı." }, 400);

    const passed = await verifyTurnstile(
      String(input.turnstileToken || ""),
      env.TURNSTILE_SECRET,
      request.headers.get("CF-Connecting-IP")
    );
    if (!passed) return json({ error: "Güvenlik doğrulaması tamamlanamadı. Sayfayı yenileyip tekrar dene." }, 403);

    const ratios = new Set(["16:9", "9:16", "1:1"]);
    const aspectRatio = ratios.has(input.aspectRatio) ? input.aspectRatio : "16:9";
    const payload = {
      end_seconds: 5,
      aspect_ratio: aspectRatio,
      model: "ltx-2.5",
      resolution: "480p",
      audio: false,
      name: "VAYORA Video",
      style: { prompt }
    };

    const upstream = await fetch("https://api.magichour.ai/v1/text-to-video", {
      method: "POST",
      headers: {
        "authorization": `Bearer ${env.MAGIC_HOUR_API_KEY}`,
        "content-type": "application/json",
        "accept": "application/json",
        "Idempotency-Key": crypto.randomUUID()
      },
      body: JSON.stringify(payload)
    });
    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const message = data.message || (upstream.status === 402
        ? "Video üretimi için kullanılabilir kredi yetersiz."
        : "Video isteği sağlayıcı tarafından kabul edilmedi.");
      return json({ error: message, code: data.code || "provider_error" }, upstream.status);
    }
    return json({ id: data.id, credits_charged: data.credits_charged ?? null }, 202);
  }

  if (request.method === "GET") {
    const id = url.searchParams.get("id") || "";
    if (!/^[a-zA-Z0-9_-]{5,100}$/.test(id)) return json({ error: "Geçersiz video kimliği." }, 400);
    const upstream = await fetch("https://api.magichour.ai/v1/video-projects/" + encodeURIComponent(id), {
      headers: { "authorization": `Bearer ${env.MAGIC_HOUR_API_KEY}`, "accept": "application/json" }
    });
    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) return json({ error: data.message || "Video durumu alınamadı." }, upstream.status);
    return json({
      id: data.id,
      status: data.status,
      error: data.error?.message || null,
      downloads: data.downloads || [],
      credits_charged: data.credits_charged ?? null
    });
  }

  return json({ error: "Method not allowed." }, 405);
}
