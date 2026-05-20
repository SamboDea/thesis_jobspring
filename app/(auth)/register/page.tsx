"use client";

import Link from "next/link";
import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { registerUserAction } from "@/redux/action/registerAction";

// Dynamic validation schema using Yup
const registerSchema = Yup.object().shape({
    role: Yup.string().oneOf(["seeker", "company"]).required(),
    password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords do not match")
        .required("Confirm password is required"),

    // Seeker fields
    name: Yup.string().when("role", {
        is: "seeker",
        then: (schema) => schema.min(3, "Name must be at least 3 characters").required("Full name is required"),
        otherwise: (schema) => schema.notRequired(),
    }),
    email: Yup.string().when("role", {
        is: "seeker",
        then: (schema) => schema.email("Invalid email address").required("Email address is required"),
        otherwise: (schema) => schema.notRequired(),
    }),

    // Company fields
    companyName: Yup.string().when("role", {
        is: "company",
        then: (schema) => schema.min(3, "Company name must be at least 3 characters").required("Company name is required"),
        otherwise: (schema) => schema.notRequired(),
    }),
    contactPerson: Yup.string().when("role", {
        is: "company",
        then: (schema) => schema.min(3, "Contact person name must be at least 3 characters").required("Contact person is required"),
        otherwise: (schema) => schema.notRequired(),
    }),
    companyEmail: Yup.string().when("role", {
        is: "company",
        then: (schema) => schema.email("Invalid company email address").required("Company email is required"),
        otherwise: (schema) => schema.notRequired(),
    }),
    website: Yup.string().when("role", {
        is: "company",
        then: (schema) => schema.url("Invalid website URL (must start with http:// or https://)").required("Company website is required"),
        otherwise: (schema) => schema.notRequired(),
    }),
});

export default function RegisterPage() {
    const dispatch = useAppDispatch();
    const { isLoading } = useAppSelector((state) => state.register);

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [focusedField, setFocusedField] = useState<string | null>(null);

    const formik = useFormik({
        initialValues: {
            role: "seeker",
            name: "",
            email: "",
            companyName: "",
            contactPerson: "",
            companyEmail: "",
            website: "",
            password: "",
            confirmPassword: "",
            remember: false,
        },
        validationSchema: registerSchema,
        onSubmit: (values) => {
            if (values.role === "seeker") {
                dispatch(registerUserAction({
                    name: values.name,
                    email: values.email,
                    password: values.password,
                    role: "seeker",
                }));
            } else {
                dispatch(registerUserAction({
                    name: values.companyName,
                    email: values.companyEmail,
                    password: values.password,
                    role: "company",
                    contactPerson: values.contactPerson,
                    website: values.website,
                }));
            }
        },
    });

    const nameInvalid = formik.touched.name && !!formik.errors.name;
    const emailInvalid = formik.touched.email && !!formik.errors.email;
    const companyNameInvalid = formik.touched.companyName && !!formik.errors.companyName;
    const contactPersonInvalid = formik.touched.contactPerson && !!formik.errors.contactPerson;
    const companyEmailInvalid = formik.touched.companyEmail && !!formik.errors.companyEmail;
    const websiteInvalid = formik.touched.website && !!formik.errors.website;
    const passwordInvalid = formik.touched.password && !!formik.errors.password;
    const confirmPasswordInvalid = formik.touched.confirmPassword && !!formik.errors.confirmPassword;

    const handleRoleChange = (role: "seeker" | "company") => {
        formik.resetForm({
            values: {
                role,
                name: "",
                email: "",
                companyName: "",
                contactPerson: "",
                companyEmail: "",
                website: "",
                password: "",
                confirmPassword: "",
                remember: false,
            }
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-6">
            <div className="w-full max-w-[460px]">

                {/* ── Brand ── */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-green-800 rounded-2xl mb-4 shadow-[0_8px_24px_rgba(22,101,52,0.25)]">
                        <svg
                            width="28"
                            height="28"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="white"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M12 2L2 7l10 5 10-5-10-5z" />
                            <path d="M2 17l10 5 10-5" />
                            <path d="M2 12l10 5 10-5" />
                        </svg>
                    </div>

                    <h1 className="text-2xl font-bold text-slate-900 tracking-[-0.3px] m-0">
                        Create account
                    </h1>

                    <p className="text-sm text-slate-500 mt-1.5 mb-0">
                        Join JobSpring and start your journey
                    </p>
                </div>

                {/* ── Card ── */}
                <div className="bg-white rounded-[20px] border border-slate-200 p-9 shadow-lg">
                    {/* Social Buttons */}
                    {/* <div className="grid grid-cols-2 gap-3 mb-6">
                        <button
                            type="button"
                            className="flex items-center justify-center gap-2 h-11 border border-slate-200 rounded-xl bg-white text-sm font-medium text-slate-700 cursor-pointer transition-all hover:bg-slate-50 hover:border-slate-400"
                        >
                            Google
                        </button>
                        <button
                            type="button"
                            className="flex items-center justify-center gap-2 h-11 border border-slate-200 rounded-xl bg-white text-sm font-medium text-slate-700 cursor-pointer transition-all hover:bg-slate-50 hover:border-slate-400"
                        >
                            GitHub
                        </button>
                    </div> */}

                    {/* Divider */}
                    {/* <div className="flex items-center gap-3 mb-6">
                        <div className="flex-1 h-px bg-slate-100" />
                        <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                            create account with email
                        </span>
                        <div className="flex-1 h-px bg-slate-100" />
                    </div> */}

                    <form onSubmit={formik.handleSubmit} noValidate>

                        {/* ── Role Selector ── */}
                        <div className="flex p-1 bg-slate-100 rounded-xl mb-6">
                            <button
                                type="button"
                                onClick={() => handleRoleChange("seeker")}
                                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer border-none ${formik.values.role === "seeker"
                                    ? "bg-white text-blue-700 shadow-sm"
                                    : "text-slate-500 hover:text-slate-800"
                                    }`}
                            >
                                Job Seeker
                            </button>
                            <button
                                type="button"
                                onClick={() => handleRoleChange("company")}
                                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer border-none ${formik.values.role === "company"
                                    ? "bg-white text-blue-700 shadow-sm"
                                    : "text-slate-500 hover:text-slate-800"
                                    }`}
                            >
                                Company
                            </button>
                        </div>

                        {/* ── CONDITIONAL FORM FIELDS ── */}
                        {formik.values.role === "seeker" ? (
                            <>
                                {/* ── Seeker: Full Name ── */}
                                <div className="mb-4">
                                    <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">
                                        Full name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="John Doe"
                                        value={formik.values.name}
                                        onChange={formik.handleChange}
                                        onBlur={(e) => {
                                            setFocusedField(null);
                                            formik.handleBlur(e);
                                        }}
                                        onFocus={() => setFocusedField("name")}
                                        className={`w-full h-11 px-3.5 rounded-xl border-[1.5px] text-sm text-slate-900 outline-none transition-all bg-slate-50
                                            focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100
                                            ${nameInvalid ? "border-red-400 bg-red-50 focus:border-red-400 focus:ring-red-100" : "border-slate-200"}`}
                                    />
                                    {nameInvalid && (
                                        <p className="text-xs text-red-500 mt-1.5">{formik.errors.name}</p>
                                    )}
                                </div>

                                {/* ── Seeker: Email ── */}
                                <div className="mb-4">
                                    <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">
                                        Email address
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="you@company.com"
                                        value={formik.values.email}
                                        onChange={formik.handleChange}
                                        onBlur={(e) => {
                                            setFocusedField(null);
                                            formik.handleBlur(e);
                                        }}
                                        onFocus={() => setFocusedField("email")}
                                        className={`w-full h-11 px-3.5 rounded-xl border-[1.5px] text-sm text-slate-900 outline-none transition-all bg-slate-50
                                            focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100
                                            ${emailInvalid ? "border-red-400 bg-red-50 focus:border-red-400 focus:ring-red-100" : "border-slate-200"}`}
                                    />
                                    {emailInvalid && (
                                        <p className="text-xs text-red-500 mt-1.5">{formik.errors.email}</p>
                                    )}
                                </div>
                            </>
                        ) : (
                            <>
                                {/* ── Company: Company Name ── */}
                                <div className="mb-4">
                                    <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">
                                        Company name
                                    </label>
                                    <input
                                        type="text"
                                        name="companyName"
                                        placeholder="Acme Corporation"
                                        value={formik.values.companyName}
                                        onChange={formik.handleChange}
                                        onBlur={(e) => {
                                            setFocusedField(null);
                                            formik.handleBlur(e);
                                        }}
                                        onFocus={() => setFocusedField("companyName")}
                                        className={`w-full h-11 px-3.5 rounded-xl border-[1.5px] text-sm text-slate-900 outline-none transition-all bg-slate-50
                                            focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100
                                            ${companyNameInvalid ? "border-red-400 bg-red-50 focus:border-red-400 focus:ring-red-100" : "border-slate-200"}`}
                                    />
                                    {companyNameInvalid && (
                                        <p className="text-xs text-red-500 mt-1.5">{formik.errors.companyName}</p>
                                    )}
                                </div>

                                {/* ── Company: Contact Person ── */}
                                <div className="mb-4">
                                    <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">
                                        Contact person
                                    </label>
                                    <input
                                        type="text"
                                        name="contactPerson"
                                        placeholder="Jane Doe (HR Manager)"
                                        value={formik.values.contactPerson}
                                        onChange={formik.handleChange}
                                        onBlur={(e) => {
                                            setFocusedField(null);
                                            formik.handleBlur(e);
                                        }}
                                        onFocus={() => setFocusedField("contactPerson")}
                                        className={`w-full h-11 px-3.5 rounded-xl border-[1.5px] text-sm text-slate-900 outline-none transition-all bg-slate-50
                                            focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100
                                            ${contactPersonInvalid ? "border-red-400 bg-red-50 focus:border-red-400 focus:ring-red-100" : "border-slate-200"}`}
                                    />
                                    {contactPersonInvalid && (
                                        <p className="text-xs text-red-500 mt-1.5">{formik.errors.contactPerson}</p>
                                    )}
                                </div>

                                {/* ── Company: Email ── */}
                                <div className="mb-4">
                                    <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">
                                        Company email
                                    </label>
                                    <input
                                        type="email"
                                        name="companyEmail"
                                        placeholder="hr@acme.com"
                                        value={formik.values.companyEmail}
                                        onChange={formik.handleChange}
                                        onBlur={(e) => {
                                            setFocusedField(null);
                                            formik.handleBlur(e);
                                        }}
                                        onFocus={() => setFocusedField("companyEmail")}
                                        className={`w-full h-11 px-3.5 rounded-xl border-[1.5px] text-sm text-slate-900 outline-none transition-all bg-slate-50
                                            focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100
                                            ${companyEmailInvalid ? "border-red-400 bg-red-50 focus:border-red-400 focus:ring-red-100" : "border-slate-200"}`}
                                    />
                                    {companyEmailInvalid && (
                                        <p className="text-xs text-red-500 mt-1.5">{formik.errors.companyEmail}</p>
                                    )}
                                </div>

                                {/* ── Company: Website ── */}
                                <div className="mb-4">
                                    <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">
                                        Company website
                                    </label>
                                    <input
                                        type="url"
                                        name="website"
                                        placeholder="https://acme.com"
                                        value={formik.values.website}
                                        onChange={formik.handleChange}
                                        onBlur={(e) => {
                                            setFocusedField(null);
                                            formik.handleBlur(e);
                                        }}
                                        onFocus={() => setFocusedField("website")}
                                        className={`w-full h-11 px-3.5 rounded-xl border-[1.5px] text-sm text-slate-900 outline-none transition-all bg-slate-50
                                            focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100
                                            ${websiteInvalid ? "border-red-400 bg-red-50 focus:border-red-400 focus:ring-red-100" : "border-slate-200"}`}
                                    />
                                    {websiteInvalid && (
                                        <p className="text-xs text-red-500 mt-1.5">{formik.errors.website}</p>
                                    )}
                                </div>
                            </>
                        )}

                        {/* ── Password ── */}
                        <div className="mb-4">
                            <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="••••••••"
                                    value={formik.values.password}
                                    onChange={formik.handleChange}
                                    onBlur={(e) => {
                                        setFocusedField(null);
                                        formik.handleBlur(e);
                                    }}
                                    onFocus={() => setFocusedField("password")}
                                    className={`w-full h-11 pl-3.5 pr-14 rounded-xl border-[1.5px] text-sm text-slate-900 outline-none transition-all bg-slate-50
                                        focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100
                                        ${passwordInvalid ? "border-red-400 bg-red-50 focus:border-red-400 focus:ring-red-100" : "border-slate-200"}`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(prev => !prev)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-slate-400 hover:text-slate-600 text-sm font-medium transition-colors p-0"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                            {passwordInvalid && (
                                <p className="text-xs text-red-500 mt-1.5">{formik.errors.password}</p>
                            )}
                        </div>

                        {/* ── Confirm Password ── */}
                        <div className="mb-5">
                            <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">
                                Confirm password
                            </label>
                            <div className="relative">
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    placeholder="••••••••"
                                    value={formik.values.confirmPassword}
                                    onChange={formik.handleChange}
                                    onBlur={(e) => {
                                        setFocusedField(null);
                                        formik.handleBlur(e);
                                    }}
                                    onFocus={() => setFocusedField("confirmPassword")}
                                    className={`w-full h-11 pl-3.5 pr-14 rounded-xl border-[1.5px] text-sm text-slate-900 outline-none transition-all bg-slate-50
                                        focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100
                                        ${confirmPasswordInvalid ? "border-red-400 bg-red-50 focus:border-red-400 focus:ring-red-100" : "border-slate-200"}`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(prev => !prev)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-slate-400 hover:text-slate-600 text-sm font-medium transition-colors p-0"
                                >
                                    {showConfirmPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                            {confirmPasswordInvalid && (
                                <p className="text-xs text-red-500 mt-1.5">{formik.errors.confirmPassword}</p>
                            )}
                        </div>

                        {/* ── Terms ── */}
                        <div className="flex items-center gap-2 mb-[22px]">
                            <input
                                id="remember"
                                name="remember"
                                type="checkbox"
                                checked={formik.values.remember}
                                onChange={formik.handleChange}
                                className="w-4 h-4 accent-blue-700 cursor-pointer shrink-0"
                            />
                            <label htmlFor="remember" className="text-[13px] text-slate-600 cursor-pointer select-none">
                                I agree to the terms and conditions
                            </label>
                        </div>

                        {/* ── Submit ── */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full h-[46px] rounded-xl bg-blue-700 text-white text-[15px] font-semibold flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(29,78,216,0.28)] transition-all hover:bg-blue-800 disabled:opacity-70 disabled:cursor-not-allowed border-none"
                        >
                            {isLoading ? "Creating account..." : "Create account"}
                        </button>

                    </form>
                </div>

                {/* ── Footer ── */}
                <p className="text-center mt-5 text-[13.5px] text-slate-500">
                    Already have an account?{" "}
                    <Link href="/login" className="font-semibold text-blue-700 hover:text-blue-900 transition-colors">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}