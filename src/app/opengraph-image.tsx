import { ImageResponse } from "next/og";
import { getOrderedCouple } from "@/lib/couple";
import { formatShortDate } from "@/lib/format";
import { weddingData } from "@/lib/weddingData";

export const alt = `Undangan pernikahan ${weddingData.site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const colors = {
    background: "#111111",
    foreground: "#f7f7f5",
    muted: "#9a9a9a",
    line: "#3a3a3a",
};

export default function OpengraphImage() {
    const { couple, events, site } = weddingData;
    const [first, second] = getOrderedCouple(couple);
    const firstEvent = events[0];
    const dateLabel = firstEvent ? formatShortDate(firstEvent.start, site.timezoneLabel) : "";

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: 72,
                    background: colors.background,
                    color: colors.foreground,
                    fontFamily: "serif",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontFamily: "sans-serif",
                        fontSize: 22,
                        letterSpacing: 8,
                        textTransform: "uppercase",
                        color: colors.muted,
                    }}
                >
                    <span>The Wedding of</span>
                    <span>{dateLabel}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", fontSize: 140, lineHeight: 1 }}>
                    <span>{first.nickname}</span>
                    <span style={{ display: "flex", alignItems: "center", gap: 32 }}>
                        <span style={{ fontStyle: "italic", color: colors.muted }}>&amp;</span>
                        <span>{second.nickname}</span>
                    </span>
                </div>
                <div style={{ display: "flex", height: 1, background: colors.line }} />
            </div>
        ),
        size,
    );
}
