"use client";

import { motion, useReducedMotion } from "framer-motion";

const petals = Array.from({ length: 12 }, (_, index) => ({
    id: index,
    left: (index * 37) % 100,
    size: 10 + ((index * 7) % 10),
    duration: 12 + ((index * 5) % 9),
    delay: (index * 1.7) % 10,
    drift: (index % 2 === 0 ? 1 : -1) * (20 + ((index * 3) % 30)),
}));

export function FloatingPetals() {
    const reduceMotion = useReducedMotion();
    if (reduceMotion) return null;

    return (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
            {petals.map((petal) => (
                <motion.span
                    key={petal.id}
                    className="absolute -top-8 block rounded-[60%_0_60%_0] bg-accent/30"
                    style={{ left: `${petal.left}%`, width: petal.size, height: petal.size }}
                    animate={{ y: ["0vh", "110vh"], x: [0, petal.drift, 0], rotate: [0, 180, 360] }}
                    transition={{ duration: petal.duration, delay: petal.delay, repeat: Infinity, ease: "linear" }}
                />
            ))}
        </div>
    );
}
