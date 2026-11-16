"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { copyText } from "@/lib/clipboard";
import { weddingData } from "@/lib/weddingData";

function formatAccountNumber(number: string) {
    return number.replace(/\s+/g, "").replace(/(.{4})(?=.)/g, "$1 ");
}

export function GiftSection() {
    const { accounts, shippingAddress } = weddingData.gift;
    const [copiedKey, setCopiedKey] = useState<string | null>(null);

    if (accounts.length === 0 && !shippingAddress) return null;

    async function handleCopy(key: string, text: string) {
        const copied = await copyText(text);
        if (!copied) return;
        setCopiedKey(key);
        setTimeout(() => setCopiedKey((current) => (current === key ? null : current)), 2000);
    }

    return (
        <section id="amplop" className="bg-accent-soft/60 px-6 py-24 sm:px-10 sm:py-32">
            <SectionTitle
                index="08"
                eyebrow="Tanda kasih"
                title="Amplop digital"
                subtitle="Doa restu Anda adalah hadiah terindah. Namun jika ingin memberikan tanda kasih, dapat melalui:"
            />
            <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
                {accounts.map((account, index) => {
                    const key = `${account.bank}-${account.number}`;
                    const copied = copiedKey === key;
                    return (
                        <Reveal key={key} delay={index * 0.1}>
                            <div className="flex aspect-[1.6] flex-col justify-between rounded-xl bg-foreground p-6 text-background shadow-2xl shadow-black/20 sm:p-7">
                                <div className="flex items-start justify-between">
                                    <p className="text-sm font-semibold tracking-[0.3em] uppercase">{account.bank}</p>
                                    <span className="h-7 w-10 rounded-md border border-background/40" aria-hidden="true" />
                                </div>
                                <p className="text-xl tracking-[0.2em] tabular-nums sm:text-2xl">{formatAccountNumber(account.number)}</p>
                                <div className="flex items-end justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="text-[10px] tracking-[0.3em] uppercase opacity-60">Atas nama</p>
                                        <p className="mt-1 truncate font-serif text-xl">{account.holder}</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => handleCopy(key, account.number.replace(/\s+/g, ""))}
                                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-background/40 px-3.5 py-2 text-[10px] font-semibold tracking-[0.2em] uppercase transition hover:bg-background hover:text-foreground"
                                    >
                                        {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
                                        {copied ? "Tersalin" : "Salin"}
                                    </button>
                                </div>
                            </div>
                        </Reveal>
                    );
                })}

                {shippingAddress && (
                    <Reveal delay={accounts.length * 0.1} className="md:col-span-2">
                        <div className="grid gap-4 border-y border-foreground py-8 sm:grid-cols-[10rem_1fr_auto] sm:items-center">
                            <p className="text-[11px] tracking-[0.3em] text-muted uppercase">Kirim kado</p>
                            <div>
                                <p className="font-serif text-2xl">{shippingAddress.recipient}</p>
                                <p className="mt-1 text-sm leading-relaxed text-muted">{shippingAddress.address}</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => handleCopy("address", `${shippingAddress.recipient}, ${shippingAddress.address}`)}
                                className="inline-flex items-center gap-1.5 justify-self-start rounded-full border border-foreground px-4 py-2 text-[11px] font-semibold tracking-[0.15em] uppercase transition hover:bg-foreground hover:text-background"
                            >
                                {copiedKey === "address" ? (
                                    <Check className="size-3.5" aria-hidden="true" />
                                ) : (
                                    <Copy className="size-3.5" aria-hidden="true" />
                                )}
                                {copiedKey === "address" ? "Tersalin" : "Salin alamat"}
                            </button>
                        </div>
                    </Reveal>
                )}
            </div>
            <p className="sr-only" aria-live="polite">
                {copiedKey ? "Berhasil disalin" : ""}
            </p>
        </section>
    );
}
