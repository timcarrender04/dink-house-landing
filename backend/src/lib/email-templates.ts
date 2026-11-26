export interface ContributionEmailData {
  first_name: string;
  amount: string;
  tier_name: string;
  contribution_date: string;
  contribution_id: string;
  payment_method: string;
  stripe_charge_id: string;
  benefits_html: string;
  benefits_text: string;
  on_founders_wall: boolean;
  display_name: string;
  founders_wall_message: string;
  site_url: string;
}

export type DinkHouseEmailCta = {
  label: string;
  href: string;
};

export type DinkHouseEmailOptions = {
  preheader?: string;
  eyebrow?: string;
  heading?: string;
  /** Full-width image row rendered under the lime divider. Build with emailHero(). */
  heroHtml?: string;
  bodyHtml: string;
  cta?: DinkHouseEmailCta;
  siteUrl?: string;
};

export const BRAND = {
  lime: "#B3FF00",
  limeDark: "#8BC700",
  black: "#000000",
  charcoal: "#111111",
  gray: "#1A1A1A",
  panel: "#1F1F1F",
  white: "#FFFFFF",
  muted: "#A3A3A3",
  name: "The Dink House",
  tagline: "Where Pickleball Lives",
  supportEmail: "contact@thedinkhousepb.com",
  defaultSiteUrl: "https://thedinkhousepb.com",
  socials: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61581427090217",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/the.dink.house",
    },
    {
      label: "TikTok",
      href: "https://www.tiktok.com/@thedinkhousetx",
    },
    {
      label: "YouTube",
      href: "https://youtube.com/@thedinkhouse",
    },
  ],
} as const;

export function escapeHtml(value: string): string {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function origin(siteUrl: string): string {
  return siteUrl.replace(/\/$/, "") || BRAND.defaultSiteUrl;
}

function logoUrl(siteUrl: string): string {
  return `${origin(siteUrl)}/dinklogo.jpg`;
}

export function fontStack(): string {
  return "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
}

export function displayStack(): string {
  return "'Bebas Neue', 'Arial Black', Impact, Helvetica, Arial, sans-serif";
}

function bulletproofButton(cta: DinkHouseEmailCta): string {
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin: 0 auto;">
      <tr>
        <td align="center" bgcolor="${BRAND.lime}" style="background-color: ${BRAND.lime}; border-radius: 4px;">
          <a href="${escapeHtml(cta.href)}" target="_blank" style="display: inline-block; padding: 16px 36px; font-family: ${fontStack()}; font-size: 14px; font-weight: 800; letter-spacing: 1.5px; line-height: 1; color: ${BRAND.black}; text-decoration: none; text-transform: uppercase;">
            ${escapeHtml(cta.label)}
          </a>
        </td>
      </tr>
    </table>
  `;
}

function socialLinks(): string {
  return BRAND.socials
    .map(
      (social, index) =>
        `${index > 0 ? `<span style="color: #333333; padding: 0 8px;">·</span>` : ""}<a href="${social.href}" target="_blank" style="color: ${BRAND.lime}; text-decoration: none; font-size: 12px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; font-family: ${fontStack()};">${social.label}</a>`,
    )
    .join("");
}

/**
 * Branded Dink House email shell. Use this for every outbound message so
 * receipts, confirmations, and campaigns share the same look.
 */
export function renderDinkHouseEmail(options: DinkHouseEmailOptions): string {
  const siteUrl = origin(options.siteUrl || BRAND.defaultSiteUrl);
  const preheader = options.preheader || BRAND.tagline;
  const heading = options.heading ? escapeHtml(options.heading) : "";
  const eyebrow = options.eyebrow ? escapeHtml(options.eyebrow) : "";
  const year = new Date().getFullYear();

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="color-scheme" content="dark" />
  <meta name="supported-color-schemes" content="dark" />
  <title>${heading || BRAND.name}</title>
  <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style>
    :root { color-scheme: dark; supported-color-schemes: dark; }
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    body { margin: 0; padding: 0; width: 100% !important; height: 100% !important; background-color: ${BRAND.black}; }
    a { color: ${BRAND.lime}; }
    .benefits ul { margin: 0; padding: 0 0 0 18px; }
    .benefits li { color: ${BRAND.white}; margin: 0 0 8px; }
    @media only screen and (max-width: 620px) {
      .email-container { width: 100% !important; }
      .email-pad { padding-left: 20px !important; padding-right: 20px !important; }
      .email-heading { font-size: 28px !important; }
      .logo { max-width: 150px !important; }
      .col { display: block !important; width: 100% !important; max-width: 100% !important; padding-left: 0 !important; padding-right: 0 !important; }
      .gutter { display: none !important; width: 0 !important; max-height: 0 !important; overflow: hidden !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: ${BRAND.black};">
  <div style="display: none; font-size: 1px; line-height: 1px; max-height: 0; max-width: 0; opacity: 0; overflow: hidden; mso-hide: all;">
    ${escapeHtml(preheader)}
  </div>
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color: ${BRAND.black};">
    <tr>
      <td align="center" style="padding: 24px 12px;">
        <table role="presentation" class="email-container" cellpadding="0" cellspacing="0" border="0" width="600" style="width: 600px; max-width: 600px; background-color: ${BRAND.charcoal};">
          <tr>
            <td style="background-color: ${BRAND.lime}; height: 6px; font-size: 0; line-height: 6px;">&nbsp;</td>
          </tr>
          <tr>
            <td align="center" class="email-pad" style="background-color: ${BRAND.black}; padding: 32px 40px 24px;">
              <a href="${siteUrl}" target="_blank" style="text-decoration: none;">
                <img src="${logoUrl(siteUrl)}" alt="${BRAND.name}" class="logo" width="180" style="display: block; margin: 0 auto; max-width: 180px; width: 180px; height: auto; border: 0;" />
              </a>
              <p style="margin: 16px 0 0; font-family: ${displayStack()}; font-size: 14px; letter-spacing: 4px; color: ${BRAND.lime}; text-transform: uppercase;">
                ${BRAND.tagline}
              </p>
            </td>
          </tr>
          ${
            heading
              ? `
          <tr>
            <td align="center" class="email-pad" style="background-color: ${BRAND.black}; padding: 0 40px 28px;">
              ${
                eyebrow
                  ? `<p style="margin: 0 0 8px; font-family: ${fontStack()}; font-size: 11px; font-weight: 700; letter-spacing: 2.5px; color: ${BRAND.lime}; text-transform: uppercase;">${eyebrow}</p>`
                  : ""
              }
              <h1 class="email-heading" style="margin: 0; font-family: ${displayStack()}; font-size: 36px; font-weight: 400; letter-spacing: 1px; line-height: 1.05; color: ${BRAND.white}; text-transform: uppercase;">
                ${heading}
              </h1>
            </td>
          </tr>
              `
              : ""
          }
          <tr>
            <td style="background-color: ${BRAND.lime}; height: 2px; font-size: 0; line-height: 2px;">&nbsp;</td>
          </tr>
          ${
            options.heroHtml
              ? `
          <tr>
            <td style="background-color: ${BRAND.charcoal}; padding: 0; font-size: 0; line-height: 0;">
              ${options.heroHtml}
            </td>
          </tr>
              `
              : ""
          }
          <tr>
            <td class="email-pad" style="background-color: ${BRAND.charcoal}; padding: 36px 40px 16px; font-family: ${fontStack()}; font-size: 16px; line-height: 1.6; color: ${BRAND.white};">
              ${options.bodyHtml}
            </td>
          </tr>
          ${
            options.cta
              ? `
          <tr>
            <td align="center" class="email-pad" style="background-color: ${BRAND.charcoal}; padding: 12px 40px 36px;">
              ${bulletproofButton(options.cta)}
            </td>
          </tr>
              `
              : `
          <tr>
            <td style="background-color: ${BRAND.charcoal}; height: 20px; font-size: 0; line-height: 20px;">&nbsp;</td>
          </tr>
              `
          }
          <tr>
            <td align="center" class="email-pad" style="background-color: ${BRAND.black}; padding: 32px 40px 16px;">
              <p style="margin: 0 0 16px; font-size: 18px; letter-spacing: 8px; color: ${BRAND.lime};">★&nbsp;★&nbsp;★</p>
              <p style="margin: 0 0 8px; font-family: ${displayStack()}; font-size: 22px; letter-spacing: 1px; color: ${BRAND.white}; text-transform: uppercase;">
                ${BRAND.name}
              </p>
              <p style="margin: 0 0 18px; font-family: ${fontStack()}; font-size: 13px; color: ${BRAND.muted};">
                ${BRAND.tagline} · Coming 2027 · Central Texas
              </p>
              <p style="margin: 0 0 18px;">
                ${socialLinks()}
              </p>
              <p style="margin: 0; font-family: ${fontStack()}; font-size: 13px; color: ${BRAND.muted};">
                Questions? <a href="mailto:${BRAND.supportEmail}" style="color: ${BRAND.lime}; text-decoration: none;">${BRAND.supportEmail}</a>
              </p>
            </td>
          </tr>
          <tr>
            <td align="center" class="email-pad" style="background-color: ${BRAND.black}; padding: 8px 40px 32px;">
              <p style="margin: 0; font-family: ${fontStack()}; font-size: 11px; color: #555555;">
                © ${year} ${BRAND.name}. All rights reserved.
              </p>
            </td>
          </tr>
          <tr>
            <td style="background-color: ${BRAND.lime}; height: 6px; font-size: 0; line-height: 6px;">&nbsp;</td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * Full-width hero photo for the slot under the lime divider.
 * Pass the result as DinkHouseEmailOptions.heroHtml.
 */
export function emailHero(src: string, alt: string): string {
  return `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" width="600" style="display: block; width: 100%; max-width: 600px; height: auto; border: 0;" />`;
}

/**
 * In-body photo for use inside bodyHtml, with an optional caption.
 * Email clients need absolute HTTPS URLs for src.
 */
export function emailPhoto(
  src: string,
  alt: string,
  caption?: string,
): string {
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin: 24px 0;">
      <tr>
        <td style="padding: 0; font-size: 0; line-height: 0;">
          <img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" width="520" style="display: block; width: 100%; max-width: 520px; height: auto; border: 0;" />
        </td>
      </tr>
      ${
        caption
          ? `
      <tr>
        <td style="padding: 10px 0 0; font-family: ${fontStack()}; font-size: 12px; line-height: 1.5; color: ${BRAND.muted};">
          ${escapeHtml(caption)}
        </td>
      </tr>
          `
          : ""
      }
    </table>
  `;
}

function receiptRow(
  label: string,
  value: string,
  emphasize = false,
): string {
  return `
    <tr>
      <td style="padding: 10px 0; border-bottom: 1px solid #2A2A2A; font-family: ${fontStack()}; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: ${BRAND.muted}; width: 42%;">
        ${escapeHtml(label)}
      </td>
      <td style="padding: 10px 0; border-bottom: 1px solid #2A2A2A; font-family: ${fontStack()}; font-size: ${emphasize ? "22px" : "15px"}; font-weight: 700; color: ${emphasize ? BRAND.lime : BRAND.white}; text-align: right;">
        ${value}
      </td>
    </tr>
  `;
}

export function emailPanel(innerHtml: string, title?: string): string {
  return panel(innerHtml, title);
}

function panel(innerHtml: string, title?: string): string {
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin: 24px 0; background-color: ${BRAND.panel}; border-left: 4px solid ${BRAND.lime};">
      <tr>
        <td style="padding: 22px 24px;">
          ${
            title
              ? `<p style="margin: 0 0 14px; font-family: ${fontStack()}; font-size: 11px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: ${BRAND.lime};">${escapeHtml(title)}</p>`
              : ""
          }
          ${innerHtml}
        </td>
      </tr>
    </table>
  `;
}

export function generateContributionEmailHTML(
  data: ContributionEmailData,
): string {
  const {
    first_name,
    amount,
    tier_name,
    contribution_date,
    contribution_id,
    payment_method,
    stripe_charge_id,
    benefits_html,
    on_founders_wall,
    display_name,
    founders_wall_message,
    site_url = BRAND.defaultSiteUrl,
  } = data;

  const foundersWallSection = on_founders_wall
    ? `
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin: 8px 0 24px; background-color: ${BRAND.lime};">
        <tr>
          <td style="padding: 22px 24px; text-align: center;">
            <p style="margin: 0 0 8px; font-family: ${displayStack()}; font-size: 22px; letter-spacing: 1px; color: ${BRAND.black}; text-transform: uppercase;">
              You're on the Founders Wall
            </p>
            <p style="margin: 0; font-family: ${fontStack()}; font-size: 15px; color: ${BRAND.black};">
              Displayed as <strong>${escapeHtml(display_name)}</strong>
            </p>
            ${
              founders_wall_message
                ? `<p style="margin: 10px 0 0; font-family: ${fontStack()}; font-size: 14px; color: ${BRAND.black};">${founders_wall_message}</p>`
                : ""
            }
          </td>
        </tr>
      </table>
    `
    : "";

  const bodyHtml = `
    <p style="margin: 0 0 16px; font-family: ${fontStack()}; font-size: 16px; line-height: 1.6; color: ${BRAND.white};">
      Hi ${escapeHtml(first_name)},
    </p>
    <p style="margin: 0 0 8px; font-family: ${fontStack()}; font-size: 16px; line-height: 1.6; color: ${BRAND.white};">
      We're thrilled and grateful for your contribution. You're helping build Bell County's first indoor pickleball home — 10 championship courts, year-round play, and a community that lives for the dink.
    </p>
    ${panel(
      `
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
        ${receiptRow("Amount", `$${escapeHtml(amount)}`, true)}
        ${receiptRow("Tier", escapeHtml(tier_name))}
        ${receiptRow("Date", escapeHtml(contribution_date))}
        ${receiptRow("Transaction ID", escapeHtml(contribution_id))}
        ${receiptRow("Payment Method", escapeHtml(payment_method))}
        ${receiptRow("Stripe Charge ID", escapeHtml(stripe_charge_id))}
      </table>
      `,
      "Your receipt",
    )}
    ${panel(
      `<div class="benefits" style="font-family: ${fontStack()}; font-size: 15px; line-height: 1.6; color: ${BRAND.white};">${benefits_html}</div>`,
      "Rewards & benefits",
    )}
    ${foundersWallSection}
    <p style="margin: 8px 0 0; font-family: ${fontStack()}; font-size: 16px; line-height: 1.6; color: ${BRAND.white};">
      With gratitude,<br />
      <strong style="color: ${BRAND.lime};">The Dink House Team</strong>
    </p>
  `;

  return renderDinkHouseEmail({
    siteUrl: site_url,
    preheader: `Thank you, ${first_name} — your $${amount} contribution is in. Let's build The Dink House together.`,
    eyebrow: "Contribution confirmed",
    heading: "Thank you for backing The Dink House",
    bodyHtml,
    cta: { label: "Visit The Dink House", href: origin(site_url) },
  });
}

export interface WaitlistUpdateEmailData {
  first_name: string;
  site_url?: string;
  unsubscribe_url?: string;
}

export function generateWaitlistUpdateEmailHTML(
  data: WaitlistUpdateEmailData,
): string {
  const siteUrl = origin(data.site_url || BRAND.defaultSiteUrl);
  const firstName = escapeHtml(data.first_name);
  const unsubscribeUrl = data.unsubscribe_url
    ? escapeHtml(data.unsubscribe_url)
    : `${siteUrl}/unsubscribe`;

  const bodyHtml = `
    <p style="margin: 0 0 16px; font-family: ${fontStack()}; font-size: 16px; line-height: 1.6; color: ${BRAND.white};">
      Hi ${firstName},
    </p>
    <p style="margin: 0 0 16px; font-family: ${fontStack()}; font-size: 16px; line-height: 1.6; color: ${BRAND.white};">
      Thank you for joining The Dink House waitlist. Your name is on the list, and that means a lot to us.
    </p>
    <p style="margin: 0 0 8px; font-family: ${fontStack()}; font-size: 16px; line-height: 1.6; color: ${BRAND.white};">
      We're moving full steam ahead. Bell County's first indoor pickleball home is taking shape — 6 to 10 championship courts, year-round play, and a community that lives for the dink.
    </p>
    ${panel(
      `<p style="margin: 0; font-family: ${fontStack()}; font-size: 15px; line-height: 1.6; color: ${BRAND.white};">We don't have exact dates yet, and we won't guess. When we lock in a timeline, waitlist members hear first — along with membership details and pre-opening events.</p>`,
      "On the timeline",
    )}
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin: 8px 0 24px; background-color: ${BRAND.lime};">
      <tr>
        <td style="padding: 22px 24px; text-align: center;">
          <p style="margin: 0 0 8px; font-family: ${displayStack()}; font-size: 22px; letter-spacing: 1px; color: ${BRAND.black}; text-transform: uppercase;">
            You're on the list
          </p>
          <p style="margin: 0; font-family: ${fontStack()}; font-size: 15px; color: ${BRAND.black};">
            First word on dates, memberships, and opening events.
          </p>
        </td>
      </tr>
    </table>
    <p style="margin: 8px 0 16px; font-family: ${fontStack()}; font-size: 16px; line-height: 1.6; color: ${BRAND.white};">
      Until then, follow along on social for behind-the-scenes from the build.
    </p>
    <p style="margin: 8px 0 0; font-family: ${fontStack()}; font-size: 16px; line-height: 1.6; color: ${BRAND.white};">
      See you on the courts,<br />
      <strong style="color: ${BRAND.lime};">The Dink House Team</strong>
    </p>
    <p style="margin: 28px 0 0; font-family: ${fontStack()}; font-size: 12px; line-height: 1.5; color: ${BRAND.muted};">
      Don't want these updates? <a href="${unsubscribeUrl}" style="color: ${BRAND.lime}; text-decoration: none;">Unsubscribe</a>
    </p>
  `;

  return renderDinkHouseEmail({
    siteUrl,
    preheader:
      "Thank you for being on the waitlist. We're building full steam ahead — dates as soon as we have them.",
    eyebrow: "Waitlist update",
    heading: "Thank you. We're moving full steam ahead.",
    bodyHtml,
    cta: { label: "Visit The Dink House", href: siteUrl },
  });
}

export function generateWaitlistUpdateEmailText(
  data: WaitlistUpdateEmailData,
): string {
  const siteUrl = origin(data.site_url || BRAND.defaultSiteUrl);
  const unsubscribeUrl =
    data.unsubscribe_url || `${siteUrl}/unsubscribe`;

  return `THE DINK HOUSE
${BRAND.tagline}

Hi ${data.first_name},

Thank you for joining The Dink House waitlist. Your name is on the list, and that means a lot to us.

We're moving full steam ahead. Bell County's first indoor pickleball home is taking shape — 6 to 10 championship courts, year-round play, and a community that lives for the dink.

ON THE TIMELINE
We don't have exact dates yet, and we won't guess. When we lock in a timeline, waitlist members hear first — along with membership details and pre-opening events.

You're on the list. First word on dates, memberships, and opening events.

Until then, follow along on social for behind-the-scenes from the build.

See you on the courts,
The Dink House Team

Visit: ${siteUrl}
Unsubscribe: ${unsubscribeUrl}
Questions? ${BRAND.supportEmail}
`;
}

export const APP_FEATURES_SUBJECT = "Your club. Your community.";

function featureCard(label: string, title: string, body: string): string {
  return `
    <p style="margin: 0 0 8px; font-family: ${fontStack()}; font-size: 11px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: ${BRAND.lime};">${escapeHtml(label)}</p>
    <p style="margin: 0 0 8px; font-family: ${displayStack()}; font-size: 22px; letter-spacing: 0.5px; line-height: 1.1; text-transform: uppercase; color: ${BRAND.white};">${escapeHtml(title)}</p>
    <p style="margin: 0; font-family: ${fontStack()}; font-size: 14px; line-height: 1.55; color: ${BRAND.muted};">${body}</p>
  `;
}

function featureRow(left: string, right: string): string {
  const cell = (inner: string) => `
    <td class="col" width="48%" valign="top" bgcolor="${BRAND.panel}" style="width: 48%; background-color: ${BRAND.panel}; border-radius: 8px; padding: 18px 18px 20px;">
      ${inner}
    </td>
  `;

  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin: 0 0 16px;">
      <tr>
        ${cell(left)}
        <td class="gutter" width="4%" style="width: 4%; font-size: 0; line-height: 0;">&nbsp;</td>
        ${cell(right)}
      </tr>
    </table>
  `;
}

/**
 * Waitlist feature email for The Dink House app.
 * Same payload as the waitlist update: first name, site, unsubscribe link.
 */
export function generateAppFeaturesEmailHTML(
  data: WaitlistUpdateEmailData,
): string {
  const siteUrl = origin(data.site_url || BRAND.defaultSiteUrl);
  const firstName = escapeHtml(data.first_name);
  const unsubscribeUrl = data.unsubscribe_url
    ? escapeHtml(data.unsubscribe_url)
    : `${siteUrl}/unsubscribe`;

  const bodyHtml = `
    <p style="margin: 0 0 16px; font-family: ${fontStack()}; font-size: 16px; line-height: 1.6; color: ${BRAND.white};">
      Hi ${firstName},
    </p>
    <p style="margin: 0 0 8px; font-family: ${fontStack()}; font-size: 16px; line-height: 1.6; color: ${BRAND.white};">
      Court time is only the start. The Dink House app is how the club actually runs — reserve a court, find a game, get better, and stay with the players you play with.
    </p>
    <p style="margin: 0 0 20px; font-family: ${fontStack()}; font-size: 16px; line-height: 1.6; color: ${BRAND.white};">
      More than court bookings. Your pickleball community, all in one place.
    </p>
    ${featureRow(
      featureCard(
        "Learn",
        "Level up",
        "Narrated lessons on the court, from your first serve to advanced doubles: drops, teamwork, and stacking. Each week, six moments and one question — what's your shot?",
      ),
      featureCard(
        "Chat",
        "Find a game",
        "Message a player or start a group and line up a fourth. Friends, open play, and club news stay in the same place as the conversation.",
      ),
    )}
    ${featureRow(
      featureCard(
        "Buy & sell",
        "Player to player",
        "Paddles, bags, shoes, apparel, and balls. Posting is free. You pay each other directly, and you can search by brand, model, and size.",
      ),
      featureCard(
        "Book",
        "On court, fast",
        "Reserve a court in a few taps. Join open play, clinics, leagues, and events. Check in at the desk, and find a nearby tournament when you want a partner.",
      ),
    )}
    <p style="margin: 4px 0 0; font-family: ${fontStack()}; font-size: 15px; line-height: 1.6; color: ${BRAND.white};">
      Members book further ahead and pay less for court time. The app is also how members get in.
    </p>
    ${panel(
      `<p style="margin: 0; font-family: ${fontStack()}; font-size: 15px; line-height: 1.6; color: ${BRAND.white};">DHL is the club's own rating, from 2.0 to 5.0. It learns from the score of every doubles game you play at The Dink House, so a close game still moves your level. It sits on your home screen, and it is how you get into games that fit.</p>`,
      "Your level, on the home screen",
    )}
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin: 8px 0 24px; background-color: ${BRAND.lime};">
      <tr>
        <td style="padding: 22px 24px; text-align: center;">
          <p style="margin: 0 0 8px; font-family: ${displayStack()}; font-size: 22px; letter-spacing: 1px; color: ${BRAND.black}; text-transform: uppercase;">
            Built by players, for players
          </p>
          <p style="margin: 0; font-family: ${fontStack()}; font-size: 15px; line-height: 1.5; color: ${BRAND.black};">
            The app opens with the club. You're already on the list, so you hear first.
          </p>
        </td>
      </tr>
    </table>
    <p style="margin: 8px 0 0; font-family: ${fontStack()}; font-size: 16px; line-height: 1.6; color: ${BRAND.white};">
      See you on the courts,<br />
      <strong style="color: ${BRAND.lime};">The Dink House Team</strong>
    </p>
    <p style="margin: 28px 0 0; font-family: ${fontStack()}; font-size: 12px; line-height: 1.5; color: ${BRAND.muted};">
      Don't want these updates? <a href="${unsubscribeUrl}" style="color: ${BRAND.lime}; text-decoration: none;">Unsubscribe</a>
    </p>
  `;

  return renderDinkHouseEmail({
    siteUrl,
    preheader:
      "Book a court, learn the game, find a partner, and trade gear — one app for the whole club.",
    eyebrow: "The Dink House app",
    heading: "Your club. Your community.",
    bodyHtml,
    cta: { label: "Visit The Dink House", href: siteUrl },
  });
}

export function generateAppFeaturesEmailText(
  data: WaitlistUpdateEmailData,
): string {
  const siteUrl = origin(data.site_url || BRAND.defaultSiteUrl);
  const unsubscribeUrl = data.unsubscribe_url || `${siteUrl}/unsubscribe`;

  return `THE DINK HOUSE
${BRAND.tagline}

YOUR CLUB. YOUR COMMUNITY.

Hi ${data.first_name},

Court time is only the start. The Dink House app is how the club actually runs — reserve a court, find a game, get better, and stay with the players you play with.

More than court bookings. Your pickleball community, all in one place.

LEARN — LEVEL UP
Narrated lessons on the court, from your first serve to advanced doubles: drops, teamwork, and stacking. Each week, six moments and one question — what's your shot?

CHAT — FIND A GAME
Message a player or start a group and line up a fourth. Friends, open play, and club news stay in the same place as the conversation.

BUY & SELL — PLAYER TO PLAYER
Paddles, bags, shoes, apparel, and balls. Posting is free. You pay each other directly, and you can search by brand, model, and size.

BOOK — ON COURT, FAST
Reserve a court in a few taps. Join open play, clinics, leagues, and events. Check in at the desk, and find a nearby tournament when you want a partner.

Members book further ahead and pay less for court time. The app is also how members get in.

YOUR LEVEL, ON THE HOME SCREEN
DHL is the club's own rating, from 2.0 to 5.0. It learns from the score of every doubles game you play at The Dink House, so a close game still moves your level. It sits on your home screen, and it is how you get into games that fit.

Built by players, for players.
The app opens with the club. You're already on the list, so you hear first.

See you on the courts,
The Dink House Team

Visit: ${siteUrl}
Unsubscribe: ${unsubscribeUrl}
Questions? ${BRAND.supportEmail}
`;
}

export function generateContributionEmailText(
  data: ContributionEmailData,
): string {
  const {
    first_name,
    amount,
    tier_name,
    contribution_date,
    contribution_id,
    payment_method,
    stripe_charge_id,
    benefits_text,
    on_founders_wall,
    display_name,
    founders_wall_message,
    site_url = BRAND.defaultSiteUrl,
  } = data;

  const founders = on_founders_wall
    ? `\nFOUNDERS WALL\nDisplayed as: ${display_name}\n${founders_wall_message}\n`
    : "";

  return `THE DINK HOUSE
${BRAND.tagline}

Hi ${first_name},

Thank you for your contribution to The Dink House! You're helping build Bell County's first indoor pickleball facility.

RECEIPT
Amount: $${amount}
Tier: ${tier_name}
Date: ${contribution_date}
Transaction ID: ${contribution_id}
Payment Method: ${payment_method}
Stripe Charge ID: ${stripe_charge_id}

BENEFITS
${benefits_text}
${founders}
Visit: ${origin(site_url)}

Questions? ${BRAND.supportEmail}

— The Dink House Team
`;
}
