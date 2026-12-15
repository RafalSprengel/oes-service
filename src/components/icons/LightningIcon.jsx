export default function LightningIcon({ width = 80, height = 80, className = "" }) {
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
            <path d="M 56 18 L 31 54 L 49 54 L 43 82 L 69 46 L 51 46 Z" />
        </svg>
    );
}