import HeroSection from "@/sections/HeroSection";
import FeaturesSection from "@/sections/FeaturesSection";
import SecuritySection from "@/sections/SecuritySection";
import TeamSection from "@/sections/TeamSection";

export  default function Home()
{ return (
    <div className="bg-gray-900">
        <HeroSection />
        <FeaturesSection />
        <SecuritySection />
        <TeamSection/>
    </div>

)
}