export default function BrakeDiscIcon({ width = 80, height = 80, className = "" }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100 100"
            width={width}
            height={height}
            className={className}
            fill="none"
            stroke="#0A4595"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="50" cy="52" r="28" />
            <circle cx="50" cy="52" r="14" />
            <circle cx="50" cy="52" r="7" />
            <path d="M 50 18 A 34 34 0 0 1 84 52 L 64 52 A 14 14 0 0 0 50 38 Z" fill="#FFFFFF" />
            <circle cx="33" cy="40" r="1.5" fill="#0A4595" stroke="none" />
            <circle cx="29" cy="53" r="1.5" fill="#0A4595" stroke="none" />
            <circle cx="35" cy="66" r="1.5" fill="#0A4595" stroke="none" />
            <circle cx="50" cy="72" r="1.5" fill="#0A4595" stroke="none" />
            <circle cx="65" cy="66" r="1.5" fill="#0A4595" stroke="none" />
        </svg>
    );
}