"use client";

import { Sparkles, MessageSquare, ShieldCheck, Compass } from "lucide-react";

const FEATURES = [
    {
        icon: <Sparkles className="w-6 h-6 text-[#07c4ec]" />,
        title: "AI-Powered Matching",
        desc: "Advanced neural recommendation engines analyze your unique skill profile to surface highly compatible roles instantly.",
        color: "from-[#07c4ec1a] to-[#07c4ec05]"
    },
    {
        icon: <MessageSquare className="w-6 h-6 text-[#71dd37]" />,
        title: "Direct Recruiter Chat",
        desc: "Skip the application black hole. Communicate with hiring managers directly inside our interactive candidate channel.",
        color: "from-[#71dd371a] to-[#71dd3705]"
    },
    {
        icon: <ShieldCheck className="w-6 h-6 text-[#3cd97e]" />,
        title: "Salary Transparency",
        desc: "We verify and present verified salary ranges upfront for every single role, ensuring total equity and compensation clarity.",
        color: "from-[#3cd97e1a] to-[#3cd97e05]"
    },
    {
        icon: <Compass className="w-6 h-6 text-[#07c4ec]" />,
        title: "Career Roadmaps",
        desc: "Identify key developmental gaps and acquire tailored credentials utilizing built-in developer career pathways.",
        color: "from-[#07c4ec1a] to-[#71dd3705]"
    }
];

export default function FeaturesSection() {
    return (
        <section className="py-24 px-6 bg-zinc-50/50 dark:bg-zinc-950/40 border-t border-b border-zinc-100 dark:border-zinc-900/50">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#07c4ec] mb-3">Our Edge</p>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-4">
                        Why Top Talents Choose JobSpring
                    </h2>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        We build highly optimized job search platforms that streamline communication, secure transparent pay, and map long-term developer career steps.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {FEATURES.map((feat, i) => (
                        <div
                            key={i}
                            className="group relative bg-white dark:bg-zinc-900/80 border border-zinc-100 dark:border-zinc-800 rounded-3xl p-7 shadow-sm hover:shadow-xl hover:shadow-[#07c4ec08] hover:border-[#07c4ec3b] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
                        >
                            {/* Ambient background glow gradient */}
                            <div className={`absolute -right-16 -top-16 w-32 h-32 rounded-full bg-gradient-to-br ${feat.color} blur-2xl group-hover:scale-150 transition-transform duration-500`} />

                            {/* Icon container */}
                            <div className="w-12 h-12 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 flex items-center justify-center mb-6 border border-zinc-100 dark:border-zinc-750 transition-transform duration-300 group-hover:scale-105">
                                {feat.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-base font-bold text-zinc-900 dark:text-white mb-2.5">
                                {feat.title}
                            </h3>

                            {/* Description */}
                            <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                                {feat.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
