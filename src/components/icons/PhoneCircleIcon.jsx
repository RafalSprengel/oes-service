export default function PhoneCircleIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="22.5" stroke="currentColor" strokeWidth="2" />
      <path
        fill="currentColor"
        d="M17.5 13h4l2.5 7-3 2.2c1.8 3.8 4.9 6.8 8.8 8.6l2.2-3 7 2.5v4.2c0 1.4-1.2 2.6-2.6 2.5C24.5 36 13 24.500 13 15.600c0-1.400 1.100-2.600 2.500-2.600z"
      />
    </svg>
  );
}