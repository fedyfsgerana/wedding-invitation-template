"use client";

import { Loader2, Trash2 } from "lucide-react";
import { useState, type Dispatch, type SetStateAction } from "react";
import { useConfirm } from "@/components/providers/ConfirmProvider";
import { useToast } from "@/components/providers/ToastProvider";
import type { Attendance, Wish } from "@/types";
import { useAdminApi } from "./adminApi";
import { avatarClass, badgeBaseClass, badgeClasses, dangerButtonClass, inkClass, mutedClass } from "./ui";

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
    hadir: badgeClasses.hadir,
    tidak_hadir: badgeClasses.tidakHadir,
    ragu: badgeClasses.ragu,
};

const timeFormatter = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" });

export function WishPanel({ wishes, setWishes }: WishPanelProps) {
    const toast = useToast();
    const confirm = useConfirm();
    const api = useAdminApi();
    const [busyId, setBusyId] = useState<string | null>(null);

    async function handleDelete(wish: Wish) {
        if (busyId) return;
        const confirmed = await confirm({
            title: "Hapus ucapan?",
            message: `Ucapan dan konfirmasi kehadiran dari ${wish.name} akan dihapus permanen.`,
            confirmLabel: "Hapus",
        });
        if (!confirmed) return;
        setBusyId(wish.id);
        const result = await api.deleteWish(wish.id);
        setBusyId(null);
        if (!result.ok) {
            toast.error(result.error);
            return;
        }
        setWishes((current) => current.filter((item) => item.id !== wish.id));
        toast.success(`Ucapan dari ${wish.name} berhasil dihapus`);
    }

    if (wishes.length === 0) {
        return (
            <p className={`rounded-xl border border-dashed border-[#d9cbbb] py-10 text-center text-sm ${mutedClass}`}>
                Belum ada ucapan.
            </p>
        );
    }

    return (
        <ul className="divide-y divide-[#e7dccf]">
            {wishes.map((wish) => {
                const deleting = busyId === wish.id;
                return (
                    <li key={wish.id} aria-busy={deleting} className={`flex gap-3 py-4 first:pt-1 ${deleting ? "opacity-70" : ""}`}>
                        <span className={avatarClass} aria-hidden="true">
                            {wish.name.charAt(0).toUpperCase()}
                        </span>
                        <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                                <p className={`text-[15px] font-semibold ${inkClass}`}>{wish.name}</p>
                                <span className={`${badgeBaseClass} ${attendanceBadges[wish.attendance]}`}>
                                    {attendanceLabels[wish.attendance]}
                                </span>
                                {wish.attendance !== "tidak_hadir" && (
                                    <span className={`text-[13px] ${mutedClass}`}>{wish.guestCount} orang</span>
                                )}
                            </div>
                            <p className="mt-1 text-[15px] leading-relaxed whitespace-pre-line text-[#3d2a26]">{wish.message}</p>
                            <p className={`mt-1 text-xs ${mutedClass}`}>
                                {wish.timestamp ? timeFormatter.format(new Date(wish.timestamp)) : ""}
                            </p>
                        </div>
                        <button
                            type="button"
                            disabled={busyId !== null}
                            aria-busy={deleting}
                            onClick={() => handleDelete(wish)}
                            aria-label={`Hapus ucapan dari ${wish.name}`}
                            className={`${dangerButtonClass} self-start`}
                        >
                            {deleting ? (
                                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                            ) : (
                                <Trash2 className="size-4" aria-hidden="true" />
                            )}
                            <span className="hidden sm:inline">{deleting ? "Menghapus..." : "Hapus"}</span>
                        </button>
                    </li>
                );
            })}
        </ul>
    );
}
