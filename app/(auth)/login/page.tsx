"use client";

import Link from "next/link";
import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { loginUserAction } from "@/redux/action/loginAction";

// Validation schema using Yup
const loginSchema = Yup.object().shape({
    email: Yup.string()
        .email("Invalid email address")
        .required("Email address is required"),
    password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
});

export default function LoginPage() {
    const dispatch = useAppDispatch();
    const { isLoading } = useAppSelector((state) => state.login);

    const [showPassword, setShowPassword] = useState(false);
    const [focusedField, setFocusedField] = useState<string | null>(null);

    const formik = useFormik({
        initialValues: {
            email: "",
            password: "",
            remember: false,
        },
        validationSchema: loginSchema,
        onSubmit: (values) => {
            dispatch(loginUserAction(values.email, values.password));
        },
    });

    const emailInvalid = formik.touched.email && !!formik.errors.email;
    const passwordInvalid = formik.touched.password && !!formik.errors.password;

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-6">
            <div className="w-full max-w-[440px]">

                {/* Card */}
                <div className="bg-white rounded-2xl border border-slate-200 p-9 shadow-lg">

                    {/* Social buttons */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                        {[
                            {
                                label: "Google",
                                icon: (
                                    <svg width="17" height="17" viewBox="0 0 24 24">
                                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                    </svg>
                                ),
                            },
                            {
                                label: "GitHub",
                                icon: (
                                    <svg width="17" height="17" viewBox="0 0 24 24" fill="#1e293b">
                                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                                    </svg>
                                ),
                            },
                        ].map(({ label, icon }) => (
                            <button
                                key={label}
                                type="button"
                                className="flex items-center justify-center gap-2 h-11 border border-slate-200 rounded-xl bg-white text-sm font-medium text-slate-700 cursor-pointer transition-all hover:bg-slate-50 hover:border-slate-400"
                            >
                                {icon}
                                {label}
                            </button>
                        ))}
                    </div>

                    {/* Divider */}
                    <div className="flex items-center gap-3 mb-6">
                        <div className="flex-1 h-px bg-slate-100" />
                        <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                            or continue with email
                        </span>
                        <div className="flex-1 h-px bg-slate-100" />
                    </div>

                    <form onSubmit={formik.handleSubmit} noValidate>

                        <div className="mb-4">
                            <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">
                                Email address
                            </label>
                            <div className="relative">
                                <span className={`absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${focusedField === "email" ? "text-blue-600" : "text-slate-400"}`}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="2" y="4" width="20" height="16" rx="2" />
                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                    </svg>
                                </span>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="you@company.com"
                                    value={formik.values.email}
                                    onChange={formik.handleChange}
                                    onFocus={() => setFocusedField("email")}
                                    onBlur={(e) => {
                                        setFocusedField(null);
                                        formik.handleBlur(e);
                                    }}
                                    className={`w-full h-11 pl-10 pr-3.5 rounded-xl border-[1.5px] text-sm text-slate-900 outline-none transition-all bg-slate-50
                                        focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100
                                        ${emailInvalid ? "border-red-400 bg-red-50 focus:border-red-400 focus:ring-red-100" : "border-slate-200"}`}
                                />
                            </div>
                            {emailInvalid && (
                                <p className="flex items-center gap-1 text-xs text-red-500 mt-1.5">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="shrink-0">
                                        <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                                    </svg>
                                    {formik.errors.email}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div className="mb-3">
                            <div className="flex items-center justify-between mb-1.5">
                                <label className="text-[13px] font-semibold text-gray-700">Password</label>
                                <button type="button" className="text-[13px] font-medium text-blue-600 hover:text-blue-800 transition-colors bg-transparent border-none cursor-pointer p-0">
                                    Forgot password?
                                </button>
                            </div>
                            <div className="relative">
                                <span className={`absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${focusedField === "password" ? "text-blue-600" : "text-slate-400"}`}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                    </svg>
                                </span>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="••••••••"
                                    value={formik.values.password}
                                    onChange={formik.handleChange}
                                    onFocus={() => setFocusedField("password")}
                                    onBlur={(e) => {
                                        setFocusedField(null);
                                        formik.handleBlur(e);
                                    }}
                                    className={`w-full h-11 pl-10 pr-11 rounded-xl border-[1.5px] text-sm text-slate-900 outline-none transition-all bg-slate-50
                                        focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100
                                        ${passwordInvalid ? "border-red-400 bg-red-50 focus:border-red-400 focus:ring-red-100" : "border-slate-200"}`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(prev => !prev)}
                                    aria-label="Toggle password visibility"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition-colors bg-transparent border-none cursor-pointer p-0 flex items-center"
                                >
                                    {showPassword ? (
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                                            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                                            <line x1="1" y1="1" x2="23" y2="23" />
                                        </svg>
                                    ) : (
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                            <circle cx="12" cy="12" r="3" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                            {passwordInvalid && (
                                <p className="flex items-center gap-1 text-xs text-red-500 mt-1.5">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="shrink-0">
                                        <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                                    </svg>
                                    {formik.errors.password}
                                </p>
                            )}
                        </div>

                        {/* Remember me */}
                        {/* <div className="flex items-center gap-2 mt-[18px] mb-[22px]">
                            <input
                                id="remember"
                                name="remember"
                                type="checkbox"
                                checked={formik.values.remember}
                                onChange={formik.handleChange}
                                className="w-4 h-4 accent-blue-700 cursor-pointer shrink-0"
                            />
                            <label htmlFor="remember" className="text-[13.5px] font-medium text-slate-500 cursor-pointer select-none">
                                Keep me signed in
                            </label>
                        </div> */}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full h-[46px] rounded-xl bg-blue-700 text-white text-[15px] font-semibold flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(29,78,216,0.28)] transition-all hover:bg-blue-800 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <>
                                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                                        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                                    </svg>
                                    Signing in…
                                </>
                            ) : (
                                <>
                                    Sign in
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                        <polyline points="12 5 19 12 12 19" />
                                    </svg>
                                </>
                            )}
                        </button>

                    </form>
                </div>

            </div>
        </div>
    );
}