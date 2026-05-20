import Link from "next/link";
import JobCard from "@/components/website/job/JobCard";
import { JOBS } from "@/lib/data";

export default function FeaturedJobs() {
    const featured = JOBS.slice(0, 3);

    return (
        <section className="py-24 px-6 bg-black border-t border-zinc-900/60">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-[#07c4ec] mb-2.5">Hot Picks</p>
                        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                            Featured Jobs
                        </h2>
                    </div>
                    <Link
                        href="/jobs"
                        className="text-sm font-semibold text-[#07c4ec] hover:text-[#07c4ec]/80 hover:underline transition-colors"
                    >
                        Browse all 50k+ jobs →
                    </Link>
                </div>

                {/* Job Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {featured.map((job) => (
                        <JobCard key={job.id} job={job} />
                    ))}
                </div>
            </div>
        </section>
    );
}
