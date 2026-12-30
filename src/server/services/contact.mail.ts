import { site } from '@/data/site';
import { composeLetter, type ContactValues } from '@/lib/contact';

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] as string
  );

/** Envoie le message au studio par l'API Brevo. Retourne `false` en cas d'échec. */
export async function sendContactEmail(values: ContactValues): Promise<boolean> {
  const apiKey = process.env.BREVO_API_KEY;
  const sender = process.env.MAIL_SENDER_EMAIL;
  const recipient =
    process.env.CONTACT_NOTIFICATION_EMAIL || process.env.ADMIN_NOTIFICATION_EMAIL || site.email;

  if (!apiKey || !sender) {
    console.warn('[contact] BREVO_API_KEY ou MAIL_SENDER_EMAIL manquante, e-mail non envoyé');
    return false;
  }

  const letter = composeLetter(values);
  const name = values.name.trim();

  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        sender: { name: site.name, email: sender },
        to: [{ email: recipient }],
        replyTo: { email: values.email.trim(), name },
        subject: `Nouveau message du site : ${values.need}`,
        textContent: letter,
        htmlContent: `<p style="white-space:pre-line">${escapeHtml(letter)}</p>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error('[contact] erreur HTTP Brevo', response.status);
      return false;
    }
    return true;
  } catch (error) {
    console.error('[contact] erreur réseau Brevo', error);
    return false;
  }
}
