import styles from "./MegaMenu.module.css";
import { Link } from "react-router-dom";
import type { MegaMenuConfig } from "../../config/megamenu/megamenu.types";
import addPropertyIcon from "../../assets/images/add-property.png";
interface MegaMenuProps {
    config: MegaMenuConfig;
}
function MegaMenu({ config }: MegaMenuProps) {
    return (
        <div
            className={`${styles.megaMenu} ${
                config.theme === "light"
                    ? styles.light
                    : styles.dark
            }`}
        >
            <div className={styles.content}>

                <div className={styles.columns}>
                    {config.columns.map((column) => (
                        <div 
                            key={column.title}
                            className={styles.column}
                        >
                            <h3 className={styles.title}>
                                {column.title}
                            </h3>

                            <ul className={styles.list}>
                                {column.items.map((item) => (
                                    <li key={item.label}>
                                        <Link
                                            to={item.href}
                                            className={styles.link}
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>


                {config.footer && (
                    <div className={styles.footer}>

                        <div className={styles.footerText}>
                            <span>
                                {config.footer.text}
                            </span>

                            <strong>
                                {config.footer.highlightedText}
                            </strong>
                        </div>


                        <div className={styles.actions}>
                            <Link
                                to={config.footer.action.href}
                                className={styles.action}
                            >
                               
                                {config.footer.action.label}
                            </Link>


                            <Link
                                to={config.footer.button.href}
                                className={styles.button}
                            >
                                 <img src={addPropertyIcon} alt="Add Property Icon" />
                                {config.footer.button.label}
                            </Link>
                        </div>

                    </div>
                )}

            </div>
        </div>
    );
}

export default MegaMenu;