import type { Property } from "../../types/property";

import styles from "./PropertyDetails.module.css";


type PropertyDetailsProps = {
  property: Property;
};


export default function PropertyDetails({
  property,
}: PropertyDetailsProps) {
  return (
    <div className={styles.details}>
      <section className={styles.section}>
        <h2>O nekretnini</h2>

        <ul>
          <li>{property.category_name}</li>

          {property.technical_equipment.length > 0 && (
            <li>
              Tehnička opremljenost:{" "}
              {property.technical_equipment.join(", ")}
            </li>
          )}

          {property.additional_furnishing.length > 0 && (
            <li>
              Opremljenost:{" "}
              {property.additional_furnishing.join(", ")}
            </li>
          )}

          <li>
            {property.registered
              ? "Uknjiženo"
              : "Nije uknjiženo"}
          </li>
        </ul>
      </section>
    </div>
  );
}