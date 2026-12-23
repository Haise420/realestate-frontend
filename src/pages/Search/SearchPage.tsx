
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import locationIcon from "../../assets/images/location-icon.png";
import Navbar from "../../components/navigation/Navbar";
import PropertyCard from "../../components/property/PropertyCard";
import Dropdown from "../../components/common/Dropdown/Dropdown";
import AdvancedFiltersModal from "../../components/search/SearchFilters/AdvancedFiltersModal";

import {
    getProperties,
    getPropertiesCount,
    getChoices,
    getQuickLinks,
} from "../../api/property";

import { DEFAULT_FILTERS } from "../../types/search";
import type { Filters, UpdateFilter } from "../../types/search";

import {
    getFiltersFromParams,
    filtersToSearchParams,
    filtersToApiParams,
} from "../../utils/searchParams";

import type { Property } from "../../types/property";

import CategorySelect from "./CategorySelect";
import styles from "./SearchPage.module.css";
import { marketplaceNavbar } from "../../config/navbar/marketplaceNavbar";
import { SlidersHorizontal } from "lucide-react";


function SearchPage() {
    const [searchParams] = useSearchParams();

    return (
        <SearchPageContent key={searchParams.toString()} />
    );
}

function SearchPageContent() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const [properties, setProperties] = useState<Property[]>([]);
    const [totalCount, setTotalCount] = useState(0);
    const [quickFilters, setQuickFilters] = useState<any[]>([]);
    const [filters, setFilters] = useState<Filters>(() =>
        getFiltersFromParams(searchParams)
    );

    const onReset = () => {
        setFilters(DEFAULT_FILTERS);
        navigate("/pretraga");
    };

    const isNewBuild = filters.listing === "novogradnja";
    const isDaily = filters.listing === "stan_na_dan";

    
    const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
    const [choices, setChoices] = useState<any>(null);

    // =====================================
    // UČITAVANJE CHOICES
    // =====================================

    useEffect(() => {
        const fetchChoices = async () => {
            try {
                const res = await getChoices();
                setChoices(res.data);
            } catch (error) {
                console.error(
                    "Greška pri učitavanju kategorija:",
                    error
                );
            }
        };

        fetchChoices();
    }, []);

    // ===========================================
    // UČITAVANJE BROJA OGLASA IZ URL PARAMETARA
    // ===========================================

    useEffect(() => {
    const controller = new AbortController();

    const fetchCount = async () => {
        try {
            const apiParams = filtersToApiParams(filters);

            if (filters.agencija) {
                apiParams.delete("listing_type");
            }

            const res = await getPropertiesCount(apiParams, {
                signal: controller.signal,
            });

            if (controller.signal.aborted) return;

            setTotalCount(res.data.count);
        } catch (error) {
            if (!controller.signal.aborted) {
                console.error("Greška pri brojanju oglasa:", error);
            }
        }
    };

    fetchCount();

    return () => controller.abort();
}, [filters]);

    // =====================================
    // UČITAVANJE OGLASA IZ URL PARAMETARA
    // =====================================

    useEffect(() => {
        const controller = new AbortController();

        const fetchProperties = async () => {
            try {
                // URL parametre prevodimo u interne React filtere.
                const urlFilters = getFiltersFromParams(searchParams);

                // Backend dobija interne API nazive.
                // Zadržavamo postojeći format parametara getProperties funkcije.
                const apiParams = filtersToApiParams(urlFilters);

                if (urlFilters.agencija) {
                    apiParams.delete("listing_type");
                }

                const res = await getProperties(
                    apiParams,
                    {
                        signal: controller.signal,
                    }
                );

                if (controller.signal.aborted) return;

                setProperties(res.data.results ?? []);


            } catch (error: any) {
                if (!controller.signal.aborted) {
                    console.error(
                        "Greška pri učitavanju nekretnina:",
                        error
                    );
                }
            }
        };

        fetchProperties();

        return () => controller.abort();
    }, [searchParams]);

    // =====================================
    // GRADOVI
    // =====================================

    const cityOptions = Object.entries(
        choices?.gradovi ?? {}
    ).map(([value, label]) => ({
        value,
        label: String(label),
    }));

    // =====================================
    // AŽURIRANJE FILTERA
    // =====================================

    const DAILY_CATEGORIES = [
        "apartmani_u_hotelu",
        "apartmani_u_kuci",
        "apartmani_u_stambenoj_zgradi",
       
    ];

    const updateFilter: UpdateFilter = (key, value) => {
        setFilters((prev) => {
            const nextFilters = {
                ...prev,
                [key]: value,
            };

            if (key === "category") {
                if (DAILY_CATEGORIES.includes(String(value))) {
                    nextFilters.listing = "stan_na_dan";
                } else if (prev.listing === "stan_na_dan") {
                    nextFilters.listing = "prodaja";
                }
            }

            return nextFilters;
        });
    };

    // =====================================
    // RESET FILTERA
    // =====================================

    const resetFilters = () => {
        setFilters({ ...DEFAULT_FILTERS });
        
    };

    // =====================================
    // PRIMENA PRETRAGE
    // =====================================

    const applySearch = () => {
        const params = filtersToSearchParams(filters);

        const query = params.toString();

        navigate({
            pathname: "/pretraga",
            search: query ? `?${query}` : "",
        });
    };

    const handleSearch = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        applySearch();
    };

    // =====================================
    // BRZI FILTERI
    // =====================================

    const toggleQuickFilter = (slug: string) => {
        const nextFilters = {
            ...filters,
            quick_link: filters.quick_link === slug ? "" : slug,
        };

        setFilters(nextFilters);

        const params = filtersToSearchParams(nextFilters);
        const query = params.toString();

        navigate({
            pathname: "/pretraga",
            search: query ? `?${query}` : "",
        });

        
    };

        useEffect(() => {
    const fetchQuickLinks = async () => {
        try {
            let allQuickLinks: any[] = [];
            let nextUrl: string | null = "/quick-links/";

            while (nextUrl) {
                const res = await getQuickLinks(
                    nextUrl === "/quick-links/" ? undefined : nextUrl
                );

                const data = res.data;

                allQuickLinks = [
                    ...allQuickLinks,
                    ...(data.results ?? []),
                ];

                nextUrl = data.next;
            }

            setQuickFilters(allQuickLinks);
        } catch (error) {
            console.error(
                "Greška pri učitavanju brzih filtera:",
                error
            );
        }
    };

    fetchQuickLinks();
}, []);

    // =====================================
    // GRAMATIKA BROJA OGLASA
    // =====================================

    const getPropertyLabel = (count: number) => {
        const lastTwoDigits = count % 100;
        const lastDigit = count % 10;

        if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
            return "nekretnina";
        }

        if (lastDigit === 1) {
            return "nekretnina";
        }

        if (lastDigit >= 2 && lastDigit <= 4) {
            return "nekretnine";
        }

        return "nekretnina";
    };

    // =====================================
    // RENDER
    // =====================================

    return (
        <>
            <Navbar
                introFinished={true}
                config={marketplaceNavbar}
            />

            <main className={styles.page}>
                <form
                    className={styles.filters}
                    onSubmit={handleSearch}
                >
                    {/* PRVI RED */}

                    <div className={styles.filterRow}>
                    {!isNewBuild && (
                        <div className={`${styles.field} ${styles.categoryField}`}>
                            <span className={styles.floatingLabel}>
                                Kategorija
                            </span>

                            <div className={styles.categoryControl}>
                                {choices && (
                                    <CategorySelect
                                        category={filters.category}
                                        choices={choices}
                                        onChange={(value) =>
                                            updateFilter("category", value)
                                        }
                                    />
                                )}
                            </div>
                        </div>
                    )}

                    <div className={`${styles.field} ${styles.cityField}`}>
                        <span className={styles.floatingLabel}>Grad</span>

                        <Dropdown
                            className={styles.cityDropdown}
                            placeholder="Izaberi grad"
                            options={cityOptions}
                            icon={locationIcon}
                            searchable
                            value={filters.city}
                            onChange={(value) => updateFilter("city", value)}
                        />
                    </div>

                    <div
                        className={`${styles.listingField} ${
                            isNewBuild ? styles.listingFieldFull : ""
                        }`}
                    >
                        <span className={styles.listingLabel}>
                            Vrsta oglasa
                        </span>

                        <div className={styles.listingOptions}>
                            {isNewBuild ? (
                                <button
                                    type="button"
                                    className={`${styles.listingOption} ${styles.listingOptionActive}`}
                                    aria-pressed={true}
                                    disabled
                                >
                                    Novogradnja
                                </button>
                            ) : isDaily ? (
                                <button
                                    type="button"
                                    className={`${styles.listingOption} ${styles.listingOptionActive}`}
                                    aria-pressed={true}
                                    disabled
                                >
                                    Stan na dan
                                </button>
                            ) : (
                                (
                                    [
                                        ["prodaja", "Prodaja"],
                                        ["iznajmljivanje", "Izdavanje"],
                                    ] as const
                                ).map(([value, label]) => (
                                    <button
                                        key={value}
                                        type="button"
                                        className={`${styles.listingOption} ${
                                            filters.listing === value
                                                ? styles.listingOptionActive
                                                : ""
                                        }`}
                                        onClick={() => updateFilter("listing", value)}
                                        aria-pressed={filters.listing === value}
                                    >
                                        {label}
                                    </button>
                                ))
                            )}
                        </div>
                    </div>

                    {isNewBuild && (
                            <div className={`${styles.field} ${styles.advertiserField}`}>
                                <select
                                    value={filters.client_type}
                                    onChange={(e) =>
                                        updateFilter("client_type", e.target.value)
                                    }
                                >
                                    <option value="">Tip oglašivača</option>
                                    <option value="fizicko_lice">Vlasnik</option>
                                    <option value="agencija">Agencija</option>
                                    <option value="investitor">Investitor</option>
                                    <option value="banka">Banka</option>
                                    <option value="drugo_pravno_lice">
                                        Drugo pravno lice
                                    </option>
                                </select>


                                
                            </div>
                            

                            
                        )}
                    
                </div>

                    {/* CENA, POVRŠINA I OGLAŠIVAČ */}

                    <div className={styles.filterRow}>
                        <div className={styles.field}>
                            <input
                                type="number"
                                placeholder="Cena od €"
                                value={filters.minPrice}
                                onChange={(e) =>
                                    updateFilter("minPrice", e.target.value)
                                }
                            />
                        </div>

                        <div className={styles.field}>
                            <input
                                type="number"
                                placeholder="Cena do €"
                                value={filters.maxPrice}
                                onChange={(e) =>
                                    updateFilter("maxPrice", e.target.value)
                                }
                            />
                        </div>

                        <div className={styles.field}>
                            <input
                                type="number"
                                placeholder="m² od"
                                value={filters.minArea}
                                onChange={(e) =>
                                    updateFilter("minArea", e.target.value)
                                }
                            />
                        </div>

                        <div className={styles.field}>
                            <input
                                type="number"
                                placeholder="m² do"
                                value={filters.maxArea}
                                onChange={(e) =>
                                    updateFilter("maxArea", e.target.value)
                                }
                            />
                        </div>

                        
                         {!isNewBuild && (
                            <div className={`${styles.field} ${styles.advertiserField}`}>
                                <select
                                    value={filters.client_type}
                                    onChange={(e) =>
                                        updateFilter("client_type", e.target.value)
                                    }
                                >
                                    <option value="">Tip oglašivača</option>
                                    <option value="fizicko_lice">Vlasnik</option>
                                    <option value="agencija">Agencija</option>
                                    <option value="investitor">Investitor</option>
                                    <option value="banka">Banka</option>
                                    <option value="drugo_pravno_lice">
                                        Drugo pravno lice
                                    </option>
                                </select>
                            </div>
                        )}
                        
                    </div>

                    {/* AKCIJE */}

                    <div className={styles.actionRow}>
                        {!isNewBuild && (
                            <button
                                type="button"
                                className={`${styles.advancedButton} ${
                                    showAdvanced ? styles.activeButton : ""
                                }`}
                                onClick={() => setShowAdvanced((prev) => !prev)}
                            >
                                <SlidersHorizontal />
                                Filteri
                            </button>
                        )}

                        <button
                            type="button"
                            className={styles.resetButton}
                            onClick={onReset}
                        >
                            Resetuj filtere
                        </button>

                        <button
                            type="submit"
                            className={styles.submitButton}
                        >
                            Prikaži {totalCount} oglasa
                        </button>
                    </div>

                    {/* NAPREDNI FILTERI */}

                    {!isNewBuild && showAdvanced && (
                    <div className={styles.advancedPanel}>
                        <span>Dodatni filteri</span>
                        <p>
                            Ovde ćemo kasnije dodati detaljne filtere
                            za karakteristike nekretnina.
                        </p>
                    </div>
)}

                    {/* BRZI FILTERI */}

                    {/* BRZI FILTERI */}

                    <div className={styles.quickFilters}>
                        <span className={styles.quickFiltersLabel}>
                            BRZI FILTERI
                        </span>

                        <div className={styles.quickFilterList}>
                           {[
                            ...quickFilters
                                .filter((filter) => filter.slug === filters.quick_link),
                            ...quickFilters
                                .filter((filter) => filter.slug !== filters.quick_link)
                        ].slice(0, 6).map((filter) => (
                            <button
                                key={filter.id}
                                type="button"
                                onClick={() => toggleQuickFilter(filter.slug)}
                                className={`${styles.quickFilter} ${
                                    filters.quick_link === filter.slug
                                        ? styles.quickFilterActive
                                        : ""
                                }`}
                                aria-pressed={filters.quick_link === filter.slug}
                            >
                                {filter.title}
                            </button>
                        ))}
                        </div>
                    </div>
                </form>

                {/* ADVANCED FILTERS MODAL */}

                {!isNewBuild && (
                    <AdvancedFiltersModal
                        isOpen={showAdvanced}
                        onClose={() => setShowAdvanced(false)}
                        filters={filters}
                        updateFilter={updateFilter}
                        onApply={() => {
                            applySearch();
                            setShowAdvanced(false);
                        }}
                        onReset={resetFilters}
                        totalCount={totalCount}
                        choices={choices}
                    />
                )}

                {/* REZULTATI */}

                <section className={styles.toolbar}>
                    <h2>
                        Pronađeno <span>{totalCount}</span>{" "}
                        {getPropertyLabel(totalCount)}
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
