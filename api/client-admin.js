// Vercel serverless function. Only a signed-in ADMIN can use it.
// Needs two environment variables in Vercel: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (keep the second one secret).
const U = process.env.SUPABASE_URL;
const K = process.env.SUPABASE_SERVICE_ROLE_KEY;
const DOMAIN = "clients.example.com"; // usernames become username@clients.example.com (never emailed)
const H = { apikey: K, Authorization: "Bearer " + K, "Content-Type": "application/json" };

const num = (v) => (v === "" || v == null || !isFinite(Number(v)) ? null : Number(v));
const date = (v) => (/^\d{4}-\d{2}-\d{2}$/.test(String(v || "")) ? v : null);
const str = (v, max) => String(v == null ? "" : v).trim().slice(0, max) || null;
const uuid = (v) => /^[0-9a-f-]{36}$/i.test(String(v || ""));

async function json(r) { const t = await r.text(); try { return JSON.parse(t); } catch (e) { return {}; } }
async function roleOf(id) {
  const r = await json(await fetch(`${U}/rest/v1/profiles?id=eq.${id}&select=role`, { headers: H }));
  return Array.isArray(r) && r[0] ? r[0].role : null;
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "GET") return res.status(200).json({ status: "running", configured: Boolean(U && K) });
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  if (!U || !K) return res.status(500).json({ error: "Server is not configured" });
  try {
    const token = (req.headers.authorization || "").replace(/^Bearer /, "");
    if (!token) return res.status(401).json({ error: "Not signed in" });
    const ur = await fetch(U + "/auth/v1/user", { headers: { apikey: K, Authorization: "Bearer " + token } });
    if (!ur.ok) return res.status(401).json({ error: "Invalid session" });
    const caller = await ur.json();
    if ((await roleOf(caller.id)) !== "admin") return res.status(403).json({ error: "Admins only" });

    const b = req.body || {};
    if (b.action === "create") {
      const username = String(b.username || "").trim().toLowerCase();
      const password = String(b.password || "");
      const full = str(b.full_name, 80);
      if (!/^[a-z0-9_.-]{3,30}$/.test(username)) return res.status(400).json({ error: "Username: 3-30 letters, numbers, dot, dash or underscore" });
      if (password.length < 8) return res.status(400).json({ error: "Password must be at least 8 characters" });
      if (!full) return res.status(400).json({ error: "Name is required" });
      const cr = await fetch(U + "/auth/v1/admin/users", {
        method: "POST", headers: H,
        body: JSON.stringify({ email: `${username}@${DOMAIN}`, password, email_confirm: true }),
      });
      const user = await json(cr);
      if (!cr.ok || !user.id) return res.status(400).json({ error: "Could not create the account. The username may already exist." });
      const pr = await fetch(U + "/rest/v1/profiles", {
        method: "POST", headers: { ...H, Prefer: "return=minimal" },
        body: JSON.stringify({
          id: user.id, username, full_name: full, role: "client", phone: str(b.phone, 30), age: num(b.age),
          gender: str(b.gender, 10), height_cm: num(b.height_cm), weight_kg: num(b.weight_kg), goal: str(b.goal, 200),
          start_date: date(b.start_date), end_date: date(b.end_date),
        }),
      });
      if (!pr.ok) {
        await fetch(`${U}/auth/v1/admin/users/${user.id}`, { method: "DELETE", headers: H });
        return res.status(500).json({ error: "Could not save the client profile" });
      }
      return res.status(200).json({ ok: true, id: user.id });
    }

    if (b.action === "reset" || b.action === "remove") {
      if (!uuid(b.id)) return res.status(400).json({ error: "Bad id" });
      if ((await roleOf(b.id)) !== "client") return res.status(400).json({ error: "Only client accounts can be changed here" });
      if (b.action === "reset") {
        const password = String(b.password || "");
        if (password.length < 8) return res.status(400).json({ error: "Password must be at least 8 characters" });
        const r = await fetch(`${U}/auth/v1/admin/users/${b.id}`, { method: "PUT", headers: H, body: JSON.stringify({ password }) });
        return r.ok ? res.status(200).json({ ok: true }) : res.status(500).json({ error: "Could not change the password" });
      }
      const r = await fetch(`${U}/auth/v1/admin/users/${b.id}`, { method: "DELETE", headers: H });
      return r.ok ? res.status(200).json({ ok: true }) : res.status(500).json({ error: "Could not delete the client" });
    }
    return res.status(400).json({ error: "Unknown action" });
  } catch (e) {
    return res.status(500).json({ error: "Server error" });
  }
};
