import styles from "./IntroHero.module.css";
import heroImage from "../../assets/images/logo-realistic.webp";

type IntroHeroProps = {
    onFinish: () => void;
};




function IntroHero({ onFinish }: IntroHeroProps) {
    return (
        <section className={styles.hero}>
            <div className={styles.content}>
                <h1>
                    Nađi Gajbu<span className={styles.dot}>.</span>
                </h1>

                <p>
                    Stanovi, kuće, placevi, apartmani i poslovni prostori,
                    sve na jednom mestu.
                </p>

                <img
                    src={heroImage}
                    alt="Gajba"
                    className={styles.crate}
                    onAnimationEnd={(e) => {
                        console.log("Animation:", e.animationName);

                        if (e.animationName.includes("crateFlip")) {
                            console.log("INTRO FINISHED");
                            onFinish();
                        }
                    }}
                />
            </div>
        </section>
    );
}

export default IntroHero;