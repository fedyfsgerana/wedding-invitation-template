import { Reveal } from "@/components/ui/Reveal";

type SectionTitleProps = {
    index?: string;
    eyebrow?: string;
    title: string;
    subtitle?: string;
};

export function SectionTitle({ index, eyebrow, title, subtitle }: SectionTitleProps) {
    return (
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            {(index || eyebrow) && (
                <p className="flex items-center justify-center gap-3 text-[11px] font-medium tracking-[0.35em] text-muted uppercase">
                    {index && <span className="tabular-nums">{index}</span>}
                    {index && eyebrow && <span className="h-px w-6 bg-border" aria-hidden="true" />}
                    {eyebrow && <span>{eyebrow}</span>}
                </p>
            )}
            <h2 className="mt-5 font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">{title}</h2>
            {subtitle && <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted">{subtitle}</p>}
        </Reveal>
    );
}
