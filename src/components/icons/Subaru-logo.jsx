import { useId } from "react";

export default function SubaruLogo({
    width = 600,
    height = 350,
    className = "",
    textColor = "#0E1013",
}) {
    const uid = useId().replace(/:/g, "");
    const rimOuterId = `rimOuter-${uid}`;
    const rimInnerId = `rimInner-${uid}`;
    const blueBgId = `blueBg-${uid}`;
    const starMetalId = `starMetal-${uid}`;
    const starDropId = `starDrop-${uid}`;

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 600 350"
            width={width}
            height={height}
            className={className}
            fill="none"
        >
            <defs>
                <linearGradient id={rimOuterId} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F7F9FC" />
                    <stop offset="22%" stopColor="#B9C1CA" />
                    <stop offset="50%" stopColor="#E6EBF1" />
                    <stop offset="78%" stopColor="#767F89" />
                    <stop offset="100%" stopColor="#D2D8E0" />
                </linearGradient>

                <linearGradient id={rimInnerId} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#6B737D" />
                    <stop offset="35%" stopColor="#D5DCE4" />
                    <stop offset="70%" stopColor="#F8FAFC" />
                    <stop offset="100%" stopColor="#8A939E" />
                </linearGradient>

                <radialGradient id={blueBgId} cx="38%" cy="32%" r="68%" fx="36%" fy="30%">
                    <stop offset="0%" stopColor="#0E63BA" />
                    <stop offset="45%" stopColor="#05397D" />
                    <stop offset="85%" stopColor="#021D4A" />
                    <stop offset="100%" stopColor="#011233" />
                </radialGradient>

                <linearGradient id={starMetalId} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="52%" stopColor="#EDF1F5" />
                    <stop offset="75%" stopColor="#C5CDD6" />
                    <stop offset="100%" stopColor="#9BA4B0" />
                </linearGradient>

                <filter id={starDropId} x="-15%" y="-15%" width="130%" height="130%">
                    <feDropShadow dx="0" dy="2.5" stdDeviation="2.2" floodColor="#000A1F" floodOpacity="0.7" />
                </filter>
            </defs>

            <ellipse cx="300" cy="132" rx="224" ry="110" fill="#4A525D" />
            <ellipse cx="300" cy="132" rx="222" ry="108" fill={`url(#${rimOuterId})`} />
            <ellipse cx="300" cy="132" rx="209" ry="96" fill={`url(#${rimInnerId})`} />
            <ellipse cx="300" cy="132" rx="203" ry="90" fill={`url(#${blueBgId})`} stroke="#011438" strokeWidth="2" />

            <g fill={`url(#${starMetalId})`} stroke="#485363" strokeWidth="1.2" strokeLinejoin="round" filter={`url(#${starDropId})`}>
                <path d="M 218 52 Q 223 102 232 106 Q 241 110 342 114 Q 241 118 232 122 Q 223 126 218 178 Q 213 126 204 122 Q 195 118 103 114 Q 195 110 204 106 Q 213 102 218 52 Z" />

                <path d="M 412 86 Q 415 108 421 111 Q 427 113 466 115 Q 427 117 421 119 Q 415 122 412 142 Q 409 122 403 119 Q 397 117 356 115 Q 397 113 403 111 Q 409 108 412 86 Z" />

                <path d="M 342 120 Q 345 138 350 140 Q 355 142 390 144 Q 355 146 350 148 Q 345 150 342 168 Q 339 150 334 148 Q 329 146 293 144 Q 329 142 334 140 Q 339 138 342 120 Z" />

                <path d="M 436 122 Q 439 139 444 141 Q 449 143 482 145 Q 449 147 444 149 Q 439 151 436 168 Q 433 151 428 149 Q 423 147 392 145 Q 423 143 428 141 Q 433 139 436 122 Z" />

                <path d="M 294 152 Q 297 169 302 171 Q 307 173 342 175 Q 307 177 302 179 Q 297 181 294 198 Q 291 181 286 179 Q 281 177 244 175 Q 281 173 286 171 Q 291 169 294 152 Z" />

                <path d="M 386 154 Q 389 170 394 172 Q 399 174 432 176 Q 399 178 394 180 Q 389 182 386 198 Q 383 182 378 180 Q 373 178 342 176 Q 373 174 378 172 Q 383 170 386 154 Z" />
            </g>

            <g
                fill={textColor}
                stroke={textColor}
                strokeWidth="2"
                strokeLinejoin="round"
                transform="translate(0 -48.24) scale(1 1.18)"
            >
                <path d="M 88 268 L 136 268 Q 142 268 142 273.5 Q 142 279 136 279 L 92 279 Q 87 279 87 283 Q 87 287 92 287 L 128 287 Q 144 287 144 301 Q 144 316 128 316 L 80 316 Q 74 316 74 310.5 Q 74 305 80 305 L 125 305 Q 130 305 130 301 Q 130 297 125 297 L 89 297 Q 73 297 73 283 Q 73 268 88 268 Z" />

                <path d="M 157 274 Q 157 268 164 268 Q 171 268 171 274 L 171 299 Q 171 305 178 305 L 210 305 Q 217 305 217 299 L 217 274 Q 217 268 224 268 Q 231 268 231 274 L 231 300 Q 231 316 213 316 L 175 316 Q 157 316 157 300 Z" />

                <path d="M 246 274 Q 246 268 253 268 L 302 268 Q 317 268 317 280 Q 317 288 309 291 Q 319 294 319 303 Q 319 316 303 316 L 253 316 Q 246 316 246 310 Z M 260 278.5 L 260 286.5 L 298 286.5 Q 303 286.5 303 282.5 Q 303 278.5 298 278.5 Z M 260 296.5 L 260 305.5 L 299 305.5 Q 305 305.5 305 301 Q 305 296.5 299 296.5 Z" />

                <path d="M 364 268 Q 371 268 375 274 L 403 308 Q 406 312 403 315 Q 399 318 394 314 L 387 305 L 347 305 L 340 314 Q 335 318 331 315 Q 328 312 331 308 L 359 274 Q 363 268 364 268 Z M 367 281 L 355 295 L 379 295 Z" />

                <path d="M 416 274 Q 416 268 423 268 L 473 268 Q 489 268 489 283 Q 489 295 477 298 L 489 309 Q 493 313 489 316 Q 484 318 479 314 L 463 299 L 430 299 L 430 310 Q 430 316 423 316 Q 416 316 416 310 Z M 430 279 L 430 289 L 470 289 Q 475 289 475 284 Q 475 279 470 279 Z" />

                <path d="M 502 274 Q 502 268 509 268 Q 516 268 516 274 L 516 299 Q 516 305 523 305 L 555 305 Q 562 305 562 299 L 562 274 Q 562 268 569 268 Q 576 268 576 274 L 576 300 Q 576 316 558 316 L 520 316 Q 502 316 502 300 Z" />
            </g>
        </svg>
    );
}