"use client";

import { Check, Copy, Gift } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/components/providers/ToastProvider";
import { GoldPanel } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { copyText } from "@/lib/clipboard";
import { weddingData } from "@/lib/weddingData";

function formatAccountNumber(number: string) {
    return number.replace(/\s+/g, "").replace(/(.{4})(?=.)/g, "$1 ");
}

const copyButtonClass =
    "inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold/70 px-3.5 py-1.5 text-xs font-semibold text-gold transition hover:bg-gold hover:text-maroon-dark";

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
        <section id="amplop" className="px-4 py-20 sm:px-6 sm:py-24">
            <SectionTitle
                title="Wedding Gift"
                icon={<Gift className="size-5" aria-hidden="true" />}
                subtitle="Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika ingin memberikan tanda kasih, dapat melalui:"
            />
            <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
                {accounts.map((account, index) => {
                    const key = `${account.bank}-${account.number}`;
                    const copied = copiedKey === key;
                    return (
                        <Reveal key={key} delay={index * 0.1}>
                            <div className="aspect-[1.6] rounded-xl border-2 border-gold-dark bg-linear-135 from-maroon-dark to-[#7a1d1d] p-1.5 shadow-xl shadow-black/40">
                                <div className="flex h-full flex-col justify-between rounded-lg border border-gold/40 p-5">
                                    <div className="flex items-start justify-between">
                                        <span className="bg-gold-gradient h-8 w-11 rounded-md shadow-inner" aria-hidden="true" />
                                        <p className="font-serif text-2xl font-bold tracking-widest text-gold">{account.bank}</p>
                                    </div>
                                    <p className="font-serif text-2xl font-semibold tracking-[0.15em] tabular-nums">
                                        {formatAccountNumber(account.number)}
                                    </p>
                                    <div className="flex items-end justify-between gap-3">
                                        <div className="min-w-0">
                                            <p className="text-[10px] font-semibold tracking-[0.25em] text-gold uppercase">Atas nama</p>
                                            <p className="truncate text-base font-semibold">{account.holder}</p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleCopy(key, account.number.replace(/\s+/g, ""), `Nomor rekening ${account.bank} disalin`)
                                            }
                                            className={copyButtonClass}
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
                        <GoldPanel innerClassName="text-center">
                            <Gift className="mx-auto size-7 text-gold" aria-hidden="true" />
                            <p className="text-gold-gradient mt-2 font-script text-4xl">Kirim Kado</p>
                            <p className="mt-3 text-lg font-semibold">{shippingAddress.recipient}</p>
                            <p className="mx-auto mt-1 max-w-sm text-base leading-relaxed text-muted">{shippingAddress.address}</p>
                            <button
                                type="button"
                                onClick={() =>
                                    handleCopy(
                                        "address",
                                        `${shippingAddress.recipient}, ${shippingAddress.address}`,
                                        "Alamat pengiriman disalin",
                                    )
                                }
                                className={`${copyButtonClass} mt-5`}
                            >
                                {copiedKey === "address" ? (
                                    <Check className="size-3.5" aria-hidden="true" />
                                ) : (
                                    <Copy className="size-3.5" aria-hidden="true" />
                                )}
                                {copiedKey === "address" ? "Tersalin" : "Salin Alamat"}
                            </button>
                        </GoldPanel>
                    </Reveal>
                )}
            </div>
        </section>
    );
}
