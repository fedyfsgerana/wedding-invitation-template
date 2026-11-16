import { ImageResponse } from "next/og";
import { getOrderedCouple } from "@/lib/couple";
import { formatDate } from "@/lib/format";
import { weddingData } from "@/lib/weddingData";

export const alt = `Undangan pernikahan ${weddingData.site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const colors = {
    maroon: "#6e1414",
    maroonDark: "#4a0a0a",
    gold: "#d4af6a",
    goldDark: "#c9a24b",
    cream: "#fff8f0",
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
                    background: colors.maroonDark,
                }}
            >
                <div
                    style={{
                        width: 1140,
                        height: 570,
                        display: "flex",
                        padding: 10,
                        border: `4px solid ${colors.goldDark}`,
                        background: colors.maroon,
                    }}
                >
                    <div
                        style={{
                            flex: 1,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            border: `1px solid ${colors.gold}`,
                            color: colors.cream,
                            fontFamily: "serif",
                        }}
                    >
                        <div style={{ display: "flex", fontSize: 24, letterSpacing: 10, color: colors.gold }}>THE WEDDING OF</div>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 28,
                                marginTop: 20,
                                fontSize: 110,
                                fontStyle: "italic",
                                color: colors.gold,
                            }}
                        >
                            <span>{first.nickname}</span>
                            <span style={{ color: colors.cream }}>&amp;</span>
                            <span>{second.nickname}</span>
                        </div>
                        <div style={{ display: "flex", fontSize: 26, letterSpacing: 16, color: colors.cream }}>MENIKAH</div>
                        <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 28 }}>
                            <div style={{ display: "flex", width: 110, height: 2, background: colors.gold }} />
                            <div style={{ display: "flex", width: 14, height: 14, transform: "rotate(45deg)", background: colors.gold }} />
                            <div style={{ display: "flex", width: 110, height: 2, background: colors.gold }} />
                        </div>
                        <div style={{ display: "flex", marginTop: 26, fontSize: 34, color: colors.cream }}>{dateLabel}</div>
                    </div>
                </div>
            </div>
        ),
        size,
    );
}
