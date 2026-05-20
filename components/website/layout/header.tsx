"use client";

import { useState } from "react";
import Link from "next/link";
import logo from "../../../public/logo/logo-removebg-preview.png";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    // Dynamic active check
    const isActive = (path: string) => {
        if (path === "/home" && (pathname === "/" || pathname === "/home")) return true;
        return pathname.startsWith(path);
    };

    return (
        <header className="w-full fixed top-0 left-0 z-50 bg-black/75 backdrop-blur-xl border-b border-zinc-900/60 transition-all duration-300">
            <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                {/* Logo with invert filter so it's beautifully visible on black */}
                <Link href="/home" className="flex items-center">
                    <Image
                        src={logo}
                        alt="JobSpring Logo"
                        width={150}
                        height={50}
                        className="w-36 h-auto brightness-0 invert"
                    />
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <Link
                        href="/home"
                        className={`text-sm font-semibold tracking-wide transition-colors relative py-1 text-zinc-400 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-gradient-to-r after:from-[#07c4ec] after:to-[#71dd37] after:transition-all after:duration-300 ${isActive("/home") ? "text-white font-bold after:w-full" : "after:w-0 hover:after:w-full"}`}
                    >
                        Home
                    </Link>

                    <Link
                        href="/jobs"
                        className={`text-sm font-semibold tracking-wide transition-colors relative py-1 text-zinc-400 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-gradient-to-r after:from-[#07c4ec] after:to-[#71dd37] after:transition-all after:duration-300 ${isActive("/jobs") ? "text-white font-bold after:w-full" : "after:w-0 hover:after:w-full"}`}
                    >
                        Jobs
                    </Link>

                    <Link
                        href="/categories"
                        className={`text-sm font-semibold tracking-wide transition-colors relative py-1 text-zinc-400 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-gradient-to-r after:from-[#07c4ec] after:to-[#71dd37] after:transition-all after:duration-300 ${isActive("/categories") ? "text-white font-bold after:w-full" : "after:w-0 hover:after:w-full"}`}
                    >
                        Categories
                    </Link>
                </div>

                {/* Actions */}
                <div className="hidden md:flex items-center gap-3">
                    <Link
                        href="/login"
                        className="text-sm font-semibold text-zinc-300 hover:text-white border border-zinc-800/80 hover:border-zinc-700 bg-zinc-900/40 hover:bg-zinc-900/80 px-4.5 py-2.5 rounded-xl transition-all"
                    >
                        Log in
                    </Link>
                    <Link
                        href="/register"
                        className="btn-gradient text-sm font-bold text-white px-5 py-2.5 rounded-xl shadow-lg shadow-[#07c4ec0d] hover:shadow-[#07c4ec1a] hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                        Register
                    </Link>
                </div>

                {/* Mobile Menu Hamburger */}
                <button
                    className="md:hidden text-zinc-300 hover:text-white cursor-pointer transition-colors"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle Menu"
                >
                    {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </nav>

            {/* Mobile Dropdown Menu */}
            {mobileOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-black/95 backdrop-blur-2xl border-b border-zinc-900/80 py-8 px-6 flex flex-col gap-5 animate-in slide-in-from-top-4 duration-200">
                    <Link
                        href="/home"
                        className={`text-base font-bold transition-all ${isActive("/home") ? "text-[#07c4ec]" : "text-zinc-300 hover:text-white"}`}
                        onClick={() => setMobileOpen(false)}
                    >
                        Home
                    </Link>
                    <Link
                        href="/jobs"
                        className={`text-base font-bold transition-all ${isActive("/jobs") ? "text-[#07c4ec]" : "text-zinc-300 hover:text-white"}`}
                        onClick={() => setMobileOpen(false)}
                    >
                        Jobs
                    </Link>
                    <Link
                        href="/categories"
                        className={`text-base font-bold transition-all ${isActive("/categories") ? "text-[#07c4ec]" : "text-zinc-300 hover:text-white"}`}
                        onClick={() => setMobileOpen(false)}
                    >
                        Categories
                    </Link>

                    <div className="h-px bg-zinc-800/80 my-2" />

                    <div className="flex gap-4">
                        <Link
                            href="/login"
                            className="flex-1 text-center text-sm font-bold text-zinc-300 border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-900 py-3 rounded-xl transition-all"
                            onClick={() => setMobileOpen(false)}
                        >
                            Log in
                        </Link>
                        <Link
                            href="/register"
                            className="flex-1 text-center text-sm font-bold text-white btn-gradient py-3 rounded-xl shadow-lg shadow-[#07c4ec0a] transition-all"
                            onClick={() => setMobileOpen(false)}
                        >
                            Register
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}