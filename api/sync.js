// Sincronizarea progresului între dispozitive (Vercel Function, fără dependențe).
// Aplicația trimite progresul comprimat (gzip, base64), sub o cheie = SHA-256 din codul de sincronizare.
// Serverul nu vede codul, nici numele: doar cheia, postul și datele. Datele expiră după 180 de zile fără folosire.
//   GET  /api/sync?id=<64 hex>&post=prof|pct  -> {ts, z} sau 404
//   POST /api/sync  {id, post, ts, z}           -> {ok:true}
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const POSTURI = new Set(["prof", "pct"]);
const MAX = 3_000_000;            // caractere base64 (~2,2 MB comprimat) – mult peste un progres obișnuit
const EXPIRA = 180 * 24 * 3600;   // secunde

async function redis(cmd) {
  const r = await fetch(URL_, { method: "POST", headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" }, body: JSON.stringify(cmd) });
  if (!r.ok) throw new Error("redis " + r.status);
  return (await r.json()).result;
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!URL_ || !TOKEN) return res.status(503).json({ eroare: "stocarea nu este configurată" });
  const q = req.method === "GET" ? req.query : (typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {});
  const id = String(q.id || ""), post = String(q.post || "");
  if (!/^[0-9a-f]{64}$/.test(id) || !POSTURI.has(post)) return res.status(400).json({ eroare: "cerere invalidă" });
  const cheie = `sync:${id}:${post}`;
  try {
    if (req.method === "GET") {
      const v = await redis(["GET", cheie]);
      if (!v) return res.status(404).json({ eroare: "nu există date pentru acest cod" });
      await redis(["EXPIRE", cheie, EXPIRA]);
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      return res.status(200).send(typeof v === "string" ? v : JSON.stringify(v));
    }
    if (req.method === "POST") {
      const ts = Number(q.ts), z = String(q.z || "");
      if (!Number.isFinite(ts) || !z || z.length > MAX || !/^[A-Za-z0-9+/=]+$/.test(z)) return res.status(400).json({ eroare: "date invalide" });
      await redis(["SET", cheie, JSON.stringify({ ts, z }), "EX", EXPIRA]);
      return res.status(200).json({ ok: true });
    }
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ eroare: "metodă nepermisă" });
  } catch (e) {
    return res.status(502).json({ eroare: "stocarea nu răspunde" });
  }
};
