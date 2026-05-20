import Link from "next/link";
import CategoryCard from "@/components/website/home/CategoryCard";
import { CATEGORIES } from "@/lib/data";

export default function CategoryGrid() {
    return (
        <section className="py-24 px-6 bg-black border-t border-zinc-900/60">
            <div className="max-w-7xl mx-auto">
                {/* Header elements */}
                <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-[#07c4ec] mb-2.5">Explore</p>
                        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                            Browse by Category
                        </h2>
                    </div>
                    <Link
                        href="/jobs"
                        className="text-sm font-semibold text-[#07c4ec] hover:text-[#07c4ec]/80 hover:underline transition-colors"
                    >
                        View all categories →
                    </Link>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4.5">
                    {CATEGORIES.map((cat) => (
                        <CategoryCard key={cat.id} category={cat} />
                    ))}
                </div>
            </div>
        </section>
    );
}
