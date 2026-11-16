import type { Couple } from "@/types";

export function getOrderedCouple(couple: Couple) {
    return couple.order === "bride-first"
        ? ([couple.bride, couple.groom] as const)
        : ([couple.groom, couple.bride] as const);
}

export function getCoupleTitle(couple: Couple) {
    const [first, second] = getOrderedCouple(couple);
    return `${first.nickname} & ${second.nickname}`;
}
