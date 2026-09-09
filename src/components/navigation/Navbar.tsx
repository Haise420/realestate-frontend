import { useState, useRef, useEffect } from "react";
import styles from "./Navbar.module.css";
import navImg from "../../assets/images/nav-logo.png";
import addPropertyImg from "../../assets/images/add-property.png";
import searchIcon from "../../assets/images/search-icon.png";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import type { NavbarConfig } from "../../config/navbar/navbar.types";
import NavItem from "./NavItem";
import MegaMenu from "./MegaMenu";
import type { MegaMenuConfig } from "../../config/megamenu/megamenu.types";


type NavbarProps = {
    introFinished: boolean;
    config: NavbarConfig;
};

function Navbar({ introFinished, config }: NavbarProps) {

    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();
    const [activeMegaMenu, setActiveMegaMenu] =
    useState<MegaMenuConfig | null>(null);
    const [, setIsMenuZoneHovered] =
        useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const searchRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const handleSearchClick = () => {
        if (!searchOpen) {
            setSearchOpen(true);
            return;
        }

        const query = searchQuery.trim();

        if (!query) return;

        navigate(`/search?q=${encodeURIComponent(query)}`);
            };
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        if (searchOpen) {
            inputRef.current?.focus();
        }
    }, [searchOpen]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                searchRef.current &&
                !searchRef.current.contains(event.target as Node)
            ) {
                setSearchOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);


    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setSearchOpen(false);
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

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

                <div
                    className={styles.megaMenuZone}
                    onMouseEnter={() => {
                        if (closeTimer.current) {
                            clearTimeout(closeTimer.current);
                        }

                        setIsMenuZoneHovered(true);
                    }}

                    onMouseLeave={() => {
                        setIsMenuZoneHovered(false);

                        closeTimer.current = setTimeout(() => {
                            setActiveMegaMenu(null);
                        }, 400);
                    }}
                >
                    <ul className={styles.navigation}>

                        {config.items.map(item => (
                            <NavItem
                                key={item.label}
                                item={item}
                                onHover={setActiveMegaMenu}
                                isActive={activeMegaMenu === item.megaMenu}
                            />
                        ))}

                    </ul>


                    {activeMegaMenu && (
                        <div className={styles.dropdown}>
                            <MegaMenu config={activeMegaMenu} />
                        </div>
                    )}

                </div>

                <div className={styles.actions}>
                    <div
                        ref={searchRef}
                        className={`${styles.search} ${
                            searchOpen ? styles.searchOpen : ""
                        }`}
                    >
                        <input
                            ref={inputRef}
                            type="text"
                            placeholder="Pretraži..."
                            className={styles.searchInput}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />

                        <button
                            type="button"
                            className={styles.searchButton}
                            onClick={handleSearchClick}
                        >
                            <img src={searchIcon} alt="Pretraži" />
                        </button>
                    </div>

                    <button className={styles["add-property"]}
                     onClick={() => navigate("/add-property")}>
                        <img src={addPropertyImg} alt="Postavi oglas" />
                        Postavi oglas
                        
                        </button>

                {isAuthenticated ? (
                    <Link to="/profile">Nalog</Link>
                ) : (
                    <Link to="/login">Prijavi se</Link>
                )}
                </div>

                


            </nav>


        </header>
    );
}

export default Navbar;