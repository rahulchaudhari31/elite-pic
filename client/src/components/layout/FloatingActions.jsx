import Icon from '../ui/Icon.jsx';
import { CONTACT } from '../../data/services.js';

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.13h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.36c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.21-8.24 8.21Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.64.8-.79.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.75.59.25 1.05.4 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29Z"
      />
    </svg>
  );
}

export default function FloatingActions() {
  return (
    <div className="floating-actions" role="group" aria-label="Quick contact options">
      <a
        className="floating-action floating-action--whatsapp"
        href={`${CONTACT.whatsapp}?text=${encodeURIComponent(
          'Hello ElitePic, I would like to ask about my immigration case.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message ElitePic on WhatsApp"
        title="Message us on WhatsApp"
      >
        <WhatsAppIcon />
        <span className="floating-action__label">WhatsApp</span>
      </a>

      <a
        className="floating-action floating-action--call"
        href={CONTACT.phoneHref}
        aria-label={`Call ElitePic on ${CONTACT.phone}`}
        title={`Call ${CONTACT.phone}`}
      >
        <Icon name="phone" size={21} />
        <span className="floating-action__label">Call us</span>
      </a>
    </div>
  );
}
