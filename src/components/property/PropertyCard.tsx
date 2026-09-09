import { Link } from "react-router-dom";

import PropertyImageSlider from "./PropertyImageSlider";
import CategoryBadge from "./CategoryBadge";
import FavoriteButton from "./FavoriteButton";
import PropertyPrice from "./PropertyPrice";
import PropertySpecs from "./PropertySpecs";
import PropertyFooter from "./PropertyFooter";
import PropertyLocation from "./PropertyLocation";

import styles from "./PropertyCard.module.css";

import type { Property } from "../../types/property";

type Props = {
    property: Property;
};

function PropertyCard({ property }: Props) {
    return (
        <div className={styles.card}>
            <Link
                to={`/property/${property.id}`}
                className={styles.cardLink}
            >
                <div className={styles.imageSection}>
                    <PropertyImageSlider property={property} />

                    <CategoryBadge label={property.badge_label} />
                </div>

                <div className={styles.content}>
                    <PropertyPrice property={property} />
                    <PropertyLocation property={property} />
                    <hr />
                    <PropertySpecs property={property} />
                    <PropertyFooter property={property} />
                </div>
            </Link>

            <FavoriteButton
                propertyId={property.id}
                initialFavorite={property.is_favorite}
            />
        </div>
    );
}

export default PropertyCard;