
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getAgencies } from "../../api/agency";
import type { Agency } from "../../types/agency";

import styles from "./FeaturedAgencies.module.css";

const FeaturedAgencies = () => {
    const [agencies, setAgencies] = useState<Agency[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAgencies = async () => {
            try {
                const data = await getAgencies({
                    search: "",
                    city: "",
                });

                setAgencies(data.results?.slice(0, 12) ?? []);
            } catch (error) {
                console.error(
                    "Greška pri učitavanju istaknutih agencija:",
                    error
                );
            } finally {
                setLoading(false);
            }
        };

        fetchAgencies();
    }, []);

    if (loading || agencies.length === 0) {
        return null;
    }

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>
                    Istaknute agencije
                </h2>

                <div className={styles.grid}>
                    {agencies.map((agency) => (
                        <Link
                            key={agency.id}
                            to={`/agencije/${agency.slug}`}
                            className={styles.card}
                        >
                            <div className={styles.logoWrapper}>
                                {agency.logo ? (
                                    <img
                                        src={agency.logo}
                                        alt={`${agency.title} logo`}
                                        className={styles.logo}
                                        loading="lazy"
                                    />
                                ) : (
                                    <div className={styles.logoPlaceholder}>
                                        {agency.title.charAt(0).toUpperCase()}
                                    </div>
                                )}
                            </div>

                            <span className={styles.name}>
                                {agency.title}
                            </span>

                            <span className={styles.city}>
                                {agency.city || "Srbija"}
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedAgencies;
