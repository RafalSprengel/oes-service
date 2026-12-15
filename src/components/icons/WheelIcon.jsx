export default function WheelIcon({ width = 80, height = 80, className = "" }) {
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
            <path d="M 46 18 C 28 18 16 32 16 50 C 16 68 28 82 46 82 L 54 82 C 72 82 84 68 84 50 C 84 32 72 18 54 18 Z" />
            <ellipse cx="55" cy="50" rx="24" ry="30" />
            <ellipse cx="55" cy="50" rx="16" ry="20" />
            <ellipse cx="55" cy="50" rx="4.5" ry="5.5" />
            <path d="M 55 30 L 55 44.5 M 55 55.5 L 55 70 M 39 50 L 50.5 50 M 59.5 50 L 71 50 M 44 36 L 51.5 46 M 58.5 54 L 66 64 M 66 36 L 58.5 46 M 51.5 54 L 44 64" strokeWidth="3" />
            <path d="M 28 28 L 33 30 M 22 40 L 27 41 M 21 53 L 26 53 M 25 66 L 30 65" strokeWidth="3.5" />
        </svg>
    );
}