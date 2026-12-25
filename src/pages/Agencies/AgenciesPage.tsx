
import { useEffect, useMemo, useState } from "react";

import { getAgencies } from "../../api/agency";
import type { Agency } from "../../types/agency";

import AgencyCard from "../../components/agencies/AgencyCard";
import AgencySearch from "../../components/agencies/AgencySearch";
import AgencyFilters from "../../components/agencies/AgencyFilters";
import Navbar from "../../components/navigation/Navbar";
import SEO from "../../components/seo/SEO";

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

                const data = await getAgencies({ search, city });
                setAgencies(data.results ?? []);
            } catch (err) {
                console.error("Greška pri učitavanju agencija:", err);
                setError("Došlo je do greške prilikom učitavanja agencija.");
            } finally {
                setLoading(false);
            }
        }, 300);

        return () => window.clearTimeout(timeout);
    }, [search, city]);

    return (
        <>
            <SEO
                title="Agencije za nekretnine u Srbiji | NadjiGajbu"
                description="Pronađite agencije za nekretnine širom Srbije. Pregledajte profile agencija, istražite njihovu ponudu i pronađite partnera za kupovinu, prodaju ili izdavanje nekretnine."
                canonical="/agencije"
            />

            <Navbar introFinished={true} config={marketplaceNavbar} />

            <main className={styles.page}>
                <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                    <ol>
                        <li><a href="/">Početna</a></li>
                        <li aria-current="page">Agencije za nekretnine</li>
                    </ol>
                </nav>

                <section className={styles.intro}>
                    <h1>Agencije za nekretnine u Srbiji</h1>

                    <p>
                        Pronađite agencije za nekretnine, pregledajte njihove
                        profile i ponudu i pronađite partnera za kupovinu,
                        prodaju ili izdavanje nekretnine.
                    </p>

                    <div className={styles.controls}>
                        <AgencyFilters city={city} cities={cities} onCityChange={setCity} />
                        <AgencySearch value={search} onChange={setSearch} />
                    </div>
                </section>

                <section className={styles.results} aria-label="Rezultati pretrage agencija">
                    {loading ? (
                        <p className={styles.message} role="status">Učitavanje agencija...</p>
                    ) : error ? (
                        <p className={styles.error} role="alert">{error}</p>
                    ) : agencies.length === 0 ? (
                        <p className={styles.message}>Nema agencija koje odgovaraju zadatoj pretrazi.</p>
                    ) : (
                        <div className={styles.grid}>
                            {agencies.map((agency) => (
                                <AgencyCard key={agency.id} agency={agency} />
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </>
    );
};

export default AgenciesPage;
