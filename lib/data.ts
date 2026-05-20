import { Category, Job } from "./types";

export const CATEGORIES: Category[] = [
    {
        id: "cat-1",
        name: "Software Engineering",
        icon: "💻",
        count: 14250,
        color: "rgba(7, 196, 236, 0.1)", // Light cyan background
    },
    {
        id: "cat-2",
        name: "Design & Creative",
        icon: "🎨",
        count: 8900,
        color: "rgba(113, 221, 55, 0.1)", // Light green background
    },
    {
        id: "cat-3",
        name: "Product Management",
        icon: "🚀",
        count: 4320,
        color: "rgba(60, 217, 126, 0.1)", // Light emerald background
    },
    {
        id: "cat-4",
        name: "Marketing & Growth",
        icon: "📈",
        count: 6750,
        color: "rgba(245, 158, 11, 0.1)", // Light orange background
    },
    {
        id: "cat-5",
        name: "Data & Analytics",
        icon: "📊",
        count: 5120,
        color: "rgba(139, 92, 246, 0.1)", // Light purple background
    },
    {
        id: "cat-6",
        name: "Finance & Accounting",
        icon: "🏦",
        count: 3840,
        color: "rgba(236, 72, 153, 0.1)", // Light pink background
    },
    {
        id: "cat-7",
        name: "Customer Success",
        icon: "🤝",
        count: 4980,
        color: "rgba(14, 165, 233, 0.1)", // Light blue background
    },
    {
        id: "cat-8",
        name: "Human Resources",
        icon: "🌱",
        count: 2450,
        color: "rgba(16, 185, 129, 0.1)", // Light teal background
    },
];

export const JOBS: Job[] = [
    {
        id: "job-1",
        title: "Senior Frontend Engineer",
        company: "Vercel",
        logo: "▲",
        location: "Remote, US",
        salary: { min: 140000, max: 180000 },
        type: "Remote",
        experience: "Senior",
        tags: ["React", "Next.js", "TypeScript", "TailwindCSS"],
        featured: true,
        description: "Join the team building the future of the web. You will work on Vercel's core visual platform, refining the developer experience and ensuring highly performant rendering pathways for millions of active websites.",
        requirements: [
            "5+ years of experience with modern frontend frameworks (React, Next.js).",
            "Expert understanding of HTML, CSS, JavaScript, and TypeScript compilation.",
            "Experience optimizing web vitals, bundle sizes, and caching mechanisms.",
            "Strong communication skills and passion for open source developer tools."
        ],
        responsibilities: [
            "Build robust, highly interactive web applications using Next.js App Router.",
            "Collaborate with design and product teams to translate complex specs into beautiful interfaces.",
            "Optimize and maintain core Vercel platform features for absolute visual fidelity and speed.",
            "Review pull requests and mentor mid-level engineering partners."
        ],
        benefits: [
            "Full health, dental, and vision insurance coverage.",
            "Unlimited paid time off (PTO) with a recommended 4 weeks minimum.",
            "Home office stipend ($2,500) and yearly learning allowance ($1,500).",
            "401(k) matching and competitive equity packages."
        ],
        postedAt: "2 hours ago",
        category: "Software Engineering"
    },
    {
        id: "job-2",
        title: "Sr. Product Designer",
        company: "Figma",
        logo: "❖",
        location: "San Francisco, CA · Hybrid",
        salary: { min: 150000, max: 195000 },
        type: "Full-time",
        experience: "Senior",
        tags: ["Figma", "Design Systems", "Prototyping", "UX"],
        featured: true,
        description: "We are seeking a senior product designer to redefine collaborative design spaces. You will lead the UX roadmap for Figma design libraries, crafting premium, intuitive features that help design teams work seamlessly at scale.",
        requirements: [
            "4+ years of professional product design experience for complex SaaS platforms.",
            "Outstanding portfolio showing visual mastery, user research, and interactive prototyping.",
            "Deep understanding of design systems principles and atomic design structure.",
            "Experience working closely with engineers to ensure pixel-perfect deployment."
        ],
        responsibilities: [
            "Design highly interactive flows, wireframes, and high-fidelity mockups.",
            "Maintain, scale, and refine Figma's global design system libraries.",
            "Conduct structured user testing sessions to iterate on feedback.",
            "Evangelize design excellence across the broader product org."
        ],
        benefits: [
            "Competitive base salary with quarterly bonuses.",
            "Comprehensive health care and mental health support programs.",
            "Daily catered lunches in our SF downtown office.",
            "Generous parental leave and wellness reimbursements."
        ],
        postedAt: "1 day ago",
        category: "Design & Creative"
    },
    {
        id: "job-3",
        title: "Growth Marketing Lead",
        company: "Notion",
        logo: "📝",
        location: "New York, NY · Hybrid",
        salary: { min: 110000, max: 145000 },
        type: "Full-time",
        experience: "Senior",
        tags: ["SEO", "AdWords", "Analytics", "Growth"],
        featured: true,
        description: "Notion is looking for a metrics-driven Growth Marketer to lead candidate acquisition and employer signup campaigns. You will construct high-performing organic and paid conversion funnels to expand Notion's enterprise footprint.",
        requirements: [
            "3+ years of growth marketing experience in B2B or consumer SaaS.",
            "Proven track record of managing paid budgets (Google, Meta, LinkedIn) with high ROI.",
            "Extensive experience with analytics suites like Amplitude, Mixpanel, and Google Analytics.",
            "Exceptional copy writing and narrative storytelling abilities."
        ],
        responsibilities: [
            "Design, run, and optimize paid acquisition channels to increase lead signups.",
            "Develop comprehensive SEO strategies targeting high-value enterprise keywords.",
            "Run continuous A/B tests on landing pages, email copy, and ad creatives.",
            "Report weekly acquisition metrics and ROI reports to senior directors."
        ],
        benefits: [
            "Premium health, dental, and life insurance.",
            "Commuter benefits and parking subsidies.",
            "Flexible work arrangements (3 days office, 2 days remote).",
            "Annual company retreats and custom office setup budgets."
        ],
        postedAt: "2 days ago",
        category: "Marketing & Growth"
    },
    {
        id: "job-4",
        title: "Product Manager - AI Features",
        company: "Linear",
        logo: "⎍",
        location: "Remote, Global",
        salary: { min: 130000, max: 170000 },
        type: "Remote",
        experience: "Mid",
        tags: ["Product", "AI/ML", "Roadmap", "Agile"],
        featured: true,
        description: "Linear is building the future of software issue tracking. In this role, you will define and execute the product vision for our AI-assisted auto-triage and developer productivity roadmap.",
        requirements: [
            "3+ years of product management experience, preferably in technical developer products.",
            "Hands-on experience shipping features utilizing LLMs or machine learning APIs.",
            "Exceptional analytical reasoning and ability to prioritize complex engineering tasks.",
            "Exemplary written communication and technical specs production."
        ],
        responsibilities: [
            "Own the end-to-end product lifecycle for Linear's upcoming AI assistant suite.",
            "Collaborate with AI researchers and frontend engineers to deploy low-latency triage features.",
            "Analyze feature usage patterns and customer feedback to iterate on product layouts.",
            "Publish detailed product updates and release logs for the community."
        ],
        benefits: [
            "Work from anywhere in the world with flexible hours.",
            "Highly competitive salary paid in USD or local currency.",
            "Co-working space membership allowances.",
            "Annual health & gym stipends."
        ],
        postedAt: "3 days ago",
        category: "Product Management"
    },
    {
        id: "job-5",
        title: "Staff Data Scientist",
        company: "Spotify",
        logo: "🎵",
        location: "Boston, MA · Hybrid",
        salary: { min: 170000, max: 210000 },
        type: "Full-time",
        experience: "Executive",
        tags: ["Python", "SQL", "Spark", "Recommendation"],
        featured: false,
        description: "Spotify's recommendation systems connect hundreds of millions of users with the music they love. Join the team that powers the personalized recommendations behind Discover Weekly and Release Radar.",
        requirements: [
            "6+ years of professional experience in data science, predictive modeling, or ML.",
            "Expert mastery of Python, SQL, and big data clusters (Spark, Hadoop).",
            "PhD or MS in Computer Science, Statistics, Mathematics, or equivalent field.",
            "Deep familiarity with multi-armed bandits, reinforcement learning, or collaborative filtering."
        ],
        responsibilities: [
            "Research and prototype next-generation audio recommendation models.",
            "Analyze petabyte-scale listening logs to generate structural behavior profiles.",
            "Conduct structured A/B tests for recommendation algorithms on production servers.",
            "Author internal whitepapers and mentor junior data science partners."
        ],
        benefits: [
            "Six months of fully paid parental leave.",
            "Premium retirement and pension contributions.",
            "Complimentary Spotify Premium subscriptions for you and family.",
            "Comprehensive mental health and wellness support programs."
        ],
        postedAt: "5 days ago",
        category: "Data & Analytics"
    },
    {
        id: "job-6",
        title: "API Platform Engineer",
        company: "Stripe",
        logo: "💳",
        location: "Seattle, WA · Hybrid",
        salary: { min: 145000, max: 185000 },
        type: "Full-time",
        experience: "Mid",
        tags: ["Go", "Ruby", "API Design", "Distributed Systems"],
        featured: false,
        description: "Stripe powers economic infrastructure for the internet. As an API Platform Engineer, you will build and scale the highly distributed, zero-downtime microservices that process payments for billions of dollars daily.",
        requirements: [
            "3+ years of software engineering experience in Go, Ruby, Java, or C++.",
            "Exemplary fundamentals in distributed systems, REST/gRPC API design, and SQL datastores.",
            "Strong focus on API security, concurrency control, and network latency optimization.",
            "Passion for building Developer APIs that are simple, elegant, and secure."
        ],
        responsibilities: [
            "Design and scale Stripe's core payment processing web sockets and RPC services.",
            "Optimize database read/write queries to handle ultra-high spikes during global commerce events.",
            "Author extensive API documentation, SDK templates, and sandbox environments.",
            "Participate in the on-call rota for mission-critical core platform segments."
        ],
        benefits: [
            "Competitive salary with substantial annual stock options (RSUs).",
            "Pre-tax HSA and FSA savings options.",
            "Generous donation-matching programs.",
            "State-of-the-art office spaces in Seattle with top-tier technical gear."
        ],
        postedAt: "1 week ago",
        category: "Software Engineering"
    }
];
