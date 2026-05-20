"use client";

import Button from "@/components/ui/Button";
import Link from "next/link";
import { UploadCloud, PlusCircle } from "lucide-react";

export default function CtaBanner() {
    return (
        <section className="py-20 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="relative bg-zinc-950/40 border border-zinc-900/80 text-white rounded-[2.5rem] p-8 md:p-14 lg:p-16 overflow-hidden shadow-2xl shadow-black/10">
                    {/* Glowing background shapes */}
                    <div className="absolute top-[-30%] right-[-10%] w-[350px] h-[350px] rounded-full bg-[#07c4ec] opacity-[0.12] filter blur-[80px] pointer-events-none" />
                    <div className="absolute bottom-[-30%] left-[-10%] w-[350px] h-[350px] rounded-full bg-[#71dd37] opacity-[0.08] filter blur-[80px] pointer-events-none" />

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        {/* Candidate Column */}
                        <div className="flex flex-col items-start gap-5 lg:border-r lg:border-zinc-800/80 lg:pr-16">
                            <div className="w-10 h-10 rounded-xl bg-[#07c4ec]/10 flex items-center justify-center border border-[#07c4ec]/25">
                                <UploadCloud className="w-5 h-5 text-[#07c4ec]" />
                            </div>
                            <div>
                                <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2.5">
                                    Looking for your next challenge?
                                </h3>
                                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-md">
                                    Upload your technical resume and let top companies seek you out directly. Set up your preferences, match with verified recruiters, and get hired.
                                </p>
                            </div>
                            <Link href="/register">
                                <Button variant="gradient" size="lg" className="shadow-[#07c4ec1a]">
                                    Upload Resume
                                </Button>
                            </Link>
                        </div>

                        {/* Recruiter Column */}
                        <div className="flex flex-col items-start gap-5 lg:pl-4">
                            <div className="w-10 h-10 rounded-xl bg-[#71dd37]/10 flex items-center justify-center border border-[#71dd37]/25">
                                <PlusCircle className="w-5 h-5 text-[#71dd37]" />
                            </div>
                            <div>
                                <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2.5">
                                    Are you hiring top talent?
                                </h3>
                                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-md">
                                    List your roles on JobSpring to get matched with high-performance engineers. Manage your hiring pipelines, screen resumes, and build stellar tech teams.
                                </p>
                            </div>
                            <Link href="/register?role=employer">
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="border-zinc-700 hover:bg-zinc-800 text-white dark:hover:bg-zinc-800 rounded-2xl"
                                >
                                    Post a Job
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
