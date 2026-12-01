import "dotenv/config";
import { randomBytes } from "node:crypto";

import { prisma } from "../src/db.js";
import { sendBrevoEmail } from "../src/lib/brevo.js";
import {
  generateOpenPlayHoodieEmailHTML,
  generateOpenPlayHoodieEmailText,
} from "../src/lib/email-templates.js";

const SITE_URL = "https://thedinkhousepb.com";
const SUBJECT = "🚨 App testers wanted — first 10 to sign up get a free hoodie";
const DELAY_MS = 400;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Recipient = {
  email: string;
  firstName: string;
  unsubscribeUrl?: string;
  tester: boolean;
};

function isTestEmail(email: string, source: string | null): boolean {
  const lower = email.toLowerCase();
  if (lower.endsWith("@example.com") || lower.endsWith("@mailshan.com")) {
    return true;
  }
  return source === "qa" || source === "smoke";
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function spotsLeft() {
  const response = await fetch(
    "https://api.thedinkhousepb.com/api/open-play-volunteers",
  );
  if (!response.ok) throw new Error(`Spot count failed (${response.status}).`);
  const body = (await response.json()) as { spotsLeft?: number };
  if (typeof body.spotsLeft !== "number") {
    throw new Error("Spot count did not include spotsLeft.");
  }
  return body.spotsLeft;
}

async function recipients(): Promise<Recipient[]> {
  const waitlist = await prisma.launch_subscribers.findMany({
    where: { is_active: true },
    select: {
      id: true,
      email: true,
      first_name: true,
      source: true,
      unsubscribe_token: true,
    },
    orderBy: { subscription_date: "asc" },
  });
  const testers = await prisma.app_testers.findMany({
    select: {
      first_name: true,
      apple_email: true,
      google_email: true,
    },
    orderBy: { created_at: "asc" },
  });

  const byEmail = new Map<string, Recipient>();

  for (const row of waitlist) {
    const email = row.email.trim().toLowerCase();
    if (!EMAIL.test(email) || isTestEmail(email, row.source)) continue;
    let token = row.unsubscribe_token;
    if (!token) {
      token = randomBytes(32).toString("hex");
      await prisma.launch_subscribers.update({
        where: { id: row.id },
        data: { unsubscribe_token: token },
      });
    }
    byEmail.set(email, {
      email,
      firstName: row.first_name?.trim() || "there",
      unsubscribeUrl: `${SITE_URL}/unsubscribe?token=${encodeURIComponent(token)}`,
      tester: false,
    });
  }

  for (const row of testers) {
    for (const raw of [row.apple_email, row.google_email]) {
      const email = raw?.trim().toLowerCase() ?? "";
      if (!email || !EMAIL.test(email) || byEmail.has(email)) continue;
      byEmail.set(email, {
        email,
        firstName: row.first_name?.trim() || "there",
        tester: true,
      });
    }
  }

  return [...byEmail.values()];
}

async function main() {
  const only = process.env.ONLY?.trim().toLowerCase();
  const sendAll = process.env.SEND_ALL === "1";
  if (!only && !sendAll) {
    throw new Error("Set ONLY to one address, or SEND_ALL=1 for the full list.");
  }

  const spots = await spotsLeft();
  const people = (await recipients()).filter((row) => !only || row.email === only);
  if (only && people.length === 0) {
    throw new Error(`${only} is not on the waitlist or the tester list.`);
  }

  console.log(
    `Sending open play hoodie email to ${people.length} people. spots=${spots} draft=no`,
  );

  const results: { email: string; ok: boolean; error?: string }[] = [];

  for (const person of people) {
    const payload = {
      first_name: person.firstName,
      spots_left: spots,
      site_url: SITE_URL,
      unsubscribe_url: person.unsubscribeUrl,
      tester: person.tester,
      draft: false,
    };

    try {
      const smtp = await sendBrevoEmail({
        to: person.email,
        subject: SUBJECT,
        html: generateOpenPlayHoodieEmailHTML(payload),
        text: generateOpenPlayHoodieEmailText(payload),
        fromEmail: "contact@thedinkhousepb.com",
        fromName: "The Dink House",
        headers: person.unsubscribeUrl
          ? { "List-Unsubscribe": `<${person.unsubscribeUrl}>` }
          : undefined,
      });
      results.push({ email: person.email, ok: true });
      console.log(`sent  ${person.email}  ${smtp.response || smtp.messageId || ""}`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      results.push({ email: person.email, ok: false, error: message });
      console.error(`FAIL  ${person.email}: ${message}`);
    }

    await sleep(DELAY_MS);
  }

  const sent = results.filter((row) => row.ok).length;
  const failed = results.filter((row) => !row.ok);
  console.log(`\nDone. sent=${sent} failed=${failed.length}`);
  for (const row of failed) {
    console.log(`  ${row.email}: ${row.error}`);
  }
  if (failed.length) process.exitCode = 1;

  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error(error);
  await prisma.$disconnect();
  process.exit(1);
});
