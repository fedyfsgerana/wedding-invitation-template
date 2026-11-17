import { NotchedPanel, ScrollFlourish } from "@/components/ui/Filigree";
import { Ornament } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { weddingData } from "@/lib/weddingData";

export function QuoteSection() {
    const { quote } = weddingData;
    if (!quote) return null;

    return (
        <section id="kutipan" className="px-4 py-20 sm:px-6 sm:py-24">
            <Reveal className="mx-auto max-w-2xl">
                <NotchedPanel
                    className="shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
                    contentClassName="px-6 py-9 text-center sm:px-10"
                >
                    <div className="flex items-center justify-center gap-2">
                        <ScrollFlourish className="w-8 shrink-0 text-gold" />
                        <p className="font-serif text-xl font-bold tracking-[0.15em] text-gold uppercase">{quote.source}</p>
                        <ScrollFlourish className="w-8 shrink-0 -scale-x-100 text-gold" />
                    </div>
                    <blockquote className="mt-5">
                        <p className="font-serif text-lg leading-relaxed italic sm:text-xl">&ldquo;{quote.text}&rdquo;</p>
                    </blockquote>
                    <Ornament className="mx-auto mt-6 w-36 text-gold" />
                </NotchedPanel>
            </Reveal>
        </section>
    );
}
