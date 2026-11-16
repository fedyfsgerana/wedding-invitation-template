"use client";

import { Trash2 } from "lucide-react";
import { useState, type Dispatch, type SetStateAction } from "react";
import type { Attendance, Wish } from "@/types";
import { badgeClasses, cardClass, ghostButtonClass } from "./ui";

type WishPanelProps = {
    wishes: Wish[];
    setWishes: Dispatch<SetStateAction<Wish[]>>;
};

const attendanceLabels: Record<Attendance, string> = {
    hadir: "Hadir",
    tidak_hadir: "Tidak Hadir",
    ragu: "Masih Ragu",
};

const attendanceBadges: Record<Attendance, string> = {
    hadir: badgeClasses.success,
    tidak_hadir: badgeClasses.danger,
    ragu: badgeClasses.warning,
};

const timeFormatter = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" });

export function WishPanel({ wishes, setWishes }: WishPanelProps) {
    const [busyId, setBusyId] = useState<string | null>(null);
    const [feedback, setFeedback] = useState("");

    async function handleDelete(wish: Wish) {
        if (!window.confirm(`Hapus ucapan dari ${wish.name}?`)) return;
        setBusyId(wish.id);
        try {
            const response = await fetch(`/api/admin/wishes/${wish.id}`, { method: "DELETE" });
            if (!response.ok) {
                setFeedback("Gagal menghapus ucapan");
                return;
            }
            setWishes((current) => current.filter((item) => item.id !== wish.id));
            setFeedback(`Ucapan dari ${wish.name} dihapus`);
        } catch {
            setFeedback("Koneksi bermasalah. Silakan coba lagi.");
        } finally {
            setBusyId(null);
        }
    }

    return (
        <div className="space-y-3">
            {feedback && (
                <p className="text-sm text-muted" role="status">
                    {feedback}
                </p>
            )}
            <p className="text-xs text-muted">{wishes.length} ucapan</p>
            <ul className="space-y-3">
                {wishes.length === 0 ? (
                    <li className={`${cardClass} text-center text-sm text-muted`}>Belum ada ucapan.</li>
                ) : (
                    wishes.map((wish) => (
                        <li key={wish.id} className={cardClass}>
                            <div className="flex flex-wrap items-center gap-2">
                                <p className="font-semibold">{wish.name}</p>
                                <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${attendanceBadges[wish.attendance]}`}>
                                    {attendanceLabels[wish.attendance]}
                                </span>
                                {wish.attendance !== "tidak_hadir" && (
                                    <span className="text-xs text-muted">{wish.guestCount} orang</span>
                                )}
                            </div>
                            <p className="mt-2 text-sm leading-relaxed whitespace-pre-line">{wish.message}</p>
                            <div className="mt-3 flex items-center justify-between gap-2">
                                <p className="text-[11px] text-muted">
                                    {wish.timestamp ? timeFormatter.format(new Date(wish.timestamp)) : ""}
                                </p>
                                <button
                                    type="button"
                                    disabled={busyId === wish.id}
                                    onClick={() => handleDelete(wish)}
                                    className={`${ghostButtonClass} hover:border-rose-500 hover:text-rose-600`}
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
