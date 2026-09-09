import { Link } from "react-router-dom";
import styles from "./NavItem.module.css";

import type { NavbarItem } from "../../config/navbar/navbar.types";
import type { MegaMenuConfig } from "../../config/megamenu/megamenu.types";

import ChevronDown from "../../assets/icons/ChevronDown";

type NavItemProps = {
    item: NavbarItem;
    onHover: (menu: MegaMenuConfig | null) => void;
    isActive: boolean;
};

function NavItem({ item, onHover, isActive }: NavItemProps) {
    const hasMegaMenu = Boolean(item.megaMenu);

    return (
        <li
            className={styles.item}
            onMouseEnter={() => onHover(item.megaMenu ?? null)}
        >
            {item.href ? (
                <Link
                    to={item.href}
                    className={styles.link}
                >
                    <span>{item.label}</span>

                    {hasMegaMenu && (
                        <ChevronDown
                            className={`${styles.chevron} ${
                                isActive ? styles.open : ""
                            }`}
                        />
                    )}
                </Link>
            ) : (
                <button
                    className={styles.link}
                    type="button"
                >
                    <span>{item.label}</span>

                    {hasMegaMenu && (
                        <ChevronDown
                            className={`${styles.chevron} ${
                                isActive ? styles.open : ""
                            }`}
                        />
                    )}
                </button>
            )}
        </li>
    );
}

export default NavItem;