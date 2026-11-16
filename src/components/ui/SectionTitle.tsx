import { Reveal } from "@/components/ui/Reveal";

type SectionTitleProps = {
    eyebrow?: string;
    title: string;
    subtitle?: string;
};

export function SectionTitle({ eyebrow, title, subtitle }: SectionTitleProps) {
    return (
        <Reveal className="mb-10 text-center">
            {eyebrow && <p className="font-script text-2xl text-accent">{eyebrow}</p>}
            <h2 className="mt-1 font-serif text-3xl font-semibold tracking-wide sm:text-4xl">{title}</h2>
            <div className="mx-auto mt-4 flex items-center justify-center gap-3" aria-hidden="true">
                <span className="h-px w-12 bg-accent/50" />
                <span className="size-1.5 rotate-45 bg-accent" />
                <span className="h-px w-12 bg-accent/50" />
            </div>
            {subtitle && <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">{subtitle}</p>}
        </Reveal>
    );
}
