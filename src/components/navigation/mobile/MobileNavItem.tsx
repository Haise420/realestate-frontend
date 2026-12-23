
import { Link } from "react-router-dom";
import { useState } from "react";
import type { NavbarItem } from "../../../config/navbar/navbar.types";
import MobileAccordion from "./MobileAccordion";
import styles from "./MobileNavItem.module.css";

interface MobileNavItemProps {
    item: NavbarItem;
    onNavigate: () => void;
}

export default function MobileNavItem({
    item,
    onNavigate,
}: MobileNavItemProps) {
    const [isOpen, setIsOpen] = useState(false);

    if (!item.megaMenu) {
        return (
            <div className={styles.item}>
                <Link
                    to={item.href ?? "/"}
                    className={styles.link}
                    onClick={onNavigate}
                >
                    {item.label}
                </Link>
            </div>
        );
    }

    return (
        <div className={styles.item}>
            <button
                type="button"
                className={styles.trigger}
                onClick={() => setIsOpen((prev) => !prev)}
                aria-expanded={isOpen}
            >
                <span>{item.label}</span>

                <span
                    className={`${styles.chevron} ${
                        isOpen ? styles.open : ""
                    }`}
                >
                    ⌄
                </span>
            </button>

            {isOpen && (
                <MobileAccordion
                    config={item.megaMenu}
                    onNavigate={onNavigate}
                />
            )}
        </div>
    );
}
