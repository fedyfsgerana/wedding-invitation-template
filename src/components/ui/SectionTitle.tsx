import type { ReactNode } from "react";
import { Ornament, RumahGadang } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";

type SectionTitleProps = {
    title: string;
    eyebrow?: string;
    subtitle?: string;
    icon?: ReactNode;
    emblem?: boolean;
};

export function SectionTitle({ title, eyebrow, subtitle, icon, emblem = false }: SectionTitleProps) {
    return (
        <Reveal className="mx-auto mb-12 max-w-xl text-center">
            {emblem && <RumahGadang className="mx-auto mb-4 w-24 text-gold" />}
            {eyebrow && <p className="font-script text-3xl text-gold sm:text-4xl">{eyebrow}</p>}
            <div className="mt-1 flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-gold/60 sm:w-16" aria-hidden="true" />
                {icon && <span className="text-gold">{icon}</span>}
                <h2 className="font-serif text-2xl font-semibold tracking-[0.2em] text-gold uppercase sm:text-3xl">{title}</h2>
                <span className="h-px w-10 bg-gold/60 sm:w-16" aria-hidden="true" />
            </div>
            <Ornament className="mx-auto mt-4 w-52 text-gold" />
            {subtitle && <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted">{subtitle}</p>}
        </Reveal>
    );
}
