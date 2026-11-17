export const adminFontStyle = {
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
} as const;

export const inkClass = "text-[#2b1a17]";

export const mutedClass = "text-[#6b5a55]";

export const labelClass = "text-xs font-medium text-[#6b5a55]";

export const fieldClass =
    "w-full rounded-lg border border-[#d9cbbb] bg-white px-3.5 py-2.5 text-[15px] text-[#2b1a17] transition placeholder:text-[#9c8b85] focus:border-[#7a1a1a] focus:ring-2 focus:ring-[#7a1a1a]/15 focus:outline-none";

export const nativeSelectClass = `${fieldClass} cursor-pointer appearance-none pr-10`;

const pressClass = "transition active:scale-[0.97] disabled:cursor-not-allowed";

export const primaryButtonClass = `inline-flex items-center justify-center gap-2 rounded-lg bg-[#7a1a1a] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#5c1212] disabled:opacity-60 ${pressClass}`;

export const whatsappButtonClass = `inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1f7a43] px-3 py-2 text-[13px] font-semibold text-white shadow-sm hover:bg-[#17633a] disabled:opacity-60 ${pressClass}`;

export const ghostButtonClass = `inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#d9cbbb] bg-white px-3 py-2 text-[13px] font-medium text-[#2b1a17] hover:bg-[#f5efe8] disabled:opacity-50 ${pressClass}`;

export const dangerButtonClass = `inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#f0c4c4] bg-white px-3 py-2 text-[13px] font-medium text-[#b42318] hover:bg-[#fdecec] disabled:opacity-50 ${pressClass}`;

export const panelClass = "rounded-2xl border border-[#e7dccf] bg-white text-[#2b1a17] shadow-sm";

export const avatarClass =
    "flex size-10 shrink-0 items-center justify-center rounded-full bg-[#f3e6dc] text-base font-semibold text-[#7a1a1a]";

export const badgeBaseClass = "rounded-full px-2.5 py-0.5 text-xs font-medium";

export const badgeClasses = {
    sent: "bg-[#e3f1e4] text-[#1f6b35]",
    pending: "bg-[#efe7dd] text-[#6b5a50]",
    hadir: "bg-[#e3f1e4] text-[#1f6b35]",
    tidakHadir: "bg-[#fbe4e4] text-[#a12a2a]",
    ragu: "bg-[#fbf0d4] text-[#8a6410]",
};
