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

const OPEN_PLAY_IMAGES = "https://market.thedinkhousepb.com/email/open-play";

const OPEN_PLAY_STEPS = [
  {
    file: "step-1-type-your-email.png",
    alt: "On the website, step 1. Tap the box and type the email you use in the app.",
  },
  {
    file: "step-2-tap-the-green-button.png",
    alt: "On the website, step 2. Tap the green button that says Sign up to test.",
  },
  {
    file: "step-3-tap-sign-up.png",
    alt: "In the app, step 1. Open the app and tap the green Sign up button.",
  },
  {
    file: "step-4-tap-a-hoodie.png",
    alt: "In the app, step 2. Tap the hoodie you want. Slide up to see all five.",
  },
  {
    file: "step-5-tap-your-size.png",
    alt: "In the app, step 3. Tap your size. S, M, L, XL, or XXL.",
  },
  {
    file: "step-6-tap-save.png",
    alt: "In the app, step 4. Tap the green button that says Save my hoodie.",
  },
] as const;

export interface OpenPlayHoodieEmailData {
  first_name: string;
  spots_left: number;
  site_url?: string;
  unsubscribe_url?: string;
  draft?: boolean;
  tester?: boolean;
}

export function generateOpenPlayHoodieEmailHTML(
  data: OpenPlayHoodieEmailData,
): string {
  const siteUrl = origin(data.site_url || BRAND.defaultSiteUrl);
  const firstName = escapeHtml(data.first_name);
  const spots = data.spots_left;
  const spotsLine =
    spots <= 0
      ? "All 10 spots are taken."
      : `${spots} of 10 spots are still open.`;
  const draftNote = data.draft
    ? `<p style="margin: 0 0 16px; font-family: ${fontStack()}; font-size: 15px; line-height: 1.5; color: ${BRAND.black}; background-color: ${BRAND.lime}; padding: 14px 16px;">This is a draft. It has not been sent to the list.</p>`
    : "";
  const unsubscribe = data.unsubscribe_url
    ? `<p style="margin: 28px 0 0; font-family: ${fontStack()}; font-size: 12px; line-height: 1.5; color: ${BRAND.muted};">Don't want these updates? <a href="${escapeHtml(data.unsubscribe_url)}" style="color: ${BRAND.lime}; text-decoration: none;">Unsubscribe</a></p>`
    : data.tester
      ? `<p style="margin: 28px 0 0; font-family: ${fontStack()}; font-size: 12px; line-height: 1.5; color: ${BRAND.muted};">You're getting this because you asked to test the app. Reply to this email if you don't want test mail.</p>`
      : "";

  const bodyHtml = `
    ${draftNote}
    <p style="margin: 0 0 16px; font-family: ${fontStack()}; font-size: 18px; line-height: 1.6; color: ${BRAND.white};">
      Hi ${firstName},
    </p>
    <p style="margin: 0 0 16px; font-family: ${fontStack()}; font-size: 18px; line-height: 1.6; color: ${BRAND.white};">
      Ten players can help us test the app at open play. Each person gets one free hoodie. You pick the design and the size. Sizes are S, M, L, XL, and XXL. The play date is not set yet.
    </p>
    ${panel(
      `<p style="margin: 0 0 14px; font-family: ${fontStack()}; font-size: 18px; line-height: 1.6; color: ${BRAND.white};"><strong style="color: ${BRAND.lime};">Automatic check-in.</strong> On a day you are signed up, the app can check you in when you get close to the club, about 150 meters away. It can do this even if the app is closed, once you allow location all the time. You can still show your code at the front desk.</p>
      <p style="margin: 0; font-family: ${fontStack()}; font-size: 18px; line-height: 1.6; color: ${BRAND.white};"><strong style="color: ${BRAND.lime};">Dink House Level.</strong> This is your level at our club, from 2.0 to 5.0. Beginner is 2.0 to 2.9, Intermediate is 3.0 to 3.9, and Advanced is 4.0 to 5.0. It moves when you play doubles here, and the score matters, not just who won. We use it so you play with people near your level.</p>`,
      "What you are helping us test",
    )}
    <p style="margin: 0 0 16px; font-family: ${fontStack()}; font-size: 18px; line-height: 1.6; color: ${BRAND.white};">
      Come play, try the check-in, and tell us if your level on the app looks right after the games. That is the test.
    </p>
    ${panel(
      `<p style="margin: 0; font-family: ${fontStack()}; font-size: 18px; line-height: 1.5; color: ${BRAND.white};">${escapeHtml(spotsLine)} One hoodie each.</p>`,
      "Spots",
    )}
    <p style="margin: 0 0 8px; font-family: ${fontStack()}; font-size: 18px; line-height: 1.6; color: ${BRAND.white};">
      There are two ways to sign up. Use the one that is easier for you.
    </p>
    <p style="margin: 24px 0 0; font-family: ${displayStack()}; font-size: 28px; letter-spacing: 1px; color: ${BRAND.lime}; text-transform: uppercase;">
      On the website
    </p>
    <p style="margin: 8px 0 0; font-family: ${fontStack()}; font-size: 18px; line-height: 1.6; color: ${BRAND.white};">
      Open <a href="${siteUrl}/open-play" style="color: ${BRAND.lime};">thedinkhousepb.com/open-play</a> on your phone. Then follow the two pictures.
    </p>
    ${OPEN_PLAY_STEPS.slice(0, 2).map((step) => emailPhoto(`${OPEN_PLAY_IMAGES}/${step.file}`, step.alt)).join("")}
    <p style="margin: 8px 0 0; font-family: ${displayStack()}; font-size: 28px; letter-spacing: 1px; color: ${BRAND.lime}; text-transform: uppercase;">
      No app yet
    </p>
    <p style="margin: 8px 0 16px; font-family: ${fontStack()}; font-size: 18px; line-height: 1.6; color: ${BRAND.white};">
      If you have not downloaded the app, sign up to be a tester first. Open <a href="${siteUrl}/test" style="color: ${BRAND.lime};">thedinkhousepb.com/test</a>, then install it on your phone. After that, come back and follow the pictures below.
    </p>
    <p style="margin: 8px 0 0; font-family: ${displayStack()}; font-size: 28px; letter-spacing: 1px; color: ${BRAND.lime}; text-transform: uppercase;">
      In the app
    </p>
    <p style="margin: 8px 0 0; font-family: ${fontStack()}; font-size: 18px; line-height: 1.6; color: ${BRAND.white};">
      When the app is on your phone, open it and follow these four pictures.
    </p>
    ${OPEN_PLAY_STEPS.slice(2).map((step) => emailPhoto(`${OPEN_PLAY_IMAGES}/${step.file}`, step.alt)).join("")}
    <p style="margin: 8px 0 0; font-family: ${fontStack()}; font-size: 18px; line-height: 1.6; color: ${BRAND.white};">
      See you on the courts,<br />
      <strong style="color: ${BRAND.lime};">The Dink House Team</strong>
    </p>
    ${unsubscribe}
  `;

  return renderDinkHouseEmail({
    siteUrl,
    preheader: `Help us test automatic check-in and your Dink House Level. ${spotsLine}`,
    eyebrow: data.draft ? "Draft" : "Open play testers",
    heading: "🚨 App testers wanted. First 10 get a free hoodie.",
    bodyHtml,
    cta: { label: "Sign up on the website", href: `${siteUrl}/open-play` },
  });
}

export function generateOpenPlayHoodieEmailText(
  data: OpenPlayHoodieEmailData,
): string {
  const siteUrl = origin(data.site_url || BRAND.defaultSiteUrl);
  const spots =
    data.spots_left <= 0
      ? "All 10 spots are taken."
      : `${data.spots_left} of 10 spots are still open.`;
  const draft = data.draft
    ? "DRAFT. This has not been sent to the list.\n\n"
    : "";

  return `THE DINK HOUSE
${BRAND.tagline}

${draft}Hi ${data.first_name},

Ten players can help us test the app at open play. Each person gets one free hoodie. You pick the design and the size. Sizes are S, M, L, XL, and XXL. The play date is not set yet.

WHAT YOU ARE HELPING US TEST
Automatic check-in. On a day you are signed up, the app can check you in when you get close to the club, about 150 meters away. It can do this even if the app is closed, once you allow location all the time. You can still show your code at the front desk.

Dink House Level. This is your level at our club, from 2.0 to 5.0. Beginner is 2.0 to 2.9, Intermediate is 3.0 to 3.9, and Advanced is 4.0 to 5.0. It moves when you play doubles here, and the score matters, not just who won. We use it so you play with people near your level.

Come play, try the check-in, and tell us if your level on the app looks right after the games. That is the test.

${spots} One hoodie each.

ON THE WEBSITE
Open ${siteUrl}/open-play on your phone.
1. Tap the box and type the email you use in the app.
2. Tap the green button that says Sign up to test.

NO APP YET
If you have not downloaded the app, sign up to be a tester first: ${siteUrl}/test
Install it on your phone, then come back to the steps below.

IN THE APP
1. Open the app and tap the green Sign up button.
2. Tap the hoodie you want. Slide your finger up to see all 5.
3. Tap your size. S, M, L, XL, or XXL.
4. Tap the green button that says Save my hoodie.

Sign up: ${siteUrl}/open-play
Questions? ${BRAND.supportEmail}
${
  data.unsubscribe_url
    ? `Unsubscribe: ${data.unsubscribe_url}\n`
    : data.tester
      ? "You're getting this because you asked to test the app. Reply if you don't want test mail.\n"
      : ""
}`;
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
