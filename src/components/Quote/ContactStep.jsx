import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import { getEstimate, validateContact } from '../../quote/flow';
import { buildSubject, buildSummary, formatEstimate } from '../../quote/summary';
import { PROJECTS } from '../../demos/logic';
import CopyRequest from './CopyRequest';

const CONTACT_API_URL = import.meta.env.VITE_CONTACT_API_URL;

const FIELDS = [
  { name: 'name', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', type: 'tel', autoComplete: 'tel' },
];

const ContactStep = ({ headingRef, quote, onSent }) => {
  const { t, i18n } = useTranslation('quote');
  const [contact, setContact] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const formRef = useRef(null);

  const { answers, sentence, reference } = quote;
  const estimate = getEstimate(answers);
  const suffix = answers.need === 'hire' ? '_hire' : '';

  // La demande est toujours rédigée en français, quelle que soit la langue du visiteur.
  const tFr = i18n.getFixedT('fr', 'quote');
  const summary = buildSummary(tFr, {
    answers, sentence, contact, estimate, referenceTitle: PROJECTS[reference],
  });

  const update = ({ target: { name, value } }) => {
    const nextContact = { ...contact, [name]: value };
    setContact(nextContact);
    // Une erreur affichée disparaît dès qu'elle est corrigée.
    if (errors[name]) setErrors({ ...errors, [name]: validateContact(nextContact)[name] });
  };

  const submit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;
    const found = validateContact(contact);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      formRef.current.elements[firstError].focus();
      return;
    }

    setStatus('sending');
    try {
      if (!CONTACT_API_URL) throw new Error("VITE_CONTACT_API_URL n'est pas définie");
      const response = await fetch(CONTACT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: contact.name.trim(),
          email: contact.email.trim(),
          phone: contact.phone.trim(),
          subject: buildSubject(tFr, answers.need),
          message: summary,
          language: i18n.resolvedLanguage,
        }),
      });
      if (!response.ok) throw new Error(`Envoi refusé (${response.status})`);
      onSent({ name: contact.name.trim(), email: contact.email.trim() });
    } catch (error) {
      console.error(error);
      setStatus('failed');
    }
  };

  return (
    <form className="step contact-step" ref={formRef} onSubmit={submit} noValidate>
      <div className="step-top">
        <button type="button" className="button-quiet" onClick={quote.back}>
          <ArrowLeft size={18} aria-hidden="true" />
          {t('nav.back')}
        </button>
        <p className="step-position">{t('nav.last')}</p>
      </div>
      <h2 ref={headingRef} tabIndex={-1}>{t(`contact.title${suffix}`)}</h2>

      {estimate && (
        <p className="contact-estimate">
          {t('contact.estimate')} <mark>{t('analysis.estimate', formatEstimate(estimate, i18n.resolvedLanguage))}</mark>
        </p>
      )}

      {FIELDS.map(({ name, required, ...input }) => (
        <div className="field" key={name}>
          <label htmlFor={name}>{t(`contact.${name}`)}</label>
          <input
            id={name}
            name={name}
            value={contact[name]}
            onChange={update}
            aria-required={required}
            aria-invalid={Boolean(errors[name])}
            aria-describedby={errors[name] ? `${name}-error` : undefined}
            {...input}
          />
          {errors[name] && <p className="field-error" id={`${name}-error`}>{t(`contact.errors.${name}`)}</p>}
        </div>
      ))}

      <div className="field">
        <label htmlFor="message">{t('contact.message')}</label>
        <textarea id="message" name="message" rows={3} maxLength={3000} value={contact.message} onChange={update} />
      </div>

      <p className="privacy">{t('contact.privacy')}</p>

      <div className="step-actions">
        <button type="submit" className="button-primary" aria-disabled={status === 'sending'}>
          {t(status === 'sending' ? 'contact.sending' : `contact.submit${suffix}`)}
        </button>
      </div>

      {status === 'failed' && (
        <div className="send-failed">
          <p role="alert">{t('contact.failed')}</p>
          <CopyRequest text={summary} />
          <a className="text-link" href="https://www.linkedin.com/in/kamellaidi" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      )}
    </form>
  );
};

export default ContactStep;
