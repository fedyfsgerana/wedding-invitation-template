"use client";

import { Check, Copy, MapPin } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { weddingData } from "@/lib/weddingData";

function formatAccountNumber(number: string) {
    return number.replace(/\s+/g, "").replace(/(.{4})(?=.)/g, "$1 ");
}

async function copyText(text: string) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand("copy");
        document.body.removeChild(textarea);
        return copied;
    }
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
        <section id="amplop" className="px-6 py-20">
            <SectionTitle
                eyebrow="Tanda kasih"
                title="Amplop Digital"
                subtitle="Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika ingin memberikan tanda kasih, dapat melalui:"
            />
            <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
                {accounts.map((account, index) => {
                    const key = `${account.bank}-${account.number}`;
                    const copied = copiedKey === key;
                    return (
                        <Reveal key={key} delay={index * 0.1}>
                            <div className="relative aspect-[1.6] overflow-hidden rounded-2xl bg-linear-135 from-accent to-accent/70 p-5 text-accent-foreground shadow-lg">
                                <span className="absolute -top-10 -right-10 size-40 rounded-full bg-white/10" aria-hidden="true" />
                                <span className="absolute -bottom-16 -left-10 size-44 rounded-full bg-white/10" aria-hidden="true" />
                                <div className="relative flex h-full flex-col justify-between">
                                    <div className="flex items-start justify-between">
                                        <span className="h-8 w-11 rounded-md bg-linear-to-br from-yellow-200 to-yellow-500 shadow-inner" aria-hidden="true" />
                                        <p className="font-serif text-xl font-bold tracking-wider">{account.bank}</p>
                                    </div>
                                    <p className="font-mono text-xl tracking-widest tabular-nums sm:text-2xl">
                                        {formatAccountNumber(account.number)}
                                    </p>
                                    <div className="flex items-end justify-between gap-3">
                                        <div>
                                            <p className="text-[10px] tracking-widest uppercase opacity-80">Atas nama</p>
                                            <p className="font-semibold">{account.holder}</p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => handleCopy(key, account.number.replace(/\s+/g, ""))}
                                            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5 text-xs font-semibold backdrop-blur transition hover:bg-white/30"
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
                        <div className="rounded-2xl border border-border bg-surface p-6 text-center shadow-sm">
                            <MapPin className="mx-auto size-6 text-accent" aria-hidden="true" />
                            <p className="mt-3 font-serif text-xl font-semibold">Kirim Kado</p>
                            <p className="mt-2 text-sm font-semibold">{shippingAddress.recipient}</p>
                            <p className="mt-1 text-sm leading-relaxed text-muted">{shippingAddress.address}</p>
                            <button
                                type="button"
                                onClick={() => handleCopy("address", `${shippingAddress.recipient}, ${shippingAddress.address}`)}
                                className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-accent px-4 py-2 text-xs font-semibold text-accent transition hover:bg-accent hover:text-accent-foreground"
                            >
                                {copiedKey === "address" ? (
                                    <Check className="size-3.5" aria-hidden="true" />
                                ) : (
                                    <Copy className="size-3.5" aria-hidden="true" />
                                )}
                                {copiedKey === "address" ? "Tersalin" : "Salin Alamat"}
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
