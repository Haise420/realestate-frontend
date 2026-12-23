
import type { Property } from "../../types/property";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import styles from "./PropertyActions.module.css";

type PropertyActionsProps = {
    property: Property;
};

export default function PropertyActions({
    property,
}: PropertyActionsProps) {
    const { user, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const isOwner = property.owner === user?.id;

    const handleContact = () => {
        if (!isAuthenticated) {
            navigate("/login");
            return;
        }

        if (isOwner) return;

        // Ovde povezujemo postojeće kreiranje razgovora.
    };

    if (isOwner) {
        return null;
    }

    return (
        <div className={styles.actions}>
            <button
                type="button"
                onClick={handleContact}
            >
                Pošalji poruku
            </button>

            <button
                type="button"
                disabled={!isAuthenticated || !property.client?.cell_phone}
                onClick={() => {
                    if (!isAuthenticated) {
                        navigate("/login");
                        return;
                    }

                    const phone = property.client?.cell_phone;

                    if (phone) {
                        window.location.href = `tel:${phone}`;
                    }
                }}
            >
                Pozovi
            </button>
        </div>
    );
}
