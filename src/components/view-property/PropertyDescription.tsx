
import { TextAlignLeft } from "@phosphor-icons/react";
import DOMPurify from "dompurify";

import type { Property } from "../../types/property";
import styles from "./PropertyDescription.module.css";

type PropertyDescriptionProps = {
    property: Property;
};

export default function PropertyDescription({
    property,
}: PropertyDescriptionProps) {
    const description = property.description?.trim();

    if (!description) return null;

    const cleanDescription = DOMPurify.sanitize(description);

    return (
        <section className={styles.description}>
            <div className={styles.header}>
                <div className={styles.iconWrapper}>
                    <TextAlignLeft size={19} weight="regular" />
                </div>

                <div className={styles.heading}>
                    <h2 className={styles.title}>Opis stana</h2>
                    <span className={styles.subtitle}>
                        Detaljne informacije o nekretnini
                    </span>
                </div>
            </div>

            <div
                className={styles.content}
                dangerouslySetInnerHTML={{
                    __html: cleanDescription,
                }}
            />
        </section>
    );
}
