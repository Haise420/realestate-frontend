import styles from "./Navbar.module.css";
import navImg from "../../assets/images/nav-logo.png";
import addPropertyImg from "../../assets/images/add-property.jpg";
import searchIcon from "../../assets/images/search-icon.png";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";



type NavbarProps = {
    introFinished: boolean;
    isLoggedIn: boolean;
};

function Navbar({ introFinished }: NavbarProps) {

    const navigate = useNavigate();
    const isLoggedIn = !!localStorage.getItem("access");
    console.log(isLoggedIn);
    console.log(localStorage);
    return (
        <header
            className={`${styles.header} ${
                introFinished ? styles.show : ""
            }`}
        >
            <nav className={styles.navbar}>

                <div className={styles.logo}>
                    <a href="/">
                        <img src={navImg} alt="Nađi Gajbu Logo" />
                    </a>
                </div>

                <ul className={styles.navigation}>
                    <li>
                        <button>Kupi</button>
                    </li>

                    <li>
                        <button>Iznajmi</button>
                    </li>

                    <li>
                        <a href="#">Stan na dan</a>
                    </li>

                    <li>
                        <a href="#">Novogradnja</a>
                    </li>

                    <li>
                        <a href="#">Agencije</a>
                    </li>
                </ul>

                <div className={styles.actions}>
                    <button className={styles.search}>
                        <img src={searchIcon} alt="Pretraži" />
                    </button>

                    <button className={styles["add-property"]}
                     onClick={() => navigate("/add-property")}>
                        <img src={addPropertyImg} alt="Postavi oglas" />
                        Postavi oglas
                        
                        </button>

                    {isLoggedIn ? (
                        <Link to="/profile">Nalog</Link>
                    ) : (
                        <Link to="/register">Registruj se</Link>
                    )}
                </div>

            </nav>
        </header>
    );
}

export default Navbar;