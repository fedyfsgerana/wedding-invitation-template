"use client";

import { CalendarDays, Gift, Heart, Images, MessageCircleHeart } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
    { id: "mempelai", label: "Mempelai", icon: Heart },
    { id: "acara", label: "Acara", icon: CalendarDays },
    { id: "galeri", label: "Galeri", icon: Images },
    { id: "ucapan", label: "RSVP", icon: MessageCircleHeart },
    { id: "amplop", label: "Gift", icon: Gift },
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
            className="fixed inset-x-0 bottom-4 z-40 mx-auto w-fit rounded-full border border-gold/60 bg-maroon-dark/90 p-1.5 shadow-lg shadow-black/40 backdrop-blur-md"
        >
            <ul className="flex items-center gap-0.5">
                {navItems.map(({ id, label, icon: Icon }) => {
                    const active = activeId === id;
                    return (
                        <li key={id}>
                            <a
                                href={`#${id}`}
                                aria-current={active ? "true" : undefined}
                                className={`flex flex-col items-center gap-0.5 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors ${active ? "bg-gold-gradient text-maroon-dark" : "text-gold/80 hover:text-gold"
                                    }`}
                            >
                                <Icon className="size-4" aria-hidden="true" />
                                <span>{label}</span>
                            </a>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
