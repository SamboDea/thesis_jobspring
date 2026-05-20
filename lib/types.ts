export type JobType = "Full-time" | "Part-time" | "Remote" | "Contract" | "Internship";
export type ExperienceLevel = "Entry" | "Mid" | "Senior" | "Executive";
export type SortOption = "relevant" | "newest" | "salary" | "popular";

export interface Job {
  id: string;
  title: string;
  company: string;
  logo: string;
  location: string;
  salary: { min: number; max: number };
  type: JobType;
  experience: ExperienceLevel;
  tags: string[];
  featured: boolean;
  description: string;
  requirements: string[];
  responsibilities: string[];
  benefits: string[];
  postedAt: string;
  category: string;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  size: string;
  location: string;
  website: string;
  description: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
  color: string;
}

export interface Filters {
  types: JobType[];
  experience: ExperienceLevel[];
  salaryMax: number;
  locations: string[];
  datePosted: "any" | "24h" | "7d" | "30d";
}
