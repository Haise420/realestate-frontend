import type { Property } from "../../types/property";

import styles from "./PropertyActions.module.css";

type PropertyActionsProps = {
  property: Property;
};

export default function PropertyActions({
  property,
}: PropertyActionsProps) {
  return (
    <div className={styles.actions}>
      <button type="button">
        Pošalji mail
      </button>

      <button type="button">
        Pozovi
      </button>
    </div>
  );
}