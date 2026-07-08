// src/pages/Home/DashboardPage.tsx

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import IntroHero from "../../components/home/IntroHero";
import Navbar from "../../components/navigation/Navbar";
import Hero from "../../components/home/Hero";

export default function DashboardPage() {
    const navigate = useNavigate();

    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem("access")
    );

    const INTRO_KEY = "intro_until";

    const [introFinished, setIntroFinished] = useState(() => {
        const expires = localStorage.getItem(INTRO_KEY);

        if (!expires) {
            return false;
        }

        return Date.now() < Number(expires);
    });

    const handleIntroFinish = () => {
        const threeDays = Date.now() + 3 * 24 * 60 * 60 * 1000;

        localStorage.setItem(INTRO_KEY, threeDays.toString());

        setIntroFinished(true);
    };

    useEffect(() => {
        const token = localStorage.getItem("access");

        if (!token) {
            navigate("/login");
        }
    }, [navigate]);

    return (
        <>
            <Navbar
                introFinished={introFinished}
                isLoggedIn={isLoggedIn}
            />

            {!introFinished && (
                <IntroHero
                    onFinish={handleIntroFinish}
                />
            )}

            {introFinished && (
                <Hero />
            )}

            {/* Kasnije ovde dodaješ ostale sekcije */}
            {/* <Stats /> */}
            {/* <FeaturedProperties /> */}
            {/* <Categories /> */}
        </>
    );
}