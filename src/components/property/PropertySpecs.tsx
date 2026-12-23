import type { Property } from "../../types/property";
import { getPropertySpecs } from "./property.utils";
import styles from "./PropertySpecs.module.css";
import { Fragment } from "react";

type Props = {
    property: Property;
};

function PropertySpecs({ property }: Props) {
    const limit =
        ["stan_na_dan", "agricultural_land", "construction_land"].includes(
            property.type
        )
            ? 2
            : 3;

    const specs = getPropertySpecs(property).slice(0, limit);

    return (
        <div className={styles.specs}>
            {specs.map((spec, index) => (
                <Fragment key={spec}>
                    <span
                        className={index === 1 ? styles.area : ""}
                    >
                        {spec}
                    </span>

                    {index < specs.length - 1 && (
                        <div className={styles.divider}></div>
                    )}
                </Fragment>
            ))}
        </div>
    );
}

export default PropertySpecs;