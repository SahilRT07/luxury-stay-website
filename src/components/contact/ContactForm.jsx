import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, Pencil, Send } from 'lucide-react';
import Button from '../ui/Button';
import FormField from '../ui/FormField';
import SendOptions from '../ui/SendOptions';
import { contactLimits, contactPage, contactTopics } from '../../data/contact';
import { buildContactMessage, getContactSubject } from '../../utils/inquiry';
import { validateContact } from '../../utils/validation';
import './ContactForm.css';

const FIELD_ORDER = ['name', 'email', 'phone', 'message'];

const initialValues = { name: '', email: '', phone: '', topic: 'general', message: '' };

function ContactReady({ values, onEdit }) {
  const panelRef = useRef(null);

  useEffect(() => {
    panelRef.current?.focus();
    panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const message = buildContactMessage(values);
  const { ready } = contactPage.form;

  return (
    <div ref={panelRef} tabIndex={-1} className="contact-ready">
      <span className="contact-ready__badge" aria-hidden="true">
        <Check size={22} />
      </span>
      <h3 className="contact-ready__title">{ready.title}</h3>
      <p className="contact-ready__text">{ready.text}</p>
      <pre className="contact-ready__message">{message}</pre>
      <SendOptions message={message} subject={getContactSubject(values)} />
      <Button variant="link" icon={Pencil} iconPosition="start" onClick={onEdit}>
        Edit message
      </Button>
    </div>
  );
}

export default function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [stage, setStage] = useState('form');

  const errors = useMemo(() => validateContact(values), [values]);
  const errorCount = Object.keys(errors).length;

  const fieldId = (name) => `${uid}-${name}`;
  const update = (name, value) => setValues((previous) => ({ ...previous, [name]: value }));
  const markTouched = (name) => () => setTouched((previous) => ({ ...previous, [name]: true }));
  const errorFor = (name) => (submitted || touched[name] ? errors[name] : undefined);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);

    if (errorCount > 0) {
      const first = FIELD_ORDER.find((name) => errors[name]);
      document.getElementById(fieldId(first))?.focus();
      return;
    }
    setStage('ready');
  };

  if (stage === 'ready') {
    return <ContactReady values={values} onEdit={() => setStage('form')} />;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <h3 className="contact-form__title">{contactPage.form.title}</h3>

      {submitted && errorCount > 0 && (
        <p className="contact-form__alert" role="alert">
          Please check the {errorCount} highlighted {errorCount === 1 ? 'field' : 'fields'} below.
        </p>
      )}

      <div className="contact-form__grid">
        <FormField
          id={fieldId('name')}
          name="name"
          label="Full name"
          required
          autoComplete="name"
          value={values.name}
          onChange={update}
          onBlur={markTouched('name')}
          error={errorFor('name')}
          className="contact-form__full"
        />
        <FormField
          id={fieldId('email')}
          name="email"
          label="Email"
          type="email"
          required
          autoComplete="email"
          value={values.email}
          onChange={update}
          onBlur={markTouched('email')}
          error={errorFor('email')}
        />
        <FormField
          id={fieldId('phone')}
          name="phone"
          label="Phone (optional)"
          type="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={update}
          onBlur={markTouched('phone')}
          error={errorFor('phone')}
        />
        <FormField
          name="topic"
          label="Topic"
          type="select"
          options={contactTopics}
          value={values.topic}
          onChange={update}
          className="contact-form__full"
        />
        <FormField
          id={fieldId('message')}
          name="message"
          label="Message"
          type="textarea"
          rows={6}
          required
          maxLength={contactLimits.maxMessageLength + 100}
          value={values.message}
          onChange={update}
          onBlur={markTouched('message')}
          error={errorFor('message')}
          hint={`${values.message.length} / ${contactLimits.maxMessageLength} characters`}
          className="contact-form__full"
        />
      </div>

      <div className="contact-form__actions">
        <Button type="submit" size="lg" icon={Send}>
          Review Message
        </Button>
        <p className="contact-form__note">
          You will review your message before choosing how to send it. Nothing is submitted from
          this page.
        </p>
      </div>
    </form>
  );
}