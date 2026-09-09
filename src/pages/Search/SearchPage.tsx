import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../../components/navigation/Navbar";
import PropertyCard from "../../components/property/PropertyCard";

import { getProperties } from "../../api/property";
import type { Property } from "../../types/property";

import styles from "./SearchPage.module.css";
import { marketplaceNavbar } from "../../config/navbar/marketplaceNavbar";

function SearchPage() {
    const [properties, setProperties] = useState<Property[]>([]);
    const [searchParams] = useSearchParams();

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const city = searchParams.get("city");
                const category = searchParams.get("category");
                const maxPrice = searchParams.get("max_price");
                const res = await getProperties({
                    city,
                    category,
                    max_price: maxPrice,
                });
                console.log(res.data);
                setProperties(res.data.results);
                console.log("STATE:", res.data);
            } catch (error) {
                console.error("Greška pri učitavanju nekretnina:", error);
            }
        };

        fetchProperties();
    }, [searchParams]);

    return (
        <>
            <Navbar introFinished={true} config={marketplaceNavbar} />

            <main className={styles.page}>

                <section className={styles.filters}>
                    {/* SearchFilters ide ovde */}
                </section>

                <section className={styles.toolbar}>

                    <h2>
                        Pronađeno {properties.length} nekretnina
                    </h2>

                </section>

                <section className={styles.properties}>

                    {properties.length > 0 ? (
                        properties.map((property) => (
                            <PropertyCard
                                key={property.id}
                                property={property}
                            />
                        ))
                    ) : (
                        <div className={styles.empty}>
                            Nema pronađenih nekretnina.
                        </div>
                    )}

                </section>

            </main>
        </>
    );
}

export default SearchPage;