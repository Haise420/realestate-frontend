
import { Link } from "react-router-dom";
import type { Property } from "../../types/property";
import styles from "./PropertyBreadcrumbs.module.css";

type PropertyBreadcrumbsProps = {
    property: Property;
};

export default function PropertyBreadcrumbs({ property }: PropertyBreadcrumbsProps) {
    const category = property.category_name;
    const city = property.city;

    return (
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <ol>
                <li>
                    <Link to="/">Početna</Link>
                </li>

                <li>
                    <Link to="/pretraga">{category}</Link>
                </li>

                {city && (
                    <li>
                        <Link to={`/pretraga?grad=${encodeURIComponent(city)}`}>
                            {city}
                        </Link>
                    </li>
                )}

                <li aria-current="page">
                    <span>{property.title}</span>
                </li>
            </ol>
        </nav>
    );
}
