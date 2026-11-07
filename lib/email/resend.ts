import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;

export const resend = apiKey ? new Resend(apiKey) : null;

export async function sendEmail(opts: {
  to: string;
  subject: string;
  html: string;
  from?: string;
}) {
  if (!resend) {
    console.warn("RESEND_API_KEY is not configured. Skipping email send.");
    return { data: { id: "mock-email" }, error: null } as any;
  }

  const from = opts.from || "Prop Manager <no-reply@yourdomain.com>";
  return resend.emails.send({
    from,
    to: [opts.to],
    subject: opts.subject,
    html: opts.html,
  });
}
