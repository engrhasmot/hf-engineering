interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

/**
 * No HF domain/email is registered yet. Email is therefore only sent when
 * a real provider, sender and recipient are explicitly configured through
 * environment variables. Otherwise this reports not-configured honestly
 * instead of pretending a message was delivered to an unpublished address.
 */
export async function sendEmail(options: EmailOptions) {
  const provider = process.env.EMAIL_PROVIDER;
  const from = process.env.EMAIL_FROM;

  if (!options.to || provider !== 'sendgrid' || !process.env.SENDGRID_API_KEY || !from) {
    return { success: false, skipped: true, reason: 'email-not-configured' as const };
  }

  try {
    const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.SENDGRID_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        personalizations: [{ to: [{ email: options.to }] }],
        from: { email: from },
        subject: options.subject,
        content: [{ type: 'text/html', value: options.html }],
      }),
    });
    return { success: res.ok, skipped: false };
  } catch (err) {
    console.error('SendGrid email failed:', err);
    return { success: false, skipped: false };
  }
}
