import { Ornament } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";

type SectionTitleProps = {
    index?: string;
    eyebrow?: string;
    title: string;
    subtitle?: string;
};

export function SectionTitle({ eyebrow, title, subtitle }: SectionTitleProps) {
    return (
        <Reveal className="mx-auto mb-14 max-w-xl text-center">
            {eyebrow && <p className="font-script text-3xl text-highlight sm:text-4xl">{eyebrow}</p>}
            <h2 className="mt-1 font-serif text-3xl font-medium tracking-[0.12em] uppercase sm:text-4xl">{title}</h2>
            <Ornament className="mx-auto mt-5 w-40 text-ornament" />
            {subtitle && <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted">{subtitle}</p>}
        </Reveal>
    );
}
