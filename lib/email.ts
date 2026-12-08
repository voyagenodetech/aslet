import { resend } from "./resend";
import { formatUSD } from "./vehicles";

const FROM = process.env.RESEND_FROM_EMAIL!;

function wrapper(title: string, bodyHtml: string) {
  return `
  <div style="background:#000;padding:32px 0;font-family:Arial,sans-serif;">
    <div style="max-width:560px;margin:0 auto;background:#111;color:#f4f4f4;">
      <div style="padding:28px 32px;border-bottom:1px solid #262626;">
        <span style="font-size:15px;font-weight:700;letter-spacing:0.3em;">ASLET</span>
      </div>
      <div style="padding:32px;">
        <h1 style="font-size:22px;font-weight:400;margin:0 0 16px;">${title}</h1>
        ${bodyHtml}
      </div>
      <div style="padding:20px 32px;border-top:1px solid #262626;font-size:11px;color:#777;">
        This is an automated message. Please do not reply directly to this email.
      </div>
    </div>
  </div>`;
}

export async function sendWelcomeEmail(to: string, name: string) {
  const html = wrapper(
    `Welcome, ${name}.`,
    `<p style="font-size:14px;line-height:1.7;color:#ccc;">
       Your account has been created. You can now sign in to view your dashboard,
       track reservations, and manage your profile.
     </p>
     <a href="${process.env.NEXT_PUBLIC_SITE_URL}/dashboard"
        style="display:inline-block;margin-top:16px;padding:12px 20px;
               border:1px solid #777;color:#fff;text-decoration:none;font-size:12px;
               letter-spacing:0.1em;text-transform:uppercase;">
       Go to Dashboard
     </a>`,
  );

  return resend.emails.send({
    from: FROM,
    to,
    subject: "Welcome to Aslet",
    html,
  });
}

export async function sendProofReceivedEmail(params: {
  to: string;
  firstName: string;
  lastName: string;
  vehicleName: string;
  vehicleEdition: string;
  price: number;
  deposit: number;
  purchaseType: string;
  leadId: string;
  imageUrl: string;
  proofUrl: string;
}) {
  const {
    to,
    firstName,
    lastName,
    vehicleName,
    vehicleEdition,
    price,
    deposit,
    purchaseType,
    leadId,
    imageUrl,
    proofUrl,
  } = params;

  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:10px 0;border-top:1px solid #262626;color:#999;font-size:12px;">${label}</td>
      <td style="padding:10px 0;border-top:1px solid #262626;color:#fff;font-size:12px;text-align:right;">${value}</td>
    </tr>`;

  const html = wrapper(
    "Payment proof received.",
    `<p style="font-size:14px;line-height:1.7;color:#ccc;">
       Thank you, ${firstName} ${lastName}. We've received your proof of payment
       for the following reservation. Our concierge team will verify it shortly.
     </p>
     <img src="${imageUrl}" alt="${vehicleName}" width="496"
          style="width:100%;height:auto;margin-top:20px;display:block;" />
     <table style="width:100%;border-collapse:collapse;margin-top:12px;">
       ${row("Vehicle", vehicleName)}
       ${row("Edition", vehicleEdition)}
       ${row("Indicative price", formatUSD(price))}
       ${row("Deposit", formatUSD(deposit))}
       ${row("Plan", purchaseType)}
       ${row("Reference", leadId.slice(-8).toUpperCase())}
     </table>
     <p style="margin-top:20px;">
       <a href="${proofUrl}" style="font-size:12px;color:#d6aa67;">View submitted proof →</a>
     </p>`,
  );

  return resend.emails.send({
    from: FROM,
    to,
    subject: `Payment proof received — ${vehicleName}`,
    html,
  });
}
