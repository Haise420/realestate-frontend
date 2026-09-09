import type { Property } from "../../types/property";
import { formatPrice } from "../../utils/formatPrice";
import { getPriceSuffix } from "../../utils/getPriceSuffix";
import styles from "./PropertyPrice.module.css";

type Props = {
    property: Property;
};

function PropertyPrice({ property }: Props) {
    return (
        <div className={styles.price}>
            <span>
                {formatPrice(property.price)} €
            </span>

            {getPriceSuffix(property.listing_type) && (
                <small>
                    {getPriceSuffix(property.listing_type)}
                </small>
            )}
        </div>
    );
}

export default PropertyPrice;