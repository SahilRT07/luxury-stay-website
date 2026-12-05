import { useState } from 'react';
import { Copy, Mail } from 'lucide-react';
import Button from './Button';
import WhatsAppButton from './WhatsAppButton';
import { buildGmailLink, buildMailtoLink } from '../../utils/inquiry';
import './SendOptions.css';

/**
 * The ways to send a prepared message: email app, Gmail, WhatsApp, or copy.
 * Nothing is sent by the site itself.
 */
export default function SendOptions({ message, subject, copyLabel = 'Copy Message' }) {
  const [copied, setCopied] = useState(false);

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
    <div className="send-options">
      <div className="send-options__actions">
        <Button href={buildMailtoLink(message, subject)} icon={Mail} iconPosition="start">
          Send by Email
        </Button>
        <Button
          href={buildGmailLink(message, subject)}
          external
          variant="outline"
          icon={Mail}
          iconPosition="start"
        >
          Open in Gmail
        </Button>
        <WhatsAppButton message={message} />
        <Button variant="outline" icon={Copy} iconPosition="start" onClick={handleCopy}>
          {copied ? 'Copied to clipboard' : copyLabel}
        </Button>
      </div>

      <p className="send-options__hint">
        “Send by Email” opens your computer’s default email app. If nothing happens, use Gmail or
        copy the message.
      </p>

      <p className="send-options__status" role="status">
        {copied ? 'Copied to your clipboard.' : ''}
      </p>
    </div>
  );
}