import { ChevronDown } from "lucide-react";
import type { SelectHTMLAttributes } from "react";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
    wrapperClassName?: string;
};

export function Select({ wrapperClassName, className, children, ...props }: SelectProps) {
    return (
        <div className={`relative ${wrapperClassName ?? ""}`}>
            <select
                {...props}
                className={`w-full cursor-pointer appearance-none rounded-xl border border-border bg-background py-2.5 pr-10 pl-4 text-sm text-foreground transition focus:border-highlight focus:ring-2 focus:ring-highlight/20 focus:outline-none ${className ?? ""}`}
            >
                {children}
            </select>
            <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
            />
        </div>
    );
}
