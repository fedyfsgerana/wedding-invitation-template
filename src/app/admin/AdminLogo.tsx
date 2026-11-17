import { weddingData } from "@/lib/weddingData";

const sizes = {
    md: "size-12 text-lg",
    lg: "size-16 text-2xl",
};

export function AdminLogo({ size = "md", className }: { size?: keyof typeof sizes; className?: string }) {
    return (
        <span
            className={`flex shrink-0 items-center justify-center rounded-full border-2 border-[#c9a24b] bg-[#6e1414] px-1 font-script leading-none text-[#f3dc9a] shadow-sm ring-4 ring-[#c9a24b]/20 ${sizes[size]} ${className ?? ""}`}
            aria-hidden="true"
        >
            {weddingData.site.initials}
        </span>
    );
}
