const icons = {
  play: { fill: true, body: <path d="M8 5.2v13.6a.6.6 0 0 0 .93.5l10.4-6.8a.6.6 0 0 0 0-1L8.93 4.7a.6.6 0 0 0-.93.5Z" /> },
  arrowRight: { body: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></> },
  arrowUpRight: { body: <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></> },
  arrowUp: { body: <><path d="M12 19V5" /><path d="m6 11 6-6 6 6" /></> },
  arrowLeft: { body: <><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></> },
  download: { body: <><path d="M12 3v12" /><path d="m7.5 10.5 4.5 4.5 4.5-4.5" /><path d="M4 20h16" /></> },
  mail: { body: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></> },
  phone: { body: <path d="M21 16.4v2.5a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.2 2 2 0 0 1 3.1 1h2.5a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L6.7 8.7a16 16 0 0 0 6 6l1.1-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" /> },
  mapPin: { body: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.7" /></> },
  check: { body: <path d="m20 6-11 11-5-5" /> },
  chevronLeft: { body: <path d="m15 18-6-6 6-6" /> },
  chevronRight: { body: <path d="m9 18 6-6-6-6" /> },
  close: { body: <><path d="M6 6l12 12" /><path d="M18 6 6 18" /></> },
  eye: { body: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></> },
  scissors: { body: <><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M8.6 8.6 20 20" /><path d="M20 4 8.6 15.4" /></> },
  spark: { body: <><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" /><path d="M19 16.5v3.5" /><path d="M17.25 18.25h3.5" /><path d="M5 3v2.5" /><path d="M3.75 4.25h2.5" /></> },
  graduation: { body: <><path d="m2 9.5 10-5 10 5-10 5-10-5Z" /><path d="M6 11.8V16c2.2 2 9.8 2 12 0v-4.2" /><path d="M22 9.5V15" /></> },
  film: { body: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 4v16" /><path d="M17 4v16" /><path d="M3 9h4" /><path d="M3 15h4" /><path d="M17 9h4" /><path d="M17 15h4" /></> },
  clock: { body: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.2 2" /></> },
  send: { body: <><path d="m21.5 2.5-7 19-4-8.5-8.5-4 19.5-6.5Z" /><path d="M10.5 13 21.5 2.5" /></> },
  globe: { body: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" /></> },
  whatsapp: { fill: true, body: <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.03 1.02-1.03 2.48s1.06 2.87 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.7.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.57-.34m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.89-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.89-9.88 9.89m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.23-6.17-3.48-8.42Z" /> },
};

export default function Icon({ name, size = 20, strokeWidth = 1.8, className = '', ...rest }) {
  const icon = icons[name];
  if (!icon) return null;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={icon.fill ? 'currentColor' : 'none'}
      stroke={icon.fill ? 'none' : 'currentColor'}
      strokeWidth={icon.fill ? undefined : strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...rest}
    >
      {icon.body}
    </svg>
  );
}
