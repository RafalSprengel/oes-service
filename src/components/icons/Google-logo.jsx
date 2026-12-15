import { useId } from "react";

export default function GoogleGLogo({
    width = 48,
    height = 48,
    className = "",
}) {
    const uid = useId().replace(/:/g, "");
    const gradId = `googleGGradient-${uid}`;

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            width={width}
            height={height}
            className={className}
            fill="none"
        >
            <defs>
                <linearGradient id={gradId} x1="12%" y1="10%" x2="88%" y2="90%">
                    <stop offset="0%" stopColor="#EA4335" />
                    <stop offset="32%" stopColor="#FBBC05" />
                    <stop offset="68%" stopColor="#34A853" />
                    <stop offset="100%" stopColor="#4285F4" />
                </linearGradient>
            </defs>

            <path
                d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917Z"
                fill={`url(#${gradId})`}
            />
        </svg>
    );
}