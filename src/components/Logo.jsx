import { useId } from 'react';

export default function Logo({ onClick, className = '' }) {
  const gradientId = useId();

  return (
    <a className={`logo ${className}`.trim()} href="#home" aria-label="Suraj Rajbhar — back to top" onClick={onClick}>
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="32" height="32" focusable="false">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#a637ff" />
              <stop offset="1" stopColor="#5c0091" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="8" fill={`url(#${gradientId})`} />
          <path d="M12.6 9.3v13.4a.7.7 0 0 0 1.07.6l10.1-6.7a.7.7 0 0 0 0-1.2L13.67 8.7a.7.7 0 0 0-1.07.6Z" fill="#fff" />
          <rect x="5" y="25.5" width="22" height="2" rx="1" fill="#fff" opacity=".9" />
        </svg>
      </span>
      <span className="logo-text">
        <span className="logo-name">SURAJ RAJBHAR</span>
        <span className="logo-role">Video Editor</span>
      </span>
    </a>
  );
}
