import Link from "next/link";
import { Category } from "@/lib/types";

interface CategoryCardProps {
    category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
    return (
        <Link
            href={`/jobs?category=${category.name}`}
            className="group bg-zinc-900/30 hover:bg-zinc-900/60 border border-zinc-900/80 hover:border-[#07c4ec]/40 rounded-3xl p-6 text-center cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-[#07c4ec06] hover:-translate-y-1"
        >
            {/* Category Icon */}
            <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 transition-transform duration-300 group-hover:scale-105"
                style={{ background: category.color }}
            >
                {category.icon}
            </div>

            {/* Title */}
            <div className="font-bold text-sm text-white mb-1.5 group-hover:text-[#07c4ec] transition-colors duration-200">
                {category.name}
            </div>

            {/* Sub-label count */}
            <div className="text-xs text-zinc-500">
                {category.count.toLocaleString()} jobs
            </div>
        </Link>
    );
}
