export default function OilCanIcon({ width = 80, height = 80, className = "" }) {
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
            <path d="M 22 42 L 42 42 L 48 48 L 76 40 Q 80 39 81 43" />
            <path d="M 32 42 L 32 34 M 24 34 L 40 34" />
            <path d="M 22 42 L 13 37 Q 8 35 8 41 L 8 45 Q 8 48 12 49 L 22 53" />
            <path d="M 22 42 L 22 65 L 54 65 L 72 46 L 76 40" />
            <path d="M 81 51 C 81 51 85 57 85 60.5 A 4 4 0 1 1 77 60.5 C 77 57 81 51 81 51 Z" />
        </svg>
    );
}