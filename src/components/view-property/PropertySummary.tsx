import type { Property } from "../../types/property";

import { formatPrice } from "../../utils/formatPrice";

import styles from "./PropertySummary.module.css";

type PropertySummaryProps = {
  property: Property;
};

export default function PropertySummary({
  property,
}: PropertySummaryProps) {
  return (
    <div className={styles.summary}>
      <div className={styles.header}>

        <h1 className={styles.title}>
          {property.title}
        </h1>

      

      <div className={styles.price}>
        <div className={styles.priceWrap}>
          <span className={styles.priceValue}>
            {formatPrice(property.price)} €
          </span>

          {property.price_per_square !== null && (
            <span className={styles.pricePerSquare}>
              {formatPrice(property.price_per_square)} € / m²
            </span>
          )}
        </div>
      </div>
    </div>
  

      <div className={styles.details}>
        <div>
          <span>Broj soba</span>
          <strong>{property.rooms ?? "-"}</strong>
        </div>

        <div>
          <span>Površina</span>
          <strong>
            {property.area !== null ? `${property.area} m²` : "-"}
          </strong>
        </div>

        <div>
          <span>Sprat</span>
          <strong>{property.floor ?? "-"}</strong>
        </div>
      </div>
    </div>
  );
}