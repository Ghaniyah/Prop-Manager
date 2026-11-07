export function upcomingDueTemplate(params: {
  tenantName: string;
  dueDate: Date;
  amountCents: number;
  payUrl?: string;
}) {
  const amount = (params.amountCents / 100).toFixed(2);
  const due = params.dueDate.toLocaleDateString();
  const payCta = params.payUrl
    ? `<p><a href="${params.payUrl}" style="display:inline-block;padding:10px 16px;background:#0ea5e9;color:#fff;text-decoration:none;border-radius:6px">Pay now</a></p>`
    : "";
  return `
  <div style="font-family:Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;">
    <h2>Upcoming Rent Due</h2>
    <p>Hi ${params.tenantName},</p>
    <p>This is a friendly reminder that your rent of <strong>$${amount}</strong> is due on <strong>${due}</strong>.</p>
    ${payCta}
    <p>If you've already paid, please ignore this message.</p>
    <p>Thank you,</p>
    <p>Prop Manager</p>
  </div>`;
}

export function dueTodayTemplate(params: {
  tenantName: string;
  amountCents: number;
  payUrl?: string;
}) {
  const amount = (params.amountCents / 100).toFixed(2);
  const payCta = params.payUrl
    ? `<p><a href="${params.payUrl}" style="display:inline-block;padding:10px 16px;background:#0ea5e9;color:#fff;text-decoration:none;border-radius:6px">Pay now</a></p>`
    : "";
  return `
  <div style="font-family:Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;">
    <h2>Rent Due Today</h2>
    <p>Hi ${params.tenantName},</p>
    <p>Your rent payment of <strong>$${amount}</strong> is due today.</p>
    ${payCta}
    <p>Thank you,</p>
    <p>Prop Manager</p>
  </div>`;
}
