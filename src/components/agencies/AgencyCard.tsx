
import {
    Building2,
    MapPin,
    List,
    ArrowLeft,
    BadgeCheck,
    Zap,
    Star,
} from "lucide-react";

import type { Agency } from "../../types/agency";
import styles from "./AgencyCard.module.css";

interface AgencyCardProps {
    agency: Agency;
}

const AgencyCard = ({ agency }: AgencyCardProps) => {
    const location = [agency.city, agency.country]
        .filter(Boolean)
        .join(", ");

    const handleViewListings = () => {
        window.location.href = `/pretraga?agencija=${agency.slug}`;
    };

    return (
        <article className={styles.card}>
            <div className={styles.cover}>
                {agency.cover_image ? (
                    <img
                        src={agency.cover_image}
                        alt={agency.title}
                        className={styles.coverImage}
                    />
                ) : (
                    <div className={styles.coverPlaceholder}>
                        <Building2 size={42} strokeWidth={1.6} />
                    </div>
                )}
            </div>

            <div className={styles.logoWrapper}>
                {agency.logo ? (
                    <img
                        src={agency.logo}
                        alt={`${agency.title} logo`}
                        className={styles.logo}
                    />
                ) : (
                    <Building2 size={34} strokeWidth={1.6} />
                )}
            </div>

            <div className={styles.content}>
                <div className={styles.heading}>
                    <div className={styles.titleRow}>
                        <h3>{agency.title}</h3>

                        <BadgeCheck
                            size={16}
                            className={styles.verified}
                            fill="currentColor"
                        />
                    </div>

                    {location && (
                        <p className={styles.location}>
                            <MapPin size={14} />
                            {location}
                        </p>
                    )}
                </div>

                {agency.summary && (
                    <p className={styles.summary}>{agency.summary}</p>
                )}

                <div className={styles.info}>
                    <div className={styles.infoItem}>
                        <List size={16} />
                        <span>{agency.properties_count} aktivnih oglasa</span>
                    </div>

                    {agency.rating != null && (
                        <div className={styles.infoItem}>
                            <Star size={16} className={styles.star} fill="currentColor" />
                            <span>
                                <strong>{agency.rating.toFixed(1)}</strong>
                                {agency.reviews_count != null &&
                                    ` (${agency.reviews_count} recenzija)`}
                            </span>
                        </div>
                    )}

                    {agency.response_time && (
                        <div className={styles.infoItem}>
                            <Zap size={16} />
                            <span>Odgovara u roku {agency.response_time}</span>
                        </div>
                    )}
                </div>

                <button
                    type="button"
                    onClick={handleViewListings}
                    className={styles.listingsButton}
                >
                    Pogledaj oglase
                    <ArrowLeft size={16} />
                </button>
            </div>
        </article>
    );
};

export default AgencyCard;
