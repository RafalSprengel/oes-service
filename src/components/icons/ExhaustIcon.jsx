export default function ExhaustIcon({ width = 80, height = 80, className = "" }) {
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
            <path d="M 33 44 L 64 26 C 69 23 76 26 79 31 C 82 36 80 43 75 46 L 44 64" />
            <ellipse cx="38.5" cy="54" rx="7" ry="11.5" transform="rotate(-30 38.5 54)" />
            <path d="M 48 53 L 71 40" />
            <path d="M 76 28 L 83 24 C 86 22 90 23 91 26 C 92 29 91 32 88 34 L 81 38" />
            <path d="M 33 52 L 22 58 M 38 61 L 27 67" />
            <ellipse cx="24.5" cy="62.5" rx="3" ry="5" transform="rotate(-30 24.5 62.5)" />
        </svg>
    );
}