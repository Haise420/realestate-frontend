
import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    
    House,
    Settings,
    LogOut,
    UserRound,
} from "lucide-react";
import styles from "./Navbar.module.css";
import MobileMenu from "./mobile/MobileMenu";
import navImg from "../../assets/images/nav-logo.png";
import addPropertyImg from "../../assets/images/add-property.png";


import { useAuth } from "../../context/AuthContext";

import type { NavbarConfig } from "../../config/navbar/navbar.types";
import type { MegaMenuConfig } from "../../config/megamenu/megamenu.types";

import NavItem from "./NavItem";
import MegaMenu from "./MegaMenu";

type NavbarProps = {
    introFinished: boolean;
    config: NavbarConfig;
};

function Navbar({ introFinished, config }: NavbarProps) {
    const navigate = useNavigate();

    const { isAuthenticated, logout, user } = useAuth();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    // Account dropdown
    const [accountMenuOpen, setAccountMenuOpen] = useState(false);
    const accountMenuRef = useRef<HTMLDivElement>(null);

    // Mega menu
    const [activeMegaMenu, setActiveMegaMenu] =
        useState<MegaMenuConfig | null>(null);

    const [, setIsMenuZoneHovered] = useState(false);

    const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const handleAddProperty = () => {
    const accessToken = localStorage.getItem("access");

    if (!accessToken) {
            navigate("/prijava", {
                state: {
                    from: "/dodaj-nekretninu",
                },
            });
            return;
        }

        navigate("/dodaj-nekretninu");
    };

    // User information
    const fullName = user
        ? `${user.first_name ?? ""}`.trim()
        : "Korisnik";

    const initials =
        fullName !== "Korisnik"
            ? fullName
                  .split(/\s+/)
                  .filter(Boolean)
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase()
            : "K";


    // Logout handler
    const handleLogout = () => {
        logout();
        setAccountMenuOpen(false);
        navigate("/", { replace: true });
    };

    // Close account dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                accountMenuRef.current &&
                !accountMenuRef.current.contains(event.target as Node)
            ) {
                setAccountMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // Close account dropdown with Escape
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setAccountMenuOpen(false);
                setActiveMegaMenu(null);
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
                {/* Logo */}
                <div className={styles.logo}>
                    <Link to="/">
                        <img src={navImg} alt="Nađi Gajbu Logo" />
                    </Link>
                </div>

                {/* Main navigation */}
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
                        {config.items.map((item) => (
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

                {/* Right actions */}
                <div className={styles.actions}>
                    {/* Search */}
                    

                    <button
                        type="button"
                        className={styles.mobileMenuButton}
                        onClick={() => setMobileMenuOpen(true)}
                        aria-label="Otvori meni"
                        aria-expanded={mobileMenuOpen}
                    >
                        ☰
                    </button>

                    {/* Add property */}
                    <button
                        type="button"
                        className={styles["add-property"]}
                        onClick={handleAddProperty}
                    >
                        <img src={addPropertyImg} alt="Postavi oglas" />
                        Postavi oglas
                    </button>

                    {/* Authenticated user */}
                    {isAuthenticated ? (
                        <div
                            className={styles.accountMenuWrapper}
                            ref={accountMenuRef}
                        >
                            <button
                                type="button"
                                className={styles.accountButton}
                                onClick={() =>
                                    setAccountMenuOpen((prev) => !prev)
                                }
                                aria-expanded={accountMenuOpen}
                                aria-haspopup="true"
                            >
                                <span className={styles.smallAvatar}>
                                    {initials}
                                </span>

                                <span className={styles.accountName}>
                                    {fullName}
                                </span>

                                <span
                                    className={
                                        accountMenuOpen
                                            ? styles.accountCaretOpen
                                            : styles.accountCaret
                                    }
                                    aria-hidden="true"
                                >
                                    ⌄
                                </span>
                            </button>

                            {accountMenuOpen && (
                                <div className={styles.accountDropdown}>
                                    <Link
                                        to="/moj-nalog"
                                        onClick={() =>
                                            setAccountMenuOpen(false)
                                        }
                                    >
                                       <UserRound />
                                        Moj profil
                                    </Link>

                                    <Link
                                        to="/"
                                        onClick={() =>
                                            setAccountMenuOpen(false)
                                        }
                                    >
                                        <House />
                                        Početna
                                    </Link>

                                    <Link
                                        to="/podesavanja"
                                        onClick={() =>
                                            setAccountMenuOpen(false)
                                        }
                                    >
                                        <Settings />
                                        Podešavanja
                                    </Link>

                                    <div className={styles.dropdownDivider} />

                                    <button
                                        type="button"
                                        className={styles.logoutItem}
                                        onClick={handleLogout}
                                    >
                                        <LogOut />
                                        Odjavi se
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <Link to="/prijava">Prijavi se</Link>
                    )}
                </div>
            </nav>

            <MobileMenu
                isOpen={mobileMenuOpen}
                config={config}
                isAuthenticated={isAuthenticated}
                fullName={fullName}
                onClose={() => setMobileMenuOpen(false)}
                onLogout={handleLogout}
            />
        </header>
    );
}

export default Navbar;
