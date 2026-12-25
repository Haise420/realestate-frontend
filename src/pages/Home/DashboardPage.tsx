import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import FeaturedAgencies from "../../components/home/FeaturedAgencies";
import IntroHero from "../../components/home/IntroHero";
import Navbar from "../../components/navigation/Navbar";
import Hero from "../../components/home/Hero";
import HeroSearch from "../../components/home/HeroSearch";
import SEO from "../../components/seo/SEO";
import { marketplaceNavbar } from "../../config/navbar/marketplaceNavbar";


export default function DashboardPage() {
    const INTRO_KEY = "intro_until";

    const [searchParams, setSearchParams] = useSearchParams();
       
    const showHeroSearch =
        searchParams.get("mode") === "search";

    const [introFinished, setIntroFinished] = useState(() => {
        // Na mobilnom odmah preskoči intro
        if (window.matchMedia("(max-width: 768px)").matches) {
            return true;
        }

        const expires = localStorage.getItem(INTRO_KEY);

        if (!expires) {
            return false;
        }

        return Date.now() < Number(expires);
    });


    

    const handleIntroFinish = () => {
        const threeDays =
            Date.now() + 3 * 24 * 60 * 60 * 1000;

        localStorage.setItem(
            INTRO_KEY,
            threeDays.toString()
        );

        setIntroFinished(true);
    };

    const handleSearch = () => {
        setSearchParams({ mode: "search" });
    };

    return (
        <>
          <SEO
                title="NadjiGajbu – Stanovi, kuće i nekretnine u Srbiji"
                description="Pronađite stanove, kuće, zemljišta i poslovne prostore za prodaju i izdavanje širom Srbije. Pretražite nekretnine i pronađite svoj novi dom na NadjiGajbu."
                canonical="/"
            />

            <Navbar
                introFinished={introFinished}
                config={marketplaceNavbar}
            />

            {!introFinished && (
                <IntroHero onFinish={handleIntroFinish} />
                
            )}

            {introFinished && (
                showHeroSearch ? (
                    <HeroSearch />
                ) : (
                    <>
                        <Hero onSearch={handleSearch} />
                        
                    </>
                )
            )}

            <FeaturedAgencies />
        </>
    );
}

