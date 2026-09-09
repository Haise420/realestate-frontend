import type { Property } from "../../types/property";
import styles from "./PropertyLocation.module.css";
import locationIcon from "../../assets/images/location-icon-card.png";
import { formatLocationName } from "../../utils/formatText";

type Props = {
    property: Property;
};

function PropertyLocation({ property }: Props) {
    return (
        <div className={styles.location}>
            <span>
                <img src={locationIcon} alt="Location Icon" />
            </span>

             <p>
                {formatLocationName(property.city)}, {property.address}
            </p>
        </div>
    );
}

export default PropertyLocation;