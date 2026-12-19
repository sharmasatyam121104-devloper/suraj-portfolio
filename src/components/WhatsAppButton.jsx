import { profile } from '../data/portfolio';
import Icon from './Icons';

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-fab"
      href={profile.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Suraj on WhatsApp (opens in a new tab)"
    >
      <Icon name="whatsapp" size={21} />
      <span>WhatsApp</span>
    </a>
  );
}
