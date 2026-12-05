import { useEffect, useRef } from 'react';
import { Check, Pencil } from 'lucide-react';
import Button from '../ui/Button';
import SendOptions from '../ui/SendOptions';
import { bookingPage } from '../../data/booking';
import { buildInquiryMessage } from '../../utils/inquiry';
import './InquiryReady.css';

/** Shown after the form validates. Nothing is sent from here; the visitor chooses how. */
export default function InquiryReady({ values, room, offer, nights, onEdit }) {
  const panelRef = useRef(null);

  useEffect(() => {
    panelRef.current?.focus();
    panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const message = buildInquiryMessage(values, { room, offer, nights });

  return (
    <div ref={panelRef} tabIndex={-1} className="inquiry-ready">
      <span className="inquiry-ready__badge" aria-hidden="true">
        <Check size={22} />
      </span>
      <h2 className="inquiry-ready__title">{bookingPage.ready.title}</h2>
      <p className="inquiry-ready__text">{bookingPage.ready.text}</p>

      <pre className="inquiry-ready__message">{message}</pre>

      <SendOptions message={message} copyLabel="Copy Inquiry" />

      <Button variant="link" icon={Pencil} iconPosition="start" onClick={onEdit}>
        Edit inquiry
      </Button>
    </div>
  );
}