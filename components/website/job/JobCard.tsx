"use client";

import Link from "next/link";
import { Job } from "@/lib/types";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { MapPin, CircleDollarSign } from "lucide-react";

interface JobCardProps {
    job: Job;
}

export default function JobCard({ job }: JobCardProps) {
    // Format salary (e.g., 140000 -> 140k)
    const formatSalary = (val: number) => {
        return `$${(val / 1000).toFixed(0)}k`;
    };

    // Color mapper for company logos to give unique visual accents
    const getLogoAccent = (company: string) => {
        switch (company.toLowerCase()) {
            case "vercel": return "bg-white text-black";
            case "figma": return "bg-red-500/10 text-red-400 border-red-500/20";
            case "notion": return "bg-zinc-800 text-zinc-100 border-zinc-700/50";
            case "spotify": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
            case "stripe": return "bg-indigo-500/10 text-indigo-400 border-indigo-500/20";
            case "linear": return "bg-purple-500/10 text-purple-400 border-purple-500/20";
            default: return "bg-zinc-800 text-zinc-300";
        }
    };

    return (
        <div className="group relative bg-zinc-900/30 hover:bg-zinc-900/60 border border-zinc-900/80 rounded-[2rem] p-6 shadow-lg shadow-black/5 hover:shadow-2xl hover:shadow-[#07c4ec06] hover:border-[#07c4ec]/30 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between h-full">
            {/* Top gradient highlight (glows on card hover) */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#07c4ec] to-[#71dd37] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div>
                {/* Header (Company Logo, Badge, Name) */}
                <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold border border-zinc-800/60 ${getLogoAccent(job.company)} transition-transform duration-300 group-hover:scale-105`}>
                            {job.logo}
                        </div>
                        <div>
                            <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">{job.company}</h4>
                            <div className="flex items-center gap-1.5 text-xs text-zinc-400 mt-0.5">
                                <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                                <span>{job.location}</span>
                            </div>
                        </div>
                    </div>

                    <Badge variant={job.type === "Remote" ? "primary" : "secondary"}>
                        {job.type}
                    </Badge>
                </div>

                {/* Job Title */}
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#07c4ec] transition-colors duration-200">
                    {job.title}
                </h3>

                {/* Description Snippet */}
                <p className="text-xs text-zinc-400 line-clamp-2 mb-4 leading-relaxed">
                    {job.description}
                </p>

                {/* Info Pills (Salary) */}
                <div className="flex flex-wrap gap-3.5 mb-5 text-xs">
                    <div className="flex items-center gap-1.5 text-zinc-300 font-medium">
                        <CircleDollarSign className="w-4 h-4 text-[#71dd37]" />
                        <span>{formatSalary(job.salary.min)} – {formatSalary(job.salary.max)} / yr</span>
                    </div>
                </div>
            </div>

            <div>
                {/* Horizontal line divider */}
                <div className="h-px bg-zinc-900/80 my-4" />

                {/* Footer (Tags & Action) */}
                <div className="flex items-center justify-between gap-4">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 max-w-[65%]">
                        {job.tags.slice(0, 2).map((tag) => (
                            <span
                                key={tag}
                                className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-zinc-900/50 text-zinc-400 border border-zinc-900/80"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    {/* View Details / Apply Action */}
                    <Link href={`/jobs?id=${job.id}`}>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="text-[#07c4ec] hover:text-white hover:bg-[#07c4ec] font-bold rounded-xl"
                        >
                            Apply →
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
