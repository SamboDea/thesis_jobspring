"use client";

import React, { useState, useEffect } from "react";
import { X, MapPin, CircleDollarSign, CheckCircle2, ArrowLeft, Send, Sparkles, Gift, GraduationCap, Briefcase } from "lucide-react";
import { JOBS } from "@/lib/data";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

interface JobDetailsDrawerProps {
    jobId: string;
    onClose: () => void;
}

type DrawerView = "details" | "apply" | "success";

export default function JobDetailsDrawer({ jobId, onClose }: JobDetailsDrawerProps) {
    const [view, setView] = useState<DrawerView>("details");
    const [isMounted, setIsMounted] = useState(false);
    
    // Form states
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [resume, setResume] = useState("");
    const [coverLetter, setCoverLetter] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    // Find the current job record
    const job = JOBS.find(j => j.id === jobId);

    // Dynamic mount for sliding animation
    useEffect(() => {
        // Trigger render transition
        const timeout = setTimeout(() => setIsMounted(true), 50);
        
        // Lock body scroll when drawer is open
        document.body.style.overflow = "hidden";
        
        return () => {
            clearTimeout(timeout);
            document.body.style.overflow = "unset";
        };
    }, []);

    if (!job) return null;

    const formatSalary = (val: number) => {
        return `$${(val / 1000).toFixed(0)}k`;
    };

    // Brand color accents for logos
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

    const validateForm = () => {
        const newErrors: { [key: string]: string } = {};
        if (!name.trim()) newErrors.name = "Full name is required";
        if (!email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = "Please enter a valid email address";
        }
        if (!resume.trim()) newErrors.resume = "Resume link or portfolio URL is required";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsSubmitting(true);
        // Simulate network delay for application submission
        setTimeout(() => {
            setIsSubmitting(false);
            setView("success");
        }, 1500);
    };

    const handleClose = () => {
        setIsMounted(false);
        // Delay callback to allow closing transition to finish
        setTimeout(() => {
            onClose();
        }, 300);
    };

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            handleClose();
        }
    };

    return (
        <div 
            className={`fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex justify-end transition-opacity duration-300 ease-in-out ${
                isMounted ? "opacity-100" : "opacity-0"
            }`}
            onClick={handleBackdropClick}
        >
            {/* Slide-out Drawer Panel */}
            <div 
                className={`w-full max-w-2xl bg-zinc-950 border-l border-zinc-900 h-full flex flex-col justify-between shadow-2xl relative transition-transform duration-300 ease-in-out transform ${
                    isMounted ? "translate-x-0" : "translate-x-full"
                }`}
            >
                {/* Fixed Header */}
                <div className="p-6 sm:p-8 border-b border-zinc-900 flex items-center justify-between bg-zinc-950/80 backdrop-blur-md sticky top-0 z-10">
                    <div className="flex items-center gap-3">
                        {view !== "details" && (
                            <button 
                                onClick={() => setView("details")}
                                className="p-2 -ml-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
                                aria-label="Go back to details"
                            >
                                <ArrowLeft className="w-5 h-5" />
                            </button>
                        )}
                        <div>
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">
                                {view === "details" ? "Job Specification" : view === "apply" ? "Apply for Role" : "Application Received"}
                            </span>
                            <h2 className="text-lg font-bold text-white leading-tight mt-0.5">
                                {job.title}
                            </h2>
                        </div>
                    </div>
                    
                    <button 
                        onClick={handleClose}
                        className="w-10 h-10 rounded-xl bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                        aria-label="Close drawer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Main Scrollable Body */}
                <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8 custom-scrollbar">
                    {view === "details" && (
                        <>
                            {/* Summary Card (Company Info & Basic Tags) */}
                            <div className="bg-zinc-900/20 border border-zinc-900 rounded-[2rem] p-6 relative overflow-hidden">
                                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#07c4ec] to-[#71dd37]" />
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-bold border border-zinc-800/60 ${getLogoAccent(job.company)}`}>
                                            {job.logo}
                                        </div>
                                        <div>
                                            <h3 className="font-extrabold text-white text-lg">{job.company}</h3>
                                            <div className="flex items-center gap-1.5 text-xs text-zinc-400 mt-1">
                                                <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                                                <span>{job.location}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap gap-2.5">
                                        <Badge variant="primary" size="md">{job.type}</Badge>
                                        <Badge variant="secondary" size="md">{job.experience} Level</Badge>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-zinc-900/80 text-xs">
                                    <div>
                                        <span className="text-zinc-500 block mb-1">Salary Range</span>
                                        <span className="font-bold text-white flex items-center gap-1.5 text-sm">
                                            <CircleDollarSign className="w-4 h-4 text-[#71dd37]" />
                                            {formatSalary(job.salary.min)} – {formatSalary(job.salary.max)} / yr
                                        </span>
                                    </div>
                                    <div>
                                        <span className="text-zinc-500 block mb-1">Date Posted</span>
                                        <span className="font-medium text-zinc-300 block mt-1">{job.postedAt}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Job Description */}
                            <div className="space-y-3">
                                <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                                    <Briefcase className="w-4 h-4 text-[#07c4ec]" />
                                    <span>About the Role</span>
                                </h3>
                                <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                                    {job.description}
                                </p>
                            </div>

                            {/* Requirements Checklist */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                                    <GraduationCap className="w-4 h-4 text-[#07c4ec]" />
                                    <span>Requirements & Background</span>
                                </h3>
                                <ul className="flex flex-col gap-3">
                                    {job.requirements.map((req, index) => (
                                        <li key={index} className="flex items-start gap-3.5 text-sm text-zinc-300 leading-relaxed">
                                            <div className="w-5 h-5 rounded-md bg-[#07c4ec10] border border-[#07c4ec20] flex items-center justify-center mt-0.5 shrink-0">
                                                <span className="text-[10px] text-[#07c4ec] font-bold">✓</span>
                                            </div>
                                            <span>{req}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Responsibilities list */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                                    <Sparkles className="w-4 h-4 text-[#07c4ec]" />
                                    <span>Core Responsibilities</span>
                                </h3>
                                <ul className="flex flex-col gap-3">
                                    {job.responsibilities.map((resp, index) => (
                                        <li key={index} className="flex items-start gap-3.5 text-sm text-zinc-300 leading-relaxed">
                                            <div className="w-1.5 h-1.5 rounded-full bg-[#71dd37] mt-2 shrink-0" />
                                            <span>{resp}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Benefits and Perks */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                                    <Gift className="w-4 h-4 text-[#07c4ec]" />
                                    <span>Benefits & Perks</span>
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                    {job.benefits.map((benefit, index) => (
                                        <div key={index} className="p-4 rounded-2xl bg-zinc-900/10 border border-zinc-900/60 hover:border-zinc-900 transition-colors flex gap-3 items-start">
                                            <div className="w-8 h-8 rounded-lg bg-[#71dd3710] border border-[#71dd3720] flex items-center justify-center shrink-0">
                                                <Gift className="w-4 h-4 text-[#71dd37]" />
                                            </div>
                                            <span className="text-xs text-zinc-300 leading-relaxed font-medium">{benefit}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}

                    {view === "apply" && (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="bg-zinc-900/20 border border-zinc-900 rounded-[2rem] p-6 mb-2">
                                <h3 className="text-sm font-extrabold text-white mb-1.5">Submit Application</h3>
                                <p className="text-xs text-zinc-400 leading-relaxed">
                                    You are applying for the <strong className="text-white">{job.title}</strong> role at <strong className="text-white">{job.company}</strong>. Please provide your contact details and active links to your resume.
                                </p>
                            </div>

                            {/* Full Name input */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Full Name</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Jane Doe"
                                    className={`w-full bg-zinc-950 border text-sm text-white rounded-xl px-4 py-3 outline-none focus:border-[#07c4ec] focus:ring-1 focus:ring-[#07c4ec] transition-all placeholder:text-zinc-600 ${
                                        errors.name ? "border-red-500/50" : "border-zinc-900"
                                    }`}
                                />
                                {errors.name && <p className="text-xs text-red-400 font-medium">{errors.name}</p>}
                            </div>

                            {/* Email address input */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Email Address</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="jane.doe@example.com"
                                    className={`w-full bg-zinc-950 border text-sm text-white rounded-xl px-4 py-3 outline-none focus:border-[#07c4ec] focus:ring-1 focus:ring-[#07c4ec] transition-all placeholder:text-zinc-600 ${
                                        errors.email ? "border-red-500/50" : "border-zinc-900"
                                    }`}
                                />
                                {errors.email && <p className="text-xs text-red-400 font-medium">{errors.email}</p>}
                            </div>

                            {/* Resume link / details */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Resume Link / Portfolio</label>
                                <input
                                    type="text"
                                    value={resume}
                                    onChange={(e) => setResume(e.target.value)}
                                    placeholder="https://linkedin.com/in/username or https://drive.google.com/..."
                                    className={`w-full bg-zinc-950 border text-sm text-white rounded-xl px-4 py-3 outline-none focus:border-[#07c4ec] focus:ring-1 focus:ring-[#07c4ec] transition-all placeholder:text-zinc-600 ${
                                        errors.resume ? "border-red-500/50" : "border-zinc-900"
                                    }`}
                                />
                                {errors.resume && <p className="text-xs text-red-400 font-medium">{errors.resume}</p>}
                            </div>

                            {/* Cover Letter */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Cover Letter (Optional)</label>
                                <textarea
                                    value={coverLetter}
                                    onChange={(e) => setCoverLetter(e.target.value)}
                                    placeholder="Tell the hiring team a little about yourself and why you're a great fit..."
                                    rows={5}
                                    className="w-full bg-zinc-950 border border-zinc-900 text-sm text-white rounded-xl px-4 py-3 outline-none focus:border-[#07c4ec] focus:ring-1 focus:ring-[#07c4ec] transition-all placeholder:text-zinc-600 resize-y"
                                />
                            </div>

                            {/* Form Submit button wrapper */}
                            <button type="submit" className="hidden" id="drawer-form-submit-trigger" />
                        </form>
                    )}

                    {view === "success" && (
                        <div className="flex flex-col items-center justify-center text-center py-12 px-4 space-y-6">
                            <div className="w-20 h-20 rounded-[2.5rem] bg-[#71dd3715] border border-[#71dd3725] flex items-center justify-center text-[#71dd37] animate-pulse">
                                <CheckCircle2 className="w-10 h-10" />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-2xl font-extrabold text-white">Application Sent!</h3>
                                <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
                                    Thank you for applying. We have successfully cataloged your profile for the <strong className="text-white">{job.title}</strong> role.
                                </p>
                            </div>
                            <div className="bg-zinc-900/10 border border-zinc-900/60 rounded-[2rem] p-6 max-w-md w-full text-left space-y-4">
                                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500">What Happens Next?</h4>
                                <ul className="space-y-3.5 text-xs text-zinc-300">
                                    <li className="flex gap-3">
                                        <span className="text-[#07c4ec] font-bold">1.</span>
                                        <span>We will automatically forward your details directly to the recruiting manager at <strong>{job.company}</strong>.</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-[#07c4ec] font-bold">2.</span>
                                        <span>If there is a match, you will receive a follow-up email at <strong>{email || "your email address"}</strong> within 3-5 business days.</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-[#07c4ec] font-bold">3.</span>
                                        <span>You can check back on this portal anytime to explore more opportunities!</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    )}
                </div>

                {/* Fixed Footer */}
                <div className="p-6 sm:p-8 border-t border-zinc-900 bg-zinc-950/80 backdrop-blur-md flex gap-4 sticky bottom-0 z-10">
                    {view === "details" && (
                        <Button 
                            variant="gradient" 
                            size="lg" 
                            className="w-full text-sm font-bold uppercase tracking-wider py-4 cursor-pointer"
                            onClick={() => setView("apply")}
                        >
                            Apply Now
                        </Button>
                    )}

                    {view === "apply" && (
                        <>
                            <Button 
                                variant="outline" 
                                size="lg" 
                                className="w-1/3 border-zinc-800 hover:bg-zinc-900 text-zinc-300 hover:text-white text-xs uppercase tracking-wider cursor-pointer"
                                onClick={() => setView("details")}
                            >
                                Back
                            </Button>
                            <Button 
                                variant="gradient" 
                                size="lg" 
                                className="w-2/3 text-xs font-bold uppercase tracking-wider cursor-pointer flex items-center justify-center gap-2"
                                isLoading={isSubmitting}
                                onClick={() => {
                                    const formTrigger = document.getElementById("drawer-form-submit-trigger");
                                    if (formTrigger) formTrigger.click();
                                }}
                            >
                                <Send className="w-4 h-4" />
                                <span>Submit Form</span>
                            </Button>
                        </>
                    )}

                    {view === "success" && (
                        <Button 
                            variant="secondary" 
                            size="lg" 
                            className="w-full text-zinc-900 bg-white hover:bg-zinc-100 font-bold uppercase tracking-wider py-4 cursor-pointer"
                            onClick={handleClose}
                        >
                            Explore More Jobs
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
