
import { useEffect, useMemo, useState } from "react";

import { getAgencies } from "../../api/agency";
import type { Agency } from "../../types/agency";

import AgencyCard from "../../components/agencies/AgencyCard";
import AgencySearch from "../../components/agencies/AgencySearch";
import AgencyFilters from "../../components/agencies/AgencyFilters";

import Navbar from "../../components/navigation/Navbar";
import { marketplaceNavbar } from "../../config/navbar/marketplaceNavbar";

import styles from "./AgenciesPage.module.css";

const AgenciesPage = () => {
    const [agencies, setAgencies] = useState<Agency[]>([]);
    const [search, setSearch] = useState("");
    const [city, setCity] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const cities = useMemo(() => {
        return Array.from(
            new Set(
                agencies
                    .map((agency) => agency.city)
                    .filter((city): city is string => Boolean(city))
            )
        ).sort((a, b) => a.localeCompare(b, "sr"));
    }, [agencies]);

    useEffect(() => {
        const timeout = window.setTimeout(async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getAgencies({
                    search,
                    city,
                });

                setAgencies(data.results ?? []);
            } catch (err) {
                console.error("Greška pri učitavanju agencija:", err);
                setError(
                    "Došlo je do greške prilikom učitavanja agencija."
                );
            } finally {
                setLoading(false);
            }
        }, 300);

        return () => window.clearTimeout(timeout);
    }, [search, city]);

    return (
        <>
            <Navbar
                introFinished={true}
                config={marketplaceNavbar}
            />

            <main className={styles.page}>
                <div className={styles.breadcrumb}>
                    Početna / Agencije
                </div>

                <section className={styles.intro}>
                    <h1>Agencije za nekretnine</h1>

                    <p>
                        Pronađi najpouzdanije i najbolje agencije za nekretnine
                        i kupi, prodaj ili iznajmi nekretninu bez stresa.
                    </p>

                    <div className={styles.controls}>
                        <AgencyFilters
                            city={city}
                            cities={cities}
                            onCityChange={setCity}
                        />

                        <AgencySearch
                            value={search}
                            onChange={setSearch}
                        />
                    </div>
                </section>

                <section className={styles.results}>
                    {loading ? (
                        <p className={styles.message}>
                            Učitavanje agencija...
                        </p>
                    ) : error ? (
                        <p className={styles.error}>{error}</p>
                    ) : agencies.length === 0 ? (
                        <p className={styles.message}>
                            Nema agencija koje odgovaraju zadatoj pretrazi.
                        </p>
                    ) : (
                        <div className={styles.grid}>
                            {agencies.map((agency) => (
                                <AgencyCard
                                    key={agency.id}
                                    agency={agency}
                                />
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </>
    );
};

export default AgenciesPage;
