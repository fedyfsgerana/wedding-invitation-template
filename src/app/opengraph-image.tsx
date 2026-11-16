import { ImageResponse } from "next/og";
import { getCoupleTitle } from "@/lib/couple";
import { formatDate } from "@/lib/format";
import { weddingData } from "@/lib/weddingData";

export const alt = `Undangan pernikahan ${getCoupleTitle(weddingData.couple)}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const colors = {
    background: "#faf6f0",
    backgroundSoft: "#f1e6d4",
    foreground: "#3d3a35",
    muted: "#8a8278",
    accent: "#b08d57",
};

export default function OpengraphImage() {
    const { couple, events, site } = weddingData;
    const firstEvent = events[0];
    const dateLabel = firstEvent ? formatDate(firstEvent.start, site.timezoneLabel) : "";

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    background: `linear-gradient(135deg, ${colors.background} 0%, ${colors.backgroundSoft} 100%)`,
                    color: colors.foreground,
                    fontFamily: "serif",
                    position: "relative",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        position: "absolute",
                        top: 40,
                        left: 40,
                        right: 40,
                        bottom: 40,
                        border: `2px solid ${colors.accent}`,
                        borderRadius: 32,
                    }}
                />
                <div
                    style={{
                        display: "flex",
                        fontSize: 28,
                        letterSpacing: 12,
                        textTransform: "uppercase",
                        color: colors.muted,
                    }}
                >
                    The Wedding of
                </div>
                <div
                    style={{
                        display: "flex",
                        marginTop: 24,
                        fontSize: 112,
                        fontStyle: "italic",
                        color: colors.accent,
                    }}
                >
                    {getCoupleTitle(couple)}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 32 }}>
                    <div style={{ display: "flex", width: 80, height: 2, background: colors.accent }} />
                    <div style={{ display: "flex", fontSize: 36 }}>{dateLabel}</div>
                    <div style={{ display: "flex", width: 80, height: 2, background: colors.accent }} />
                </div>
            </div>
        ),
        size,
    );
}
