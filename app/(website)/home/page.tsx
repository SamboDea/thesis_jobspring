import CategoryGrid from "@/components/website/home/CategoryGrid";
import FeaturedJobs from "@/components/website/home/FeaturedJobs";
import HeroSection from "@/components/website/home/HeroSection";
import FeaturesSection from "@/components/website/home/FeaturesSection";
import CtaBanner from "@/components/website/home/CtaBanner";

export default function Home() {
    return (
        <>
            {/* Hero Banner Section */}
            <HeroSection />

            {/* Job Category Grid Section */}
            <CategoryGrid />

            {/* Core Platform Features Section */}
            <FeaturesSection />

            {/* Featured Active Jobs Section */}
            <FeaturedJobs />

            {/* Double Call-to-Action Section */}
            <CtaBanner />
        </>
    );
}