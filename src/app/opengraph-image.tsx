import { ImageResponse } from "next/og";
import { getOrderedCouple } from "@/lib/couple";
import { formatDate } from "@/lib/format";
import { weddingData } from "@/lib/weddingData";

export const alt = `Undangan pernikahan ${weddingData.site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const colors = {
    background: "#faf8f4",
    sand: "#efeae2",
    foreground: "#2f2d2a",
    muted: "#7a736a",
    ornament: "#a89c8c",
    highlight: "#8a7663",
};

export default function OpengraphImage() {
    const { couple, events, site } = weddingData;
    const [first, second] = getOrderedCouple(couple);
    const firstEvent = events[0];
    const dateLabel = firstEvent ? formatDate(firstEvent.start, site.timezoneLabel) : "";

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: colors.sand,
                    fontFamily: "serif",
                }}
            >
                <div
                    style={{
                        width: 1110,
                        height: 540,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        background: colors.background,
                        border: `2px solid ${colors.ornament}`,
                        outline: `1px solid ${colors.ornament}`,
                        outlineOffset: -14,
                        color: colors.foreground,
                    }}
                >
                    <div style={{ display: "flex", fontSize: 24, letterSpacing: 10, textTransform: "uppercase", color: colors.muted }}>
                        The Wedding of
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 28, marginTop: 28, fontSize: 104, fontStyle: "italic" }}>
                        <span>{first.nickname}</span>
                        <span style={{ color: colors.highlight }}>&amp;</span>
                        <span>{second.nickname}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 32 }}>
                        <div style={{ display: "flex", width: 90, height: 1, background: colors.ornament }} />
                        <div style={{ display: "flex", width: 10, height: 10, transform: "rotate(45deg)", background: colors.highlight }} />
                        <div style={{ display: "flex", width: 90, height: 1, background: colors.ornament }} />
                    </div>
                    <div style={{ display: "flex", marginTop: 28, fontSize: 32, letterSpacing: 4, color: colors.highlight }}>
                        {dateLabel}
                    </div>
                </div>
            </div>
        ),
        size,
    );
}
