"use client";

import HeroRight from "./HeroRight";
import SearchBar from "./SearchBar";

export default function HeroSection() {
    return (
        <section className="relative w-full min-h-[calc(100vh-80px)] pt-32 pb-16 flex items-center overflow-hidden bg-black text-white bg-[radial-gradient(ellipse_at_80%_10%,rgba(7,196,236,0.06),transparent_60%)]">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center w-full">
                {/* Left content */}
                <div className="flex flex-col pr-0 lg:pr-8">
                    {/* Glowing status badge */}
                    <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#07c4ec]/5 border border-[#07c4ec]/15 text-xs font-bold text-[#07c4ec] mb-6 self-start shadow-sm">
                        <span className="w-2 h-2 rounded-full bg-[#3cd97e] shadow-[0_0_8px_#3cd97e] animate-pulse" />
                        <span>50,000+ jobs available now</span>
                    </div>

                    {/* Headline */}
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.15]">
                        Find Your
                        <br />
                        <span className="bg-gradient-to-r from-[#07c4ec] via-[#3cd97e] to-[#71dd37] bg-clip-text text-transparent font-extrabold">Dream Job</span>
                        <br />
                        Today
                    </h1>

                    {/* Description */}
                    <p className="text-sm sm:text-base leading-relaxed text-zinc-400 mb-8 max-w-lg">
                        Connect with top companies and opportunities that match your skills, passion, and
                        lifestyle — all in one place.
                    </p>

                    {/* Integrated Search Bar capsule */}
                    <div className="max-w-xl w-full mb-6 z-10">
                        <SearchBar />
                    </div>

                    {/* Stats details */}
                    <div className="flex flex-wrap gap-10 mt-8 pt-8 border-t border-zinc-900/60">
                        <div className="flex flex-col gap-1">
                            <span className="text-3xl font-extrabold text-white bg-gradient-to-r from-[#07c4ec] to-[#71dd37] bg-clip-text text-transparent">50K+</span>
                            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Active Jobs</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-3xl font-extrabold text-white bg-gradient-to-r from-[#07c4ec] to-[#71dd37] bg-clip-text text-transparent">12K+</span>
                            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Companies</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-3xl font-extrabold text-white bg-gradient-to-r from-[#07c4ec] to-[#71dd37] bg-clip-text text-transparent">2M+</span>
                            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Job Seekers</span>
                        </div>
                    </div>
                </div>

                {/* Right visual */}
                <div className="w-full h-full relative">
                    <HeroRight />
                </div>
            </div>
        </section>
    );
}