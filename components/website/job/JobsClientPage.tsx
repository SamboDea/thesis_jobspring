"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { JOBS, CATEGORIES } from "@/lib/data";
import { Job, JobType, ExperienceLevel } from "@/lib/types";
import JobCard from "./JobCard";
import SearchBar from "../home/SearchBar";
import JobDetailsDrawer from "./JobDetailsDrawer";
import { Filter, SlidersHorizontal, X, ArrowLeft } from "lucide-react";
import Button from "@/components/ui/Button";

const JOB_TYPES: JobType[] = ["Full-time", "Part-time", "Remote", "Contract", "Internship"];
const EXPERIENCE_LEVELS: ExperienceLevel[] = ["Entry", "Mid", "Senior", "Executive"];

export default function JobsClientPage() {
    const searchParams = useSearchParams();
    const router = useRouter();

    // Search and location keyword state
    const [keyword, setKeyword] = useState("");
    const [location, setLocation] = useState("");

    // Filter states
    const [selectedTypes, setSelectedTypes] = useState<JobType[]>([]);
    const [selectedLevels, setSelectedLevels] = useState<ExperienceLevel[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string>("");

    // Details drawer state
    const [activeJobId, setActiveJobId] = useState<string | null>(null);

    // Sync state from URL parameters on load
    useEffect(() => {
        const qParam = searchParams.get("q") || "";
        const locParam = searchParams.get("loc") || "";
        const catParam = searchParams.get("category") || "";
        const idParam = searchParams.get("id") || null;

        if (qParam) setKeyword(qParam);
        if (locParam) setLocation(locParam);
        if (catParam) setSelectedCategory(catParam);
        if (idParam) setActiveJobId(idParam);
    }, [searchParams]);

    // Handle single type checklist toggle
    const toggleType = (type: JobType) => {
        setSelectedTypes(prev =>
            prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
        );
    };

    // Handle single level checklist toggle
    const toggleLevel = (level: ExperienceLevel) => {
        setSelectedLevels(prev =>
            prev.includes(level) ? prev.filter(l => l !== level) : [...prev, level]
        );
    };

    // Reset all filter selections
    const clearFilters = () => {
        setSelectedTypes([]);
        setSelectedLevels([]);
        setSelectedCategory("");
        setKeyword("");
        setLocation("");
        router.push("/jobs");
    };

    // Filter processing
    const filteredJobs = JOBS.filter((job) => {
        // Keyword filter (checks title, company, description, tags)
        if (keyword) {
            const query = keyword.toLowerCase();
            const matchesTitle = job.title.toLowerCase().includes(query);
            const matchesCompany = job.company.toLowerCase().includes(query);
            const matchesDesc = job.description.toLowerCase().includes(query);
            const matchesTags = job.tags.some(tag => tag.toLowerCase().includes(query));

            if (!matchesTitle && !matchesCompany && !matchesDesc && !matchesTags) {
                return false;
            }
        }

        // Location filter
        if (location) {
            const locQuery = location.toLowerCase();
            if (!job.location.toLowerCase().includes(locQuery)) {
                return false;
            }
        }

        // Category filter
        if (selectedCategory && job.category !== selectedCategory) {
            return false;
        }

        // Job type filter
        if (selectedTypes.length > 0 && !selectedTypes.includes(job.type)) {
            return false;
        }

        // Experience level filter
        if (selectedLevels.length > 0 && !selectedLevels.includes(job.experience)) {
            return false;
        }

        return true;
    });

    // Capture search triggers from SearchBar component
    const handleSearchBarAction = (key: string, loc: string) => {
        setKeyword(key);
        setLocation(loc);

        // Update URL state search params
        const params = new URLSearchParams();
        if (key) params.set("q", key);
        if (loc) params.set("loc", loc);
        if (selectedCategory) params.set("category", selectedCategory);
        router.push(`/jobs?${params.toString()}`);
    };

    return (
        <main className="min-h-screen bg-black text-white pt-32 pb-20">
            {/* Header banner area */}
            <div className="max-w-7xl mx-auto px-6 mb-16">
                <div className="flex items-center gap-2 mb-3 text-zinc-500 hover:text-white transition-colors cursor-pointer text-xs font-bold" onClick={() => router.push("/home")}>
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Home</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
                    Explore Opportunities
                </h1>
                <p className="text-sm text-zinc-400 max-w-xl mb-8 leading-relaxed">
                    Filter by tech stack, remote capabilities, experience levels, or categories to find roles suited to your career trajectory.
                </p>

                {/* Embedded Search Capsule */}
                <div className="max-w-3xl">
                    <SearchBar
                        defaultKeyword={keyword}
                        defaultLocation={location}
                        onSearch={handleSearchBarAction}
                    />
                </div>
            </div>

            {/* Split Grid */}
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 items-start">
                
                {/* Left Sidebar Filters (Glass card) */}
                <aside className="bg-zinc-900/30 border border-zinc-900/80 rounded-[2rem] p-6 lg:sticky lg:top-28">
                    <div className="flex items-center justify-between pb-4 border-b border-zinc-900/80 mb-6">
                        <div className="flex items-center gap-2 font-bold text-sm text-white">
                            <SlidersHorizontal className="w-4 h-4 text-[#07c4ec]" />
                            <span>Filter Results</span>
                        </div>
                        {(selectedTypes.length > 0 || selectedLevels.length > 0 || selectedCategory || keyword || location) && (
                            <button
                                onClick={clearFilters}
                                className="text-xs font-bold text-[#07c4ec] hover:text-[#07c4ec]/80 cursor-pointer"
                            >
                                Clear All
                            </button>
                        )}
                    </div>

                    {/* Category Selector */}
                    <div className="mb-6 pb-6 border-b border-zinc-900/60">
                        <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">Category</h4>
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-900 text-sm text-zinc-300 rounded-xl px-3 py-2.5 outline-none focus:border-[#07c4ec] transition-colors cursor-pointer"
                        >
                            <option value="">All Categories</option>
                            {CATEGORIES.map(cat => (
                                <option key={cat.id} value={cat.name}>{cat.name}</option>
                            ))}
                        </select>
                    </div>

                    {/* Job Types Checklist */}
                    <div className="mb-6 pb-6 border-b border-zinc-900/60">
                        <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3.5">Job Type</h4>
                        <div className="flex flex-col gap-3">
                            {JOB_TYPES.map((type) => (
                                <label key={type} className="flex items-center gap-3 text-sm text-zinc-300 cursor-pointer select-none group">
                                    <input
                                        type="checkbox"
                                        checked={selectedTypes.includes(type)}
                                        onChange={() => toggleType(type)}
                                        className="w-4.5 h-4.5 rounded bg-zinc-950 border border-zinc-800 text-[#07c4ec] focus:ring-0 cursor-pointer transition-all"
                                    />
                                    <span className="group-hover:text-white transition-colors">{type}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Experience Checklist */}
                    <div className="mb-2">
                        <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3.5">Experience Level</h4>
                        <div className="flex flex-col gap-3">
                            {EXPERIENCE_LEVELS.map((level) => (
                                <label key={level} className="flex items-center gap-3 text-sm text-zinc-300 cursor-pointer select-none group">
                                    <input
                                        type="checkbox"
                                        checked={selectedLevels.includes(level)}
                                        onChange={() => toggleLevel(level)}
                                        className="w-4.5 h-4.5 rounded bg-zinc-950 border border-zinc-800 text-[#07c4ec] focus:ring-0 cursor-pointer transition-all"
                                    />
                                    <span className="group-hover:text-white transition-colors">{level} Level</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Right Results column */}
                <section className="flex flex-col gap-6">
                    {/* Header bar */}
                    <div className="flex items-center justify-between text-sm text-zinc-400 border-b border-zinc-900/60 pb-4">
                        <span>Showing <strong className="text-white">{filteredJobs.length}</strong> active openings</span>
                    </div>

                    {/* Empty fallback state */}
                    {filteredJobs.length === 0 ? (
                        <div className="bg-zinc-900/20 border border-zinc-900/80 rounded-[2.5rem] p-12 text-center flex flex-col items-center justify-center min-h-[350px]">
                            <div className="w-14 h-14 rounded-2xl bg-zinc-950/60 border border-zinc-900 flex items-center justify-center text-xl mb-4 text-zinc-500">
                                🔍
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">No results matched your query</h3>
                            <p className="text-xs text-zinc-400 max-w-sm mb-6 leading-relaxed">
                                We couldn't find any listings matching those filter options. Try widening your keywords or clearing sidebar indicators.
                            </p>
                            <Button variant="outline" size="sm" onClick={clearFilters}>
                                Reset All Filters
                            </Button>
                        </div>
                    ) : (
                        /* Results listing */
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {filteredJobs.map((job) => (
                                <div key={job.id} onClick={() => setActiveJobId(job.id)} className="cursor-pointer">
                                    <JobCard job={job} />
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>

            {/* Application Drawer Overlay */}
            {activeJobId && (
                <JobDetailsDrawer
                    jobId={activeJobId}
                    onClose={() => {
                        setActiveJobId(null);
                        // Strip query id parameter from URL on closing
                        const params = new URLSearchParams(searchParams.toString());
                        params.delete("id");
                        router.push(`/jobs?${params.toString()}`);
                    }}
                />
            )}
        </main>
    );
}
