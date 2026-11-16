"use client";

import { Check, Copy, Gift } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/components/providers/ToastProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { copyText } from "@/lib/clipboard";
import { weddingData } from "@/lib/weddingData";

function formatAccountNumber(number: string) {
    return number.replace(/\s+/g, "").replace(/(.{4})(?=.)/g, "$1 ");
}

export function GiftSection() {
    const toast = useToast();
    const { accounts, shippingAddress } = weddingData.gift;
    const [copiedKey, setCopiedKey] = useState<string | null>(null);

    if (accounts.length === 0 && !shippingAddress) return null;

    async function handleCopy(key: string, text: string, successMessage: string) {
        const copied = await copyText(text);
        if (!copied) {
            toast.error("Gagal menyalin. Silakan salin manual.");
            return;
        }
        setCopiedKey(key);
        toast.success(successMessage);
        setTimeout(() => setCopiedKey((current) => (current === key ? null : current)), 2000);
    }

    return (
        <section id="amplop" className="bg-sand px-6 py-20 sm:py-28">
            <SectionTitle
                eyebrow="Wedding Gift"
                title="Tanda kasih"
                subtitle="Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika ingin memberikan tanda kasih, dapat melalui:"
            />
            <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
                {accounts.map((account, index) => {
                    const key = `${account.bank}-${account.number}`;
                    const copied = copiedKey === key;
                    return (
                        <Reveal key={key} delay={index * 0.1}>
                            <div className="relative aspect-[1.6] overflow-hidden rounded-2xl bg-linear-135 from-[#3b3936] to-[#6b655d] p-6 text-[#faf8f4] shadow-xl shadow-black/15">
                                <span className="absolute -top-12 -right-12 size-44 rounded-full border border-white/10" aria-hidden="true" />
                                <span className="absolute -top-6 -right-6 size-32 rounded-full border border-white/10" aria-hidden="true" />
                                <div className="relative flex h-full flex-col justify-between">
                                    <div className="flex items-start justify-between">
                                        <span
                                            className="h-8 w-11 rounded-md bg-linear-to-br from-[#efeae2] to-[#a89c8c] shadow-inner"
                                            aria-hidden="true"
                                        />
                                        <p className="font-serif text-xl font-semibold tracking-widest">{account.bank}</p>
                                    </div>
                                    <p className="text-xl tracking-[0.18em] tabular-nums sm:text-2xl">{formatAccountNumber(account.number)}</p>
                                    <div className="flex items-end justify-between gap-3">
                                        <div className="min-w-0">
                                            <p className="text-[10px] tracking-[0.25em] uppercase opacity-70">Atas nama</p>
                                            <p className="mt-0.5 truncate font-medium">{account.holder}</p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleCopy(key, account.number.replace(/\s+/g, ""), `Nomor rekening ${account.bank} disalin`)
                                            }
                                            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-medium backdrop-blur transition hover:bg-white/25"
                                        >
                                            {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
                                            {copied ? "Tersalin" : "Salin"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    );
                })}

                {shippingAddress && (
                    <Reveal delay={accounts.length * 0.1} className="md:col-span-2">
                        <div className="relative rounded-3xl bg-surface p-8 text-center shadow-sm">
                            <div className="pointer-events-none absolute inset-2 rounded-[1.25rem] border border-ornament/40" aria-hidden="true" />
                            <div className="relative">
                                <Gift className="mx-auto size-7 text-highlight" aria-hidden="true" />
                                <p className="mt-3 font-script text-4xl text-accent">Kirim Kado</p>
                                <p className="mt-3 font-medium">{shippingAddress.recipient}</p>
                                <p className="mx-auto mt-1 max-w-sm text-sm leading-relaxed text-muted">{shippingAddress.address}</p>
                                <button
                                    type="button"
                                    onClick={() =>
                                        handleCopy(
                                            "address",
                                            `${shippingAddress.recipient}, ${shippingAddress.address}`,
                                            "Alamat pengiriman disalin",
                                        )
                                    }
                                    className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-accent px-5 py-2 text-[11px] font-medium tracking-[0.12em] uppercase transition hover:bg-accent hover:text-accent-foreground"
                                >
                                    {copiedKey === "address" ? (
                                        <Check className="size-3.5" aria-hidden="true" />
                                    ) : (
                                        <Copy className="size-3.5" aria-hidden="true" />
                                    )}
                                    {copiedKey === "address" ? "Tersalin" : "Salin Alamat"}
                                </button>
                            </div>
                        </div>
                    </Reveal>
                )}
            </div>
        </section>
    );
}
