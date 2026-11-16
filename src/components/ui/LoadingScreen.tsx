import { weddingData } from "@/lib/weddingData";

export function LoadingScreen() {
    return (
        <div className="fixed inset-0 z-60 flex flex-col items-center justify-center gap-4 bg-background" role="status">
            <div className="flex size-20 animate-pulse items-center justify-center rounded-full border border-accent font-serif text-2xl text-accent">
                {weddingData.site.initials}
            </div>
            <p className="text-xs tracking-[0.3em] text-muted uppercase">Memuat undangan</p>
        </div>
    );
}
