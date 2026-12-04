import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail, Pencil } from 'lucide-react';
import Button from '../ui/Button';
import WhatsAppButton from '../ui/WhatsAppButton';
import { bookingPage } from '../../data/booking';
import { buildGmailLink, buildInquiryMessage, buildMailtoLink } from '../../utils/inquiry';
import './InquiryReady.css';

/** Shown after the form validates. Nothing is sent from here; the visitor chooses how. */
export default function InquiryReady({ values, room, offer, nights, onEdit }) {
  const panelRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    panelRef.current?.focus();
    panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const message = buildInquiryMessage(values, { room, offer, nights });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div ref={panelRef} tabIndex={-1} className="inquiry-ready">
      <span className="inquiry-ready__badge" aria-hidden="true">
        <Check size={22} />
      </span>
      <h2 className="inquiry-ready__title">{bookingPage.ready.title}</h2>
      <p className="inquiry-ready__text">{bookingPage.ready.text}</p>

      <pre className="inquiry-ready__message">{message}</pre>

      <div className="inquiry-ready__actions">
        <Button href={buildMailtoLink(message)} icon={Mail} iconPosition="start">
          Send by Email
        </Button>
        <Button
          href={buildGmailLink(message)}
          external
          variant="outline"
          icon={Mail}
          iconPosition="start"
        >
          Open in Gmail
        </Button>
        <WhatsAppButton message={message} />
        <Button variant="outline" icon={Copy} iconPosition="start" onClick={handleCopy}>
          {copied ? 'Copied to clipboard' : 'Copy Inquiry'}
        </Button>
      </div>

      <p className="inquiry-ready__hint">
        “Send by Email” opens your computer’s default email app. If nothing happens, use Gmail or
        copy the inquiry.
      </p>

      <p className="inquiry-ready__status" role="status">
        {copied ? 'Inquiry copied to your clipboard.' : ''}
      </p>

      <Button variant="link" icon={Pencil} iconPosition="start" onClick={onEdit}>
        Edit inquiry
      </Button>
    </div>
  );
}