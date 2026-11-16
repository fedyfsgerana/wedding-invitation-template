"use client";

import { useEffect, useState } from "react";

const navItems = [
    { id: "mempelai", label: "Mempelai" },
    { id: "acara", label: "Acara" },
    { id: "galeri", label: "Galeri" },
    { id: "ucapan", label: "RSVP" },
    { id: "amplop", label: "Amplop" },
];

export function Navbar() {
    const [activeId, setActiveId] = useState("");

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.find((entry) => entry.isIntersecting);
                if (visible) setActiveId(visible.target.id);
            },
            { rootMargin: "-45% 0px -50% 0px" },
        );
        navItems.forEach(({ id }) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });
        return () => observer.disconnect();
    }, []);

    return (
        <nav
            aria-label="Navigasi undangan"
            className="fixed inset-x-0 bottom-5 z-40 mx-auto w-fit max-w-[calc(100%-2rem)] rounded-full border border-border bg-background/80 p-1 shadow-lg shadow-black/5 backdrop-blur-md"
        >
            <ul className="flex items-center">
                {navItems.map(({ id, label }) => {
                    const active = activeId === id;
                    return (
                        <li key={id}>
                            <a
                                href={`#${id}`}
                                aria-current={active ? "true" : undefined}
                                className={`block rounded-full px-3 py-2 text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors sm:px-4 ${active ? "bg-foreground text-background" : "text-muted hover:text-foreground"
                                    }`}
                            >
                                {label}
                            </a>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
