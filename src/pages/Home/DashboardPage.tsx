import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import FeaturedAgencies from "../../components/home/FeaturedAgencies";
import IntroHero from "../../components/home/IntroHero";
import Navbar from "../../components/navigation/Navbar";
import Hero from "../../components/home/Hero";
import HeroSearch from "../../components/home/HeroSearch";

import { marketplaceNavbar } from "../../config/navbar/marketplaceNavbar";


export default function DashboardPage() {
    const INTRO_KEY = "intro_until";

    const [searchParams, setSearchParams] = useSearchParams();
       
    const showHeroSearch =
        searchParams.get("mode") === "search";

    const [introFinished, setIntroFinished] = useState(() => {
        const expires = localStorage.getItem(INTRO_KEY);

        if (!expires) {
            return false;
        }

        return Date.now() < Number(expires);
    });

    useEffect(() => {
        const isMobile = window.matchMedia("(max-width: 768px)").matches;

        if (isMobile) {
            setIntroFinished(true);
            localStorage.setItem(INTRO_KEY, "0");
        }
    }, []);

    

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

