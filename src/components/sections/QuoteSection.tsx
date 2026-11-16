import { Ornament } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { weddingData } from "@/lib/weddingData";

export function QuoteSection() {
    const { quote } = weddingData;
    if (!quote) return null;

    return (
        <section id="kutipan" className="px-6 py-20 sm:py-28">
            <Reveal className="mx-auto max-w-2xl text-center">
                <Ornament className="mx-auto w-40 text-ornament" />
                <blockquote className="mt-8">
                    <p className="font-serif text-xl leading-relaxed italic sm:text-2xl">“{quote.text}”</p>
                    <footer className="mt-6 text-[11px] font-medium tracking-[0.35em] text-highlight uppercase">
                        {quote.source}
                    </footer>
                </blockquote>
                <Ornament className="mx-auto mt-8 w-40 rotate-180 text-ornament" />
            </Reveal>
        </section>
    );
}
