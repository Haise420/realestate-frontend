
import { useState } from "react";
import { Link } from "react-router-dom";
import type { MegaMenuConfig } from "../../../config/megamenu/megamenu.types";
import styles from "./MobileAccordion.module.css";

interface MobileAccordionProps {
    config: MegaMenuConfig;
    onNavigate: () => void;
}

export default function MobileAccordion({
    config,
    onNavigate,
}: MobileAccordionProps) {
    const [activeColumn, setActiveColumn] = useState<number | null>(null);

    return (
        <div className={styles.accordion}>
            {config.columns.map((column, index) => {
                const isOpen = activeColumn === index;

                return (
                    <section className={styles.section} key={column.title}>
                        <button
                            type="button"
                            className={styles.trigger}
                            onClick={() =>
                                setActiveColumn(isOpen ? null : index)
                            }
                            aria-expanded={isOpen}
                        >
                            <span>{column.title}</span>

                            <span
                                className={`${styles.chevron} ${
                                    isOpen ? styles.chevronOpen : ""
                                }`}
                            >
                                ⌄
                            </span>
                        </button>

                        {isOpen && (
                            <ul className={styles.list}>
                                {column.items.map((item) => (
                                    <li key={item.href}>
                                        <Link
                                            to={item.href}
                                            onClick={onNavigate}
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                );
            })}

            {config.footer && (
                <div className={styles.footer}>
                    <p>
                        {config.footer.text}{" "}
                        <strong>
                            {config.footer.highlightedText}
                        </strong>
                    </p>

                    <Link
                        to={config.footer.action.href}
                        onClick={onNavigate}
                    >
                        {config.footer.action.label}
                    </Link>
                </div>
            )}
        </div>
    );
}
