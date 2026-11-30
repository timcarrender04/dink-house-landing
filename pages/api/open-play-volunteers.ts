import type { NextApiRequest, NextApiResponse } from "next";
import { Pool } from "pg";

// The page only asks for an email. This route checks that the email is already
// on an app account, then records the signup with the name and phone on file.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 2,
});

function apiBase() {
  return (
    process.env.NEXT_PUBLIC_BACKEND_URL || "https://api.thedinkhousepb.com"
  ).replace(/\/$/, "");
}

function phoneFromAccount(value: string | null) {
  const raw = (value ?? "").trim();
  const digits = raw.replace(/\D/g, "");
  const ten =
    digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;

  if (ten.length === 10) {
    return `(${ten.slice(0, 3)}) ${ten.slice(3, 6)}-${ten.slice(6)}`;
  }

  if (raw) return raw.slice(0, 20);

  return "—";
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ success: false, message: "Method not allowed" });

    return;
  }

  const body = (req.body ?? {}) as Record<string, unknown>;

  if (body._honeypot) {
    res.status(400).json({ success: false, message: "Invalid submission" });

    return;
  }

  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({
      success: false,
      message: "Enter a valid email address.",
    });

    return;
  }

  if (!process.env.DATABASE_URL) {
    res.status(500).json({
      success: false,
      message: "The signup could not be saved. Please try again.",
    });

    return;
  }

  const found = await pool.query<{
    first_name: string | null;
    last_name: string | null;
    phone: string | null;
  }>(
    `SELECT p.first_name, p.last_name, p.phone
     FROM app_auth.players p
     JOIN app_auth.user_accounts ua ON ua.id = p.account_id
     WHERE lower(ua.email) = $1 OR lower(p.email::text) = $1
     LIMIT 1`,
    [email],
  );
  const account = found.rows[0];

  if (!account) {
    res.status(404).json({
      success: false,
      code: "unbound",
      message: "That email isn't on the app yet.",
    });

    return;
  }

  const response = await fetch(`${apiBase()}/api/open-play-volunteers`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email,
      firstName: (account.first_name ?? "").trim().slice(0, 100) || "Member",
      lastName: (account.last_name ?? "").trim().slice(0, 100) || "Player",
      phone: phoneFromAccount(account.phone),
    }),
  });
  const data = (await response.json().catch(() => ({}))) as {
    success?: boolean;
    message?: string;
    code?: string;
  };

  // Once the API itself requires an app account, an email-only body is enough.
  // Until then, a missing-field error means this server sent the account details
  // and the API refused them.
  res.status(response.status).json(data);
}
