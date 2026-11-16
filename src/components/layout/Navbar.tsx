"use client";

import { CalendarDays, Gift, Heart, Images, MessageCircleHeart } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
    { id: "mempelai", label: "Mempelai", icon: Heart },
    { id: "acara", label: "Acara", icon: CalendarDays },
    { id: "galeri", label: "Galeri", icon: Images },
    { id: "ucapan", label: "Ucapan", icon: MessageCircleHeart },
    { id: "amplop", label: "Amplop", icon: Gift },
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
            className="fixed inset-x-0 bottom-4 z-40 mx-auto w-fit rounded-full border border-border bg-surface/90 px-1.5 py-1.5 shadow-lg shadow-black/5 backdrop-blur-md"
        >
            <ul className="flex items-center gap-0.5">
                {navItems.map(({ id, label, icon: Icon }) => {
                    const active = activeId === id;
                    return (
                        <li key={id}>
                            <a
                                href={`#${id}`}
                                aria-current={active ? "true" : undefined}
                                className={`flex flex-col items-center gap-0.5 rounded-full px-3 py-1.5 text-[10px] font-medium transition-colors ${active ? "bg-sand text-accent" : "text-muted hover:text-accent"
                                    }`}
                            >
                                <Icon className={`size-4 ${active ? "text-highlight" : ""}`} aria-hidden="true" />
                                <span>{label}</span>
                            </a>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
