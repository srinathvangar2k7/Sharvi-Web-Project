import axios from "axios";

const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";

const sendBrevoEmail = async ({ to, subject, htmlContent, replyTo }) => {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    return { skipped: true, reason: "BREVO_API_KEY not configured" };
  }

  const senderEmail = process.env.BREVO_SENDER_EMAIL || "hello@sharvidigitalsolutions.com";
  const senderName = process.env.BREVO_SENDER_NAME || "Sharvi Digital Solutions";

  const payload = {
    sender: { name: senderName, email: senderEmail },
    to,
    subject,
    htmlContent,
  };

  if (replyTo) {
    payload.replyTo = replyTo;
  }

  const response = await axios.post(BREVO_ENDPOINT, payload, {
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    timeout: 8000,
  });

  return { skipped: false, messageId: response.data?.messageId };
};

export const sendLeadEmails = async (lead) => {
  const result = {
    brevoAdminNotified: false,
    brevoClientConfirmed: false,
    error: "",
  };

  if (!process.env.BREVO_API_KEY) {
    return result;
  }

  const adminEmail =
    process.env.ADMIN_NOTIFICATION_EMAIL || "hello@sharvidigitalsolutions.com";

  try {
    await sendBrevoEmail({
      to: [{ email: adminEmail, name: "Sharvi Digital Team" }],
      replyTo: { email: lead.email, name: lead.name },
      subject: `[New ${lead.type.toUpperCase()} Lead] ${lead.name} — ${
        lead.serviceInterest || "General Enquiry"
      }`,
      htmlContent: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #061B35;">
          <div style="background: #082B55; color: #FFFFFF; padding: 20px 24px; border-radius: 8px 8px 0 0;">
            <h2 style="margin: 0;">New Website ${lead.type.toUpperCase()} Submission</h2>
            <p style="margin: 6px 0 0; color: #CBD5E1;">Sharvi Digital Solutions — Lead Desk</p>
          </div>
          <div style="border: 1px solid #E2E8F0; border-top: none; padding: 24px; border-radius: 0 0 8px 8px;">
            <p><strong>Name:</strong> ${lead.name}</p>
            <p><strong>Email:</strong> ${lead.email}</p>
            <p><strong>Phone / WhatsApp:</strong> ${lead.phone}</p>
            ${lead.company ? `<p><strong>Company:</strong> ${lead.company}</p>` : ""}
            ${lead.serviceInterest ? `<p><strong>Service:</strong> ${lead.serviceInterest}</p>` : ""}
            ${lead.packageInterest ? `<p><strong>Package:</strong> ${lead.packageInterest}</p>` : ""}
            ${lead.budgetRange ? `<p><strong>Budget:</strong> ${lead.budgetRange}</p>` : ""}
            ${lead.preferredDate ? `<p><strong>Preferred Date/Time:</strong> ${lead.preferredDate} ${lead.preferredTime || ""}</p>` : ""}
            <p><strong>Message:</strong><br/>${lead.message}</p>
            <hr style="border: none; border-top: 1px solid #E2E8F0; margin: 20px 0;" />
            <p style="font-size: 12px; color: #64748B;">Source page: ${lead.sourcePage}</p>
          </div>
        </div>
      `,
    });
    result.brevoAdminNotified = true;
  } catch (err) {
    result.error += `Admin email failed: ${err.message}; `;
  }

  try {
    await sendBrevoEmail({
      to: [{ email: lead.email, name: lead.name }],
      subject: "We received your request — Sharvi Digital Solutions",
      htmlContent: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #061B35;">
          <div style="background: #082B55; color: #FFFFFF; padding: 24px; border-radius: 8px 8px 0 0;">
            <h2 style="margin: 0;">Thank you for reaching out, ${lead.name}!</h2>
            <p style="margin: 6px 0 0; color: #CBD5E1;">Sharvi Digital Solutions • Your Digital Growth Partner</p>
          </div>
          <div style="border: 1px solid #E2E8F0; border-top: none; padding: 24px; border-radius: 0 0 8px 8px;">
            <p>We have received your ${lead.type} request and our strategy team in Narayangaon will review your requirements shortly.</p>
            <p>Need an immediate discussion? Reach us directly on WhatsApp at <strong>+91 89994 13686</strong>.</p>
            <p style="margin-top: 24px;">Warm regards,<br/><strong>Sharvi Digital Solutions</strong><br/>Take Your Business Online.</p>
          </div>
        </div>
      `,
    });
    result.brevoClientConfirmed = true;
  } catch (err) {
    result.error += `Client confirmation failed: ${err.message}; `;
  }

  return result;
};
