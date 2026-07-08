import styles from "./Hero.module.css";
import heroImage from "../../assets/images/logo-realistic.png";
import addPropertyImg from "../../assets/images/add-property.jpg";



function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.content}>

                <img
                    src={heroImage}
                    alt="Gajba"
                    className={styles["crate-hero"]}
                    
                />


                <h1>
                    Nađi Gajbu<span className={styles.dot}>.</span>
                </h1>

                <p>
                    U nekoliko klikova do krova nad glavom.
                </p>

                <div className={styles["hero-actions"]}>
                <button className={styles["add-property"]}>
                    <img src={addPropertyImg} alt="Add Property Icon" />
                    Postavi oglas
                        
                </button>

                <button className={styles["search-properties"]}>
                    Pretraži nekretnine
                    <img src={addPropertyImg} alt="Search Properties Icon" />
                    
                </button>
                </div>

            </div>
        </section>
    );
}

export default Hero;