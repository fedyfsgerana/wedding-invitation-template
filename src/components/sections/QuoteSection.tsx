import { Reveal } from "@/components/ui/Reveal";
import { weddingData } from "@/lib/weddingData";

export function QuoteSection() {
    const { quote } = weddingData;

    return (
        <section id="kutipan" className="bg-accent px-6 py-24 text-accent-foreground sm:px-10 sm:py-32">
            <Reveal className="mx-auto max-w-3xl">
                <p className="flex items-center gap-3 text-[11px] tracking-[0.35em] uppercase opacity-60">
                    <span className="tabular-nums">01</span>
                    <span className="h-px w-6 bg-current" aria-hidden="true" />
                    <span>Pembuka</span>
                </p>
                <blockquote className="mt-10">
                    <p className="font-serif text-3xl leading-snug sm:text-5xl sm:leading-tight">“{quote.text}”</p>
                    <footer className="mt-10 flex items-center gap-4 text-[11px] tracking-[0.35em] uppercase opacity-70">
                        <span className="h-px w-10 bg-current" aria-hidden="true" />
                        {quote.source}
                    </footer>
                </blockquote>
            </Reveal>
        </section>
    );
}
