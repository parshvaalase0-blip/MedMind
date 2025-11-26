import * as React from "react"
import { cn } from "@/lib/utils"

export function Logo({ className, ...props }: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 200 40"
            className={cn("w-auto h-10", className)}
            {...props}
        >
            <path
                d="M33.8 28.38V12.5h5.52v15.88h-5.52zM48.74 28.38l-4.24-5.8h-1.2v5.8h-5.52V12.5h6.72c2.4 0 4.1.28 5.12 1.44 1.48 1.6 1.48 3.8 1.48 5.2 0 2.2-1.28 4.2-3.24 5.28l4.8 5.96h-6.92zm-5.44-7.92h1c1.2 0 1.84-.76 1.84-2.48 0-1.4-.4-2.4-1.8-2.4h-1.04v4.88zM61.82 28.38V12.5h11.2v4.4h-5.68v2.48h5.2v4.24h-5.2v2.76h5.84v4h-11.36zM82.86 28.38l-4.24-5.8h-1.2v5.8h-5.52V12.5h6.72c2.4 0 4.1.28 5.12 1.44 1.48 1.6 1.48 3.8 1.48 5.2 0 2.2-1.28 4.2-3.24 5.28l4.8 5.96h-6.92zm-5.44-7.92h1c1.2 0 1.84-.76 1.84-2.48 0-1.4-.4-2.4-1.8-2.4h-1.04v4.88zM96.78 28.38V12.5h5.52v15.88h-5.52zM113.82 28.38l-4.32-10.4-4.32 10.4h-6.08l7.24-15.88h5.2l7.24 15.88h-5.96zM130.46 28.38V12.5h11.2v4.4h-5.68v2.48h5.2v4.24h-5.2v2.76h5.84v4h-11.36z"
                fill="#1E3A5F"
                fontFamily="Space Grotesk, sans-serif"
                fontWeight="bold"
                fontSize="24"
            >
                <text x="40" y="28">MedMine</text>
            </path>
            <path
                fill="#D9534F"
                d="M25.33 13.12v-5.6h-6.8v5.6h-5.5v6.8h5.5v6.8h6.8v-6.8h5.6v-6.8h-5.6z"
            />
            <path
                fill="#469597"
                d="M25.33 26.72v-6.8h-6.8v-5.5l-2.73 2.74.85.84-3.57 3.58 4.25 4.24 3.58-3.57.84.85 2.73-2.74h6.8v6.8h-5.6zM6.03 19.92h5.5v-6.8h-5.5v6.8z"
            />
            <path
                fill="none"
                stroke="#469597"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                d="M21.92 14.85l-4.24 4.24-4.24-4.24 2.12-2.12 2.12 2.12 2.12-2.12z"
            />
        </svg>
    )
}
