import axios from "axios";

export const triggerN8nLeadWebhook = async (lead) => {
  const webhookUrl = process.env.N8N_WEBHOOK_LEAD_URL;
  if (!webhookUrl) {
    return { triggered: false, skipped: true };
  }

  try {
    const headers = {
      "Content-Type": "application/json",
    };

    if (process.env.N8N_WEBHOOK_SECRET) {
      headers["x-sharvi-secret"] = process.env.N8N_WEBHOOK_SECRET;
    }

    await axios.post(
      webhookUrl,
      {
        event: "lead.created",
        timestamp: new Date().toISOString(),
        lead: {
          id: lead._id,
          type: lead.type,
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          company: lead.company,
          serviceInterest: lead.serviceInterest,
          packageInterest: lead.packageInterest,
          budgetRange: lead.budgetRange,
          timeline: lead.timeline,
          preferredDate: lead.preferredDate,
          preferredTime: lead.preferredTime,
          message: lead.message,
          sourcePage: lead.sourcePage,
        },
      },
      { headers, timeout: 6000 }
    );

    return { triggered: true, error: "" };
  } catch (error) {
    return { triggered: false, error: `n8n webhook failed: ${error.message}` };
  }
};
