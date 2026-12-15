export default function SnowflakeIcon({ width = 80, height = 80, className = "" }) {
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
            <path d="M 50 16 L 50 84" />
            <path d="M 42 25 L 50 33 L 58 25" />
            <path d="M 42 75 L 50 67 L 58 75" />
            <g transform="rotate(60 50 50)">
                <path d="M 50 16 L 50 84" />
                <path d="M 42 25 L 50 33 L 58 25" />
                <path d="M 42 75 L 50 67 L 58 75" />
            </g>
            <g transform="rotate(120 50 50)">
                <path d="M 50 16 L 50 84" />
                <path d="M 42 25 L 50 33 L 58 25" />
                <path d="M 42 75 L 50 67 L 58 75" />
            </g>
        </svg>
    );
}