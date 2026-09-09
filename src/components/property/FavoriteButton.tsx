import { useState } from "react";

import { toggleFavorite } from "../../api/property";

import styles from "./FavoriteButton.module.css";

import heartFilled from "../../assets/icons/favorite-filled.svg";
import heartOutline from "../../assets/icons/favorite-outline.svg";

type Props = {
    propertyId: number;
    initialFavorite: boolean;
};

function FavoriteButton({
    propertyId,
    initialFavorite,
}: Props) {
    const [isFavorite, setIsFavorite] = useState(initialFavorite);
    const [loading, setLoading] = useState(false);

    const handleFavorite = async () => {
        if (loading) return;

        try {
            setLoading(true);

            const response = await toggleFavorite(propertyId);

            setIsFavorite(response.data.is_favorite);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            className={styles.button}
            onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleFavorite();
            }}
        >
            <img
                src={isFavorite ? heartFilled : heartOutline}
                alt="favorite"
            />
        </button>
    );
}

export default FavoriteButton;