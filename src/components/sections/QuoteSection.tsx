import { Reveal } from "@/components/ui/Reveal";
import { weddingData } from "@/lib/weddingData";

export function QuoteSection() {
    const { quote } = weddingData;

    return (
        <section id="kutipan" className="px-6 py-20">
            <Reveal className="mx-auto max-w-xl rounded-3xl border border-border bg-surface px-6 py-10 text-center shadow-sm">
                <p className="font-script text-5xl leading-none text-accent" aria-hidden="true">
                    “
                </p>
                <blockquote>
                    <p className="font-serif text-lg leading-relaxed italic sm:text-xl">{quote.text}</p>
                    <footer className="mt-5 text-sm font-semibold tracking-widest text-accent uppercase">{quote.source}</footer>
                </blockquote>
            </Reveal>
        </section>
    );
}
