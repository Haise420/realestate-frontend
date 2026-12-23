
import { useEffect } from "react";
import { Link } from "react-router-dom";

import type { NavbarConfig } from "../../../config/navbar/navbar.types";

import MobileNavItem from "./MobileNavItem";
import styles from "./MobileMenu.module.css";

interface MobileMenuProps {
    isOpen: boolean;
    config: NavbarConfig;
    isAuthenticated: boolean;
    fullName: string;
    onClose: () => void;
    onLogout: () => void;
}

export default function MobileMenu({
    isOpen,
    config,
    isAuthenticated,
    fullName,
    onClose,
    onLogout,
}: MobileMenuProps) {
    useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
            onClose();
        }
    };

    document.body.style.overflow = "hidden";

    document.addEventListener("keydown", handleKeyDown);

    return () => {
        document.body.style.overflow = previousOverflow;
        document.removeEventListener("keydown", handleKeyDown);
    };
}, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            className={styles.overlay}
            onClick={onClose}
        >
            <aside
                className={styles.drawer}
                onClick={(event) => event.stopPropagation()}
                aria-label="Mobilna navigacija"
            >
                <div className={styles.header}>
                    <strong>MENI</strong>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Zatvori meni"
                    >
                        ✕
                    </button>
                </div>

                <nav className={styles.navigation}>
                    {config.items.map((item) => (
                        <MobileNavItem
                            key={item.label}
                            item={item}
                            onNavigate={onClose}
                        />
                    ))}
                </nav>

                <div className={styles.actions}>
                    <Link
                        to={config.cta?.href ?? "/dodaj-nekretninu"}
                        className={styles.cta}
                        onClick={onClose}
                    >
                        ✧ {config.cta?.label ?? "Postavi oglas"}
                    </Link>

                    {isAuthenticated ? (
                        <>
                            <Link
                                to="/moj-nalog"
                                onClick={onClose}
                            >
                                {fullName || "Moj profil"}
                            </Link>

                            <button
                                type="button"
                                onClick={onLogout}
                            >
                                Odjavi se
                            </button>
                        </>
                    ) : (
                        <Link
                            to="/prijava"
                            onClick={onClose}
                        >
                            Prijavi se
                        </Link>
                    )}
                </div>
            </aside>
        </div>
    );
}
