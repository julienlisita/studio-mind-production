'use server';

import { headers } from 'next/headers';
import { z } from 'zod';
import {
  CONTACT_FIELDS,
  getFieldError,
  MAX_LENGTH,
  type ContactErrors,
  type ContactField,
} from '@/lib/contact';
import { sendContactEmail } from '@/server/services/contact.mail';
import { isRateLimited } from '@/server/services/rate-limit';

export type ContactResult =
  { status: 'sent' } | { status: 'invalid'; errors: ContactErrors } | { status: 'failed' };

const field = (name: ContactField) =>
  z
    .string()
    .max(MAX_LENGTH[name], 'Ce texte est trop long.')
    .superRefine((value, context) => {
      const message = getFieldError(name, value);
      if (message) context.addIssue({ code: 'custom', message });
    });

const schema = z.object({
  name: field('name'),
  need: field('need'),
  project: field('project'),
  link: field('link'),
  email: field('email'),
  phone: field('phone'),
});

export async function sendContact(formData: FormData): Promise<ContactResult> {
  // Piège à robots : un champ invisible qu'un visiteur ne remplit pas.
  if (formData.get('website_check')) return { status: 'sent' };

  const parsed = schema.safeParse(
    Object.fromEntries(CONTACT_FIELDS.map((name) => [name, formData.get(name) ?? '']))
  );
  if (!parsed.success) {
    const errors: ContactErrors = {};
    for (const issue of parsed.error.issues) {
      errors[issue.path[0] as ContactField] ??= issue.message;
    }
    return { status: 'invalid', errors };
  }

  const requestHeaders = await headers();
  const ip = requestHeaders.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (isRateLimited(ip)) return { status: 'failed' };

  return { status: (await sendContactEmail(parsed.data)) ? 'sent' : 'failed' };
}
