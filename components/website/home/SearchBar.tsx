"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";

interface SearchBarProps {  
  defaultKeyword?: string;
  defaultLocation?: string;
  onSearch?: (keyword: string, location: string) => void;
}

export default function SearchBar({ defaultKeyword = "", defaultLocation = "", onSearch }: SearchBarProps) {
  const [keyword, setKeyword] = useState(defaultKeyword);
  const [location, setLocation] = useState(defaultLocation);
  const router = useRouter();

  function handleSearch() {
    if (onSearch) {
      onSearch(keyword, location);
    } else {
      const params = new URLSearchParams();
      if (keyword) params.set("q", keyword);
      if (location) params.set("loc", location);
      router.push(`/jobs?${params.toString()}`);
    }
  }

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-xl shadow-black/5 border border-zinc-100 dark:border-zinc-800 p-2 flex flex-col sm:flex-row gap-2">
      {/* Keyword */}
      <div className="flex items-center gap-2.5 bg-zinc-50 dark:bg-zinc-800 rounded-xl px-3 py-2.5 flex-1 sm:flex-[2]">
        <svg className="w-4 h-4 text-zinc-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="Job title, keyword, or company"
          className="bg-transparent border-none outline-none w-full text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400"
        />
      </div>

      {/* Divider */}
      <div className="hidden sm:block w-px bg-zinc-200 dark:bg-zinc-700 self-stretch my-1" />

      {/* Location */}
      <div className="flex items-center gap-2.5 bg-zinc-50 dark:bg-zinc-800 rounded-xl px-3 py-2.5 flex-1 sm:flex-[1.5]">
        <svg className="w-4 h-4 text-zinc-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
        </svg>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="City or remote"
          className="bg-transparent border-none outline-none w-full text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400"
        />
      </div>

      <Button size="lg" onClick={handleSearch} className="rounded-xl whitespace-nowrap">
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
        </svg>
        Search Jobs
      </Button>
    </div>
  );
}
