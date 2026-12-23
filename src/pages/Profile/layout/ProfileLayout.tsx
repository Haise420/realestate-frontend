import type { ReactNode } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import logo from "../../../assets/images/nav-logo.png";
import navMail from "../../../assets/images/mail-nav.png";
import navSettings from "../../../assets/images/settings-nav.png";
import navHelp from "../../../assets/images/help-nav.png";
import navPayment from "../../../assets/images/payment-nav.png";
import navUser from "../../../assets/images/user-nav.png";
import navHome from "../../../assets/images/home-nav.png";
import navMeetings from "../../../assets/images/meetings-nav.png";
import { useState, useEffect, useRef } from "react";
import styles from "./ProfileLayout.module.css";
import {
    UserRound,
    House,
    Settings,
    LogOut,
    Mail,
    Plus
} from "lucide-react";

type ProfileLayoutProps = {
    children: ReactNode;
    fullName: string;
    initials: string;
    activeItem?: string; // zadržano radi kompatibilnosti sa postojećim ProfilePage
};

const menuItems = [
    { label: "Moj profil", to: "/moj-nalog", icon: navUser },
    { label: "Moji oglasi", to: "/moje-nekretnine", icon: navHome },
    { label: "Poruke", to: "/poruke", icon: navMail },
    { label: "Obilasci", to: "/moji-sastanci", icon: navMeetings },
    { label: "Plaćanja", to: "/placanja", icon: navPayment },
    
];

const secondaryItems = [
    { label: "Podrška", to: "/podrska", icon: navHelp },
    { label: "Podešavanja", to: "/podesavanja", icon: navSettings },
];

export default function ProfileLayout({ children, fullName, initials }: ProfileLayoutProps) {
    const navigate = useNavigate();
    const { logout } = useAuth();
    const handleLogout = () => {
        logout();
        navigate("/", { replace: true });
    };
    const [accountMenuOpen, setAccountMenuOpen] = useState(false);
    const accountMenuRef = useRef<HTMLDivElement>(null);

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

    return (
        <div className={styles.dashboard}>
            <aside className={styles.sidebar}>
                <div className={styles.sidebarTop}>
                    <Link to="/" className={styles.logoLink}>
                        <img alt="Nađi Gajbu" className={styles.logo} src={logo} />
                    </Link>
                </div>

                <nav className={styles.sideNav} aria-label="Navigacija profila">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.to === "/moj-nalog"}
                            className={({ isActive }) =>
                                `${styles.navItem} ${isActive ? styles.navItemActive : ""}`
                            }
                        >
                            <span className={styles.navIcon}>
                                <img src={item.icon} alt="" />
                            </span>
                            {item.label}
                        </NavLink>
                    ))}

                    <div className={styles.navDivider} />

                    {secondaryItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) =>
                                `${styles.navItem} ${isActive ? styles.navItemActive : ""}`
                            }
                        >
                            <span className={styles.navIcon}>
                                <img src={item.icon} alt="" />
                            </span>
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div className={styles.sidebarHelp}>
                    <strong>Trebate pomoć?</strong>
                    <p>Naš tim je tu za vas.</p>
                    <Link to="/podrska" className={styles.helpContact}>
                        Kontaktirajte nas
                    </Link>
                </div>
            </aside>

            <main className={styles.main}>
                <header className={styles.topbar}>
                    <label className={styles.searchBox}>
                        <span aria-hidden="true">⌕</span>
                        <input type="search" placeholder="Pretražite oglase" aria-label="Pretražite oglase" />
                    </label>

                    <div className={styles.topbarActions}>
                        <button type="button" className={styles.newListingButton} onClick={() => navigate("/dodaj-nekretninu")}>
                            <Plus />
                            <span>Novi oglas</span>
                        </button>
                        <button type="button" className={styles.messagesButton} aria-label="Poruke" onClick={() => navigate("/poruke")}>
                            <Mail />
                        </button>
                        <div className={styles.accountMenuWrapper} ref={accountMenuRef}>
                            <button
                                type="button"
                                className={styles.accountButton}
                                onClick={() => setAccountMenuOpen((prev) => !prev)}
                                aria-expanded={accountMenuOpen}
                                aria-haspopup="true"
                            >
                                <span className={styles.smallAvatar}>{initials}</span>
                                <span>{fullName}</span>
                                <span
                                    className={`${styles.accountCaret} ${
                                        accountMenuOpen ? styles.accountCaretOpen : ""
                                    }`}
                                    aria-hidden="true"
                                >
                                    ⌄
                                </span>
                            </button>

                                {accountMenuOpen && (
                                    <div className={styles.accountDropdown}>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                navigate("/moj-nalog");
                                                setAccountMenuOpen(false);
                                            }}
                                        >
                                            <UserRound  />
                                            Moj profil
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                navigate("/");
                                                setAccountMenuOpen(false);
                                            }}
                                        >
                                            <House />
                                            Početna
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                navigate("/podesavanja");
                                                setAccountMenuOpen(false);
                                            }}
                                        >
                                            <Settings />
                                            Podešavanja
                                        </button>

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
                    </div>
                </header>
                {children}
            </main>
        </div>
    );
}
