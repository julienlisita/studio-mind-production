// Règles du formulaire de contact, partagées entre le navigateur et le serveur.
import { contactErrors, extraNeeds, needs } from '@/data/contact';

export const CONTACT_FIELDS = ['name', 'need', 'project', 'link', 'email', 'phone'] as const;
export const REQUIRED_FIELDS = ['name', 'need', 'project', 'email'] as const;

export type ContactField = (typeof CONTACT_FIELDS)[number];
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const EMPTY_CONTACT: ContactValues = {
  name: '',
  need: '',
  project: '',
  link: '',
  email: '',
  phone: '',
};

export const MAX_LENGTH: Record<ContactField, number> = {
  name: 120,
  need: 60,
  project: 3000,
  link: 500,
  email: 200,
  phone: 40,
};

export const NEED_OPTIONS: readonly string[] = [...needs.map((n) => n.value), ...extraNeeds];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function getFieldError(field: ContactField, value: string): string {
  const text = value.trim();
  if (field === 'email') {
    if (EMAIL.test(text)) return '';
    return text ? contactErrors.emailInvalid : contactErrors.emailMissing;
  }
  if (field === 'need') return NEED_OPTIONS.includes(text) ? '' : contactErrors.need;
  if (field === 'name' || field === 'project') return text ? '' : contactErrors[field];
  return '';
}

/** Récapitulatif affiché après l'envoi, et corps de l'e-mail en texte brut. */
export function composeLetter(values: ContactValues): string {
  const [name, need, project, link, email, phone] = CONTACT_FIELDS.map((f) => values[f].trim());
  const request =
    need === 'je ne sais pas encore'
      ? 'et je ne sais pas encore de quoi j’ai besoin'
      : `et je cherche ${need}`;
  return [
    `Bonjour Mathieu, je m’appelle ${name} ${request}.`,
    project,
    ...(link ? [`Pour l’écouter : ${link}`] : []),
    `Répondez-moi à ${email}${phone ? ` ou au ${phone}` : ''}.`,
  ].join('\n');
}
