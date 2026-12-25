
import {
    Building2,
    MapPin,
    List,
    ArrowLeft,
    BadgeCheck,
    Zap,
    Star,
} from "lucide-react";

import { Link } from "react-router-dom";
import type { Agency } from "../../types/agency";
import styles from "./AgencyCard.module.css";

interface AgencyCardProps {
    agency: Agency;
}

const AgencyCard = ({ agency }: AgencyCardProps) => {
    const location = [agency.city, agency.country]
        .filter(Boolean)
        .join(", ");

    return (
        <article className={styles.card}>
            <div className={styles.cover}>
                {agency.cover_image ? (
                    <img
                        src={agency.cover_image}
                        alt={`Naslovna fotografija agencije ${agency.title}`}
                        className={styles.coverImage}
                        loading="lazy"
                        decoding="async"
                    />
                ) : (
                    <div className={styles.coverPlaceholder} aria-hidden="true">
                        <Building2 size={42} strokeWidth={1.6} />
                    </div>
                )}
            </div>

            <div className={styles.logoWrapper}>
                {agency.logo ? (
                    <img
                        src={agency.logo}
                        alt={`Logo agencije ${agency.title}`}
                        className={styles.logo}
                        loading="lazy"
                        decoding="async"
                    />
                ) : (
                    <Building2 size={34} strokeWidth={1.6} aria-hidden="true" />
                )}
            </div>

            <div className={styles.content}>
                <div className={styles.heading}>
                    <div className={styles.titleRow}>
                        <h2>{agency.title}</h2>

                        <BadgeCheck
                            size={16}
                            className={styles.verified}
                            fill="currentColor"
                            aria-label="Verifikovana agencija"
                        />
                    </div>

                    {location && (
                        <p className={styles.location}>
                            <MapPin size={14} aria-hidden="true" />
                            {location}
                        </p>
                    )}
                </div>

                {agency.summary && (
                    <p className={styles.summary}>{agency.summary}</p>
                )}

                <div className={styles.info}>
                    <div className={styles.infoItem}>
                        <List size={16} aria-hidden="true" />
                        <span>{agency.properties_count} aktivnih oglasa</span>
                    </div>

                    {agency.rating != null && (
                        <div className={styles.infoItem}>
                            <Star size={16} className={styles.star} fill="currentColor" aria-hidden="true" />
                            <span>
                                <strong>{agency.rating.toFixed(1)}</strong>
                                {agency.reviews_count != null && ` (${agency.reviews_count} recenzija)`}
                            </span>
                        </div>
                    )}

                    {agency.response_time && (
                        <div className={styles.infoItem}>
                            <Zap size={16} aria-hidden="true" />
                            <span>Odgovara u roku {agency.response_time}</span>
                        </div>
                    )}
                </div>

                <Link
                    to={`/pretraga?agencija=${encodeURIComponent(agency.slug)}`}
                    className={styles.listingsButton}
                    aria-label={`Pogledajte oglase agencije ${agency.title}`}
                >
                    Pogledaj oglase
                    <ArrowLeft size={16} aria-hidden="true" />
                </Link>
            </div>
        </article>
    );
};

export default AgencyCard;
