import { MessageCircle } from 'lucide-react';
import Button from './Button';
import { siteConfig } from '../../data/siteConfig';
import { buildWhatsAppLink, isWhatsAppConfigured } from '../../utils/whatsapp';
import './WhatsAppButton.css';

/**
 * Configurable WhatsApp option. Hidden if switched off in siteConfig,
 * disabled with a hint until VITE_WHATSAPP_NUMBER is set.
 */
export default function WhatsAppButton({
  message,
  variant = 'outline',
  size = 'md',
  fullWidth = false,
  children = 'Send via WhatsApp',
}) {
  if (!siteConfig.whatsapp.enabled) return null;

  if (!isWhatsAppConfigured()) {
    return (
      <div className="whatsapp">
        <Button
          variant={variant}
          size={size}
          fullWidth={fullWidth}
          icon={MessageCircle}
          iconPosition="start"
          disabled
        >
          {children}
        </Button>
        <p className="whatsapp__hint">
          WhatsApp is not configured in this demo. Set <code>VITE_WHATSAPP_NUMBER</code> in{' '}
          <code>.env.local</code> to enable it.
        </p>
      </div>
    );
  }

  return (
    <Button
      href={buildWhatsAppLink(message)}
      external
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      icon={MessageCircle}
      iconPosition="start"
    >
      {children}
    </Button>
  );
}