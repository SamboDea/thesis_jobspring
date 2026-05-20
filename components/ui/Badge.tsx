import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: "primary" | "secondary" | "success" | "warning" | "info";
    size?: "sm" | "md";
}

export default function Badge({
    className,
    variant = "primary",
    size = "sm",
    children,
    ...props
}: BadgeProps) {
    const baseStyles = "inline-flex items-center font-semibold rounded-full border tracking-wide select-none";

    const variants = {
        primary: "bg-[#07c4ec10] border-[#07c4ec26] text-[#07c4ec]",
        secondary: "bg-zinc-100 border-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300",
        success: "bg-[#71dd3710] border-[#71dd3726] text-[#64b513]",
        warning: "bg-amber-50 border-amber-200 text-amber-600 dark:bg-amber-500/10 dark:border-amber-500/20 dark:text-amber-400",
        info: "bg-blue-50 border-blue-200 text-blue-600 dark:bg-blue-500/10 dark:border-blue-500/20 dark:text-blue-400",
    };

    const sizes = {
        sm: "px-2.5 py-0.5 text-[10px]",
        md: "px-3 py-1 text-xs",
    };

    return (
        <span
            className={cn(baseStyles, variants[variant], sizes[size], className)}
            {...props}
        >
            {children}
        </span>
    );
}
