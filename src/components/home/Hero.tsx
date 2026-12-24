import { useState } from "react";

import styles from "./Hero.module.css";
import heroImage from "../../assets/images/logo-realistic.png";
import addPropertyImg from "../../assets/images/add-property.png";
import CountUp from "../common/CountUp";
import searchIcon from "../../assets/images/search-icon.png";
import { useNavigate } from "react-router-dom";

type HeroProps = {
    onSearch: () => void;
};

const HERO_ANIMATION_KEY = "hero_animation_seen";

function Hero({ onSearch }: HeroProps) {
    const [animateHero] = useState(() => {
        const alreadySeen = localStorage.getItem(
            HERO_ANIMATION_KEY
        );

        if (alreadySeen) {
            return false;
        }

        localStorage.setItem(
            HERO_ANIMATION_KEY,
            "true"
        );

        return true;


    });

    const navigate = useNavigate();

    const handleAddProperty = () => {
        const accessToken = localStorage.getItem("access");

        if (!accessToken) {
            navigate("/prijava", {
                state: {
                    from: "/dodaj-oglas",
                },
            });
            return;
        }

        navigate("/dodaj-oglas");
    };

    return (
        <section
            className={`${styles.hero} ${
                animateHero ? styles.animate : ""
            }`}
        >
            <div className={styles.content}>
                <img
                    src={heroImage}
                    alt="Gajba"
                    className={styles["crate-hero"]}
                />

                <h1>
                    Nađi Gajbu
                    <span className={styles.dot}>.</span>
                </h1>

                <p>
                    U nekoliko klikova do krova nad glavom.
                </p>

                
                <div className={styles["hero-actions"]}>
                    <button
                        className={styles["add-property"]}
                        onClick={handleAddProperty}
                    >
                        <img
                            src={addPropertyImg}
                            alt="Add Property Icon"
                        />
                        Postavi oglas
                    </button>

                    <button
                        className={styles["search-properties"]}
                        onClick={onSearch}
                    >
                        Pretraži nekretnine

                        <img
                            src={searchIcon}
                            alt="Search Properties Icon"
                        />
                    </button>
                </div>



                <div
                    className={
                        styles["hero-statistics"]
                    }
                >
                    <div
                        className={
                            styles["hero-statistics-item"]
                        }
                    >
                        <span
                            className={
                                styles["stat-number"]
                            }
                        >
                            <CountUp end={1200} />+
                        </span>

                        <span
                            className={
                                styles["stat-label"]
                            }
                        >
                            oglasa u ponudi
                        </span>
                    </div>

                    <div
                        className={
                            styles["hero-statistics-item"]
                        }
                    >
                        <span
                            className={
                                styles["stat-number"]
                            }
                        >
                            <CountUp end={170} />+
                        </span>

                        <span
                            className={
                                styles["stat-label"]
                            }
                        >
                            agencija za nekretnine
                        </span>
                    </div>

                    <div
                        className={
                            styles["hero-statistics-item"]
                        }
                    >
                        <span
                            className={
                                styles["stat-number"]
                            }
                        >
                            <CountUp end={80} />+
                        </span>

                        <span
                            className={
                                styles["stat-label"]
                            }
                        >
                            gradova u Srbiji
                        </span>
                    </div>

                    <div
                        className={
                            styles["hero-statistics-item"]
                        }
                    >
                        <span
                            className={
                                styles["stat-number"]
                            }
                        >
                            <CountUp end={34} />
                        </span>

                        <span
                            className={
                                styles["stat-label"]
                            }
                        >
                            novih oglasa dnevno
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;