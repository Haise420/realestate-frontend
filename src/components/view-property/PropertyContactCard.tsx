import type { Property } from "../../types/property";

import styles from "./PropertyContactCard.module.css";

type PropertyContactCardProps = {
  property: Property;
};

export default function PropertyContactCard({
  property,
}: PropertyContactCardProps) {
  const client = property.client;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.avatar}>
          {client.client_type.charAt(0).toUpperCase()}
        </div>

        <div className={styles.info}>
          <span className={styles.label}>Oglas postavio</span>
          <strong>{client.client_type}</strong>
        </div>
      </div>

      <div className={styles.actions}>
        <button type="button">
          Pošalji mail
        </button>

        <button type="button">
          Pozovi
        </button>
      </div>
    </div>
  );
}