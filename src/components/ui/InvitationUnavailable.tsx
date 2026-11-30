import { PageFrame } from "@/components/layout/PageFrame";
import {
  GoldPlate,
  NotchedPanel,
  ScrollFlourish,
} from "@/components/ui/Filigree";
import { Ornament, RumahGadang } from "@/components/ui/Ornament";
import { getOrderedCouple } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";

export function InvitationUnavailable({ slug }: { slug: string }) {
  const [first, second] = getOrderedCouple(weddingData.couple);

  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center px-8 py-20 text-center">
      <PageFrame />

      <RumahGadang className="w-28 text-gold" />
      <p className="text-gold-gradient mt-6 font-script text-6xl leading-none">
        Mohon Menunggu
      </p>
      <Ornament className="mx-auto mt-4 w-48 text-gold" />

      <NotchedPanel
        className="mt-8 w-full max-w-sm shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
        contentClassName="px-6 py-8"
      >
        <div className="flex items-center justify-center gap-2">
          <ScrollFlourish className="w-8 shrink-0 text-gold" />
          <h1 className="font-serif text-lg font-bold tracking-[0.12em] text-gold uppercase">
            Sedang Ramai
          </h1>
          <ScrollFlourish className="w-8 shrink-0 -scale-x-100 text-gold" />
        </div>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Undangan Anda belum bisa dimuat karena sedang banyak yang membuka.
          Mohon tunggu sebentar, lalu coba lagi.
        </p>
        <a
          href={`/?to=${encodeURIComponent(slug)}`}
          className="mt-6 inline-block transition hover:brightness-110"
        >
          <GoldPlate>Muat Ulang</GoldPlate>
        </a>
      </NotchedPanel>

      <p className="mt-10 text-xs tracking-[0.45em] text-gold uppercase">
        The Wedding of
      </p>
      <p className="text-gold-gradient mt-1 font-script text-4xl leading-tight whitespace-nowrap">
        {first.nickname} &amp; {second.nickname}
      </p>
    </main>
  );
}
