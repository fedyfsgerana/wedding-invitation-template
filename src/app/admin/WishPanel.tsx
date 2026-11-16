"use client";

import { Trash2 } from "lucide-react";
import { useState, type Dispatch, type SetStateAction } from "react";
import { useConfirm } from "@/components/providers/ConfirmProvider";
import { useToast } from "@/components/providers/ToastProvider";
import type { Attendance, Wish } from "@/types";
import { badgeClasses, cardClass, dangerButtonClass } from "./ui";

type WishPanelProps = {
    wishes: Wish[];
    setWishes: Dispatch<SetStateAction<Wish[]>>;
};

const attendanceLabels: Record<Attendance, string> = {
    hadir: "Hadir",
    tidak_hadir: "Tidak hadir",
    ragu: "Masih ragu",
};

const attendanceBadges: Record<Attendance, string> = {
    hadir: badgeClasses.strong,
    tidak_hadir: badgeClasses.outline,
    ragu: badgeClasses.soft,
};

const timeFormatter = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" });

export function WishPanel({ wishes, setWishes }: WishPanelProps) {
    const toast = useToast();
    const confirm = useConfirm();
    const [busyId, setBusyId] = useState<string | null>(null);

    async function handleDelete(wish: Wish) {
        const confirmed = await confirm({
            title: "Hapus ucapan?",
            message: `Ucapan dan konfirmasi kehadiran dari ${wish.name} akan dihapus permanen.`,
            confirmLabel: "Hapus",
        });
        if (!confirmed) return;
        setBusyId(wish.id);
        try {
            const response = await fetch(`/api/admin/wishes/${wish.id}`, { method: "DELETE" });
            if (!response.ok) {
                toast.error("Gagal menghapus ucapan");
                return;
            }
            setWishes((current) => current.filter((item) => item.id !== wish.id));
            toast.success(`Ucapan dari ${wish.name} berhasil dihapus`);
        } catch {
            toast.error("Koneksi bermasalah. Silakan coba lagi.");
        } finally {
            setBusyId(null);
        }
    }

    return (
        <div className="space-y-4">
            <p className="text-xs text-muted">{wishes.length} ucapan masuk</p>
            <ul className="space-y-3">
                {wishes.length === 0 ? (
                    <li className={`${cardClass} text-center text-sm text-muted`}>Belum ada ucapan.</li>
                ) : (
                    wishes.map((wish) => (
                        <li key={wish.id} className={cardClass}>
                            <div className="flex gap-3">
                                <span
                                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sand font-serif text-lg font-medium text-highlight"
                                    aria-hidden="true"
                                >
                                    {wish.name.charAt(0).toUpperCase()}
                                </span>
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <p className="font-medium">{wish.name}</p>
                                        <span
                                            className={`rounded-full px-3 py-1 text-[10px] font-medium tracking-[0.08em] uppercase ${attendanceBadges[wish.attendance]}`}
                                        >
                                            {attendanceLabels[wish.attendance]}
                                        </span>
                                        {wish.attendance !== "tidak_hadir" && (
                                            <span className="text-xs text-muted">{wish.guestCount} orang</span>
                                        )}
                                    </div>
                                    <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-muted">{wish.message}</p>
                                </div>
                            </div>
                            <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/70 pt-4">
                                <p className="text-[11px] text-muted">
                                    {wish.timestamp ? timeFormatter.format(new Date(wish.timestamp)) : ""}
                                </p>
                                <button
                                    type="button"
                                    disabled={busyId === wish.id}
                                    onClick={() => handleDelete(wish)}
                                    className={dangerButtonClass}
                                >
                                    <Trash2 className="size-3.5" aria-hidden="true" />
                                    Hapus
                                </button>
                            </div>
                        </li>
                    ))
                )}
            </ul>
        </div>
    );
}
