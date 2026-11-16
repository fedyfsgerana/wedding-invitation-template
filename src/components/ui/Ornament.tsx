import Image from "next/image";

type OrnamentProps = {
    className?: string;
};

export function Ornament({ className }: OrnamentProps) {
    return (
        <svg
            viewBox="0 0 200 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            aria-hidden="true"
            className={className}
        >
            <path d="M0 12h76" />
            <path d="M124 12h76" />
            <path d="M100 3c-4 4-4 14 0 18c4-4 4-14 0-18z" />
            <path d="M98 12c-6-6-14-6-18 0c4 4 12 4 18 0z" />
            <path d="M102 12c6-6 14-6 18 0c-4 4-12 4-18 0z" />
            <circle cx="100" cy="12" r="1.5" fill="currentColor" />
        </svg>
    );
}

type ArchFrameProps = {
    src: string;
    alt: string;
    sizes: string;
    className?: string;
    preload?: boolean;
};

export function ArchFrame({ src, alt, sizes, className, preload = false }: ArchFrameProps) {
    return (
        <div className={`rounded-t-full border border-ornament/60 p-1.5 ${className ?? ""}`}>
            <div className="relative aspect-3/4 overflow-hidden rounded-t-full bg-sand">
                <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />
            </div>
        </div>
    );
}
