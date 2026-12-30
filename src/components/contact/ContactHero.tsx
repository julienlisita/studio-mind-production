'use client';

import { useEffect, useRef, useState, useTransition, type FormEvent } from 'react';
import { sendContact } from '@/app/(site)/contact/actions';
import { ArrowIcon } from '@/components/ui/Icons';
import Pending from '@/components/ui/Pending';
import Photo from '@/components/ui/Photo';
import { needs } from '@/data/contact';
import { site } from '@/data/site';
import {
  composeLetter,
  CONTACT_FIELDS,
  EMPTY_CONTACT,
  getFieldError,
  MAX_LENGTH,
  NEED_OPTIONS,
  REQUIRED_FIELDS,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from '@/lib/contact';
import { QUOTE_KEY } from '@/lib/quote';
import MessageWave from './MessageWave';
import '@/components/ui/ArrowLink.css';
import '@/components/ui/Button.css';
import './ContactHero.css';

/** Reprend la demande préparée sur la page Tarifs, puis l'efface. */
function readQuote(): Partial<ContactValues> | null {
  try {
    const data = JSON.parse(sessionStorage.getItem(QUOTE_KEY) ?? 'null');
    if (typeof data?.texte !== 'string') return null;
    sessionStorage.removeItem(QUOTE_KEY);
    const selected: number[] = Array.isArray(data.besoins) ? data.besoins : [];
    const single = selected.length === 1 ? needs[selected[0]]?.value : undefined;
    return {
      project: data.texte.replace('Bonjour, je', 'Je'),
      need: single ?? (selected.length ? 'autre chose' : ''),
    };
  } catch {
    return null;
  }
}

export default function ContactHero() {
  const [values, setValues] = useState<ContactValues>(EMPTY_CONTACT);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const [pending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);
  const thanksRef = useRef<HTMLHeadingElement>(null);
  const restoreRef = useRef(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const quote = readQuote();
      if (quote) setValues((current) => ({ ...current, ...quote }));
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // Après l'envoi : la page remonte et le remerciement prend le focus.
  useEffect(() => {
    if (sent) {
      document.getElementById('haut')?.scrollIntoView();
      thanksRef.current?.focus({ preventScroll: true });
    } else if (restoreRef.current) {
      restoreRef.current = false;
      formRef.current?.querySelector<HTMLInputElement>('#contact-name')?.focus();
    }
  }, [sent]);

  const focusFirstError = (found: ContactErrors) => {
    const first = CONTACT_FIELDS.find((name) => found[name]);
    if (first) formRef.current?.querySelector<HTMLElement>(`#contact-${first}`)?.focus();
  };

  const update = (name: ContactField, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    // Une erreur affichée se corrige pendant la saisie.
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: getFieldError(name, value) }));
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found: ContactErrors = {};
    for (const name of CONTACT_FIELDS) {
      const message = getFieldError(name, values[name]);
      if (message) found[name] = message;
    }
    setErrors(found);
    setFailed(false);
    if (Object.keys(found).length) return focusFirstError(found);

    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      try {
        const result = await sendContact(formData);
        if (result.status === 'sent') setSent(true);
        else if (result.status === 'invalid') {
          setErrors(result.errors);
          focusFirstError(result.errors);
        } else setFailed(true);
      } catch {
        setFailed(true);
      }
    });
  };

  const validCount = REQUIRED_FIELDS.filter((name) => !getFieldError(name, values[name])).length;

  const fieldProps = (name: ContactField) => ({
    id: `contact-${name}`,
    name,
    className: 'letter__input',
    value: values[name],
    maxLength: MAX_LENGTH[name],
    onChange: (event: { target: { value: string } }) => update(name, event.target.value),
    ...((REQUIRED_FIELDS as readonly string[]).includes(name) && {
      'aria-required': true,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `erreur-${name}` : undefined,
    }),
  });

  const error = (name: ContactField) =>
    errors[name] && (
      <p id={`erreur-${name}`} className="letter__error" role="alert">
        {errors[name]}
      </p>
    );

  return (
    <section
      id="haut"
      aria-labelledby="titre-haut"
      className="booth"
      data-level={validCount}
      data-sent={sent}
    >
      <div className="booth__photo">
        <Photo
          name="sessionChant01"
          alt="Une artiste chante devant le micro du studio, des guitares accrochées au mur derrière elle"
          sizes="(min-width: 1081px) 1000px, 100vw"
          eager
          position="100% 0"
          mobilePosition="72% 0"
          className="booth__image"
        />
        <div aria-hidden="true" className="booth__tint" />
        <div aria-hidden="true" className="booth__fade" />
      </div>

      <div className="wrap booth__content">
        <p className="booth__caption">
          Une artiste en session au studio.
          <br />
          La lumière monte à mesure que vous écrivez.
        </p>
        <div className="w-full max-w-[690px]">
          <h1 id="titre-haut" className="title display booth__title">
            À vous
            <br />
            le micro
          </h1>

          {sent ? (
            <div className="thanks">
              <h2 ref={thanksRef} tabIndex={-1} className="title title-compact thanks__title">
                Merci {values.name.trim().split(/\s+/)[0]}, on vous entend.
              </h2>
              <p className="thanks__intro">Voici ce que Mathieu lira&nbsp;:</p>
              <blockquote className="thanks__letter">{composeLetter(values)}</blockquote>
              <button
                type="button"
                className="arrow-link arrow-link--blue"
                onClick={() => {
                  restoreRef.current = true;
                  setSent(false);
                }}
              >
                Reprendre mon message <ArrowIcon />
              </button>
            </div>
          ) : (
            <>
              <p className="booth__intro">
                Parlons de votre projet. Complétez ces quelques lignes, comme un premier couplet.
              </p>
              <form ref={formRef} method="post" noValidate onSubmit={onSubmit} className="letter">
                <noscript>
                  <p className="letter__note">
                    Le formulaire nécessite JavaScript. Écrivez à{' '}
                    <a href={`mailto:${site.email}`}>{site.email}</a>.
                  </p>
                </noscript>
                <p className="mb-1.5">Bonjour Mathieu,</p>
                <div className="letter__row">
                  <label htmlFor="contact-name">je m’appelle</label>
                  <input
                    {...fieldProps('name')}
                    type="text"
                    placeholder="nom et prénom"
                    autoComplete="name"
                  />
                  {error('name')}
                </div>
                <div className="letter__row">
                  <label htmlFor="contact-need">et je cherche</label>
                  <select {...fieldProps('need')}>
                    <option value="">choisissez</option>
                    {NEED_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {error('need')}
                </div>
                <div className="letter__row letter__row--block">
                  <label htmlFor="contact-project">Mon projet, en quelques mots&nbsp;:</label>
                  <textarea
                    {...fieldProps('project')}
                    rows={2}
                    placeholder="votre musique, vos envies, où vous en êtes"
                  />
                  <MessageWave text={values.project} />
                  {error('project')}
                </div>
                <div className="letter__row">
                  <label htmlFor="contact-link">Pour l’écouter&nbsp;:</label>
                  <input
                    {...fieldProps('link')}
                    type="url"
                    placeholder="lien (facultatif)"
                    autoComplete="url"
                  />
                </div>
                <div className="letter__row">
                  <label htmlFor="contact-email">Répondez-moi à</label>
                  <input
                    {...fieldProps('email')}
                    type="email"
                    placeholder="adresse e-mail"
                    autoComplete="email"
                  />
                  {error('email')}
                </div>
                <div className="letter__row">
                  <label htmlFor="contact-phone">ou au</label>
                  <input
                    {...fieldProps('phone')}
                    type="tel"
                    placeholder="téléphone (facultatif)"
                    autoComplete="tel"
                  />
                </div>

                <input
                  type="text"
                  name="website_check"
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                {failed && (
                  <p className="letter__error mt-4" role="alert">
                    Votre message n’a pas pu être envoyé. Réessayez, ou écrivez à{' '}
                    <a className="underline" href={`mailto:${site.email}`}>
                      {site.email}
                    </a>
                    .
                  </p>
                )}

                <div className="mt-[34px] flex flex-wrap items-center gap-x-[26px] gap-y-4">
                  <button type="submit" className="btn w-full bureau:w-auto" disabled={pending}>
                    {pending ? 'Envoi en cours…' : 'Envoyer mon message'} <ArrowIcon />
                  </button>
                  <p className="letter__note">C’est une prise de contact, pas une réservation.</p>
                </div>
                <Pending
                  label="Information sur l’usage de vos données à compléter"
                  className="mt-7"
                />
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
