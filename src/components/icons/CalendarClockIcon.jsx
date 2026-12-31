export default function CalendarClockIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 21H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
      <path d="M7 2v4M15 2v4M3 9h16" />
      <path d="M7 13h.01M11 13h.01M7 17h.01" strokeWidth="2.4" />
      <circle cx="17" cy="17" r="5" />
      <path d="M17 14.5V17l1.8 1" />
    </svg>
  );
}