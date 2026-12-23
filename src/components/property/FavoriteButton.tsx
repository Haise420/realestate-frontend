
import { useState } from "react";

import { toggleFavorite } from "../../api/property";

import styles from "./FavoriteButton.module.css";

import heartFilled from "../../assets/icons/favorite-filled.svg";
import heartOutline from "../../assets/icons/favorite-outline.svg";

type Props = {
    propertyId: number;
    initialFavorite: boolean;
    disabled?: boolean;
};

function FavoriteButton({
    propertyId,
    initialFavorite,
    disabled = false,
}: Props) {
    const [isFavorite, setIsFavorite] = useState(initialFavorite);
    const [loading, setLoading] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);

    const handleFavorite = async () => {
        if (loading || disabled) return;

        try {
            setLoading(true);

            const response = await toggleFavorite(propertyId);
            const newFavoriteState = response.data.is_favorite;

            setIsFavorite(newFavoriteState);

            if (newFavoriteState) {
                setIsAnimating(false);

                requestAnimationFrame(() => {
                    setIsAnimating(true);
                });
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            type="button"
            className={styles.button}
            onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();

                handleFavorite();
            }}
            disabled={disabled || loading}
            aria-label={
                isFavorite
                    ? "Ukloni iz omiljenih"
                    : "Dodaj u omiljene"
            }
            aria-pressed={isFavorite}
        >
            <span
    className={`${styles.iconWrapper} ${
        isAnimating ? styles.animate : ""
    }`}
>
    <span className={styles.glow} />

    <img
        className={styles.heart}
        src={isFavorite ? heartFilled : heartOutline}
        alt="favorite"
    />

    <span className={styles.sparkles} aria-hidden="true">
    {Array.from({ length: 8 }, (_, index) => (
        <span
            key={index}
            className={styles.sparkle}
            style={{
                "--angle": `${index * 45}deg`,
                "--delay": `${index * 20}ms`,
            } as React.CSSProperties}
        />
    ))}
</span>
</span>
        </button>
    );
}

export default FavoriteButton;
