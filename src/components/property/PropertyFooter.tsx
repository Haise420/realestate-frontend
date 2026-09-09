import type { Property } from "../../types/property";
import {
    getPropertyStatus,
    getClientType,
} from "./property.utils";
import styles from "./PropertyFooter.module.css";

import registeredIcon from "../../assets/images/registered-icon.png";
import moveInIcon from "../../assets/images/move-in-icon.png";
import userIcon from "../../assets/images/user-icon.png";
import agencyIcon from "../../assets/images/agency-icon.png";
import verifiedIcon from "../../assets/images/verified-icon.png";

type Props = {
    property: Property;
};

function PropertyFooter({ property }: Props) {
    const status = getPropertyStatus(property);
    const clientType = getClientType(property);

    const isAgency = clientType === "Agencija";

    return (
        <div className={styles.footer}>
            <div className={styles.status}>
                <img
                    src={
                        status.icon === "registered"
                            ? registeredIcon
                            : moveInIcon
                    }
                    alt="Status Icon"
                />

                <span>
                    {status.label}
                </span>
            </div>


            <div className={styles.client}>
                <img
                    src={isAgency ? agencyIcon : userIcon}
                    alt="Client Icon"
                />

                <span>
                    {clientType}
                </span>

                {isAgency && (
                    <img
                        src={verifiedIcon}
                        alt="Verified Icon"
                    />
                )}
            </div>
        </div>
    );
}

export default PropertyFooter;