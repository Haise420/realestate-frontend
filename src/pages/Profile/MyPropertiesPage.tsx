
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProfileLayout from "./layout/ProfileLayout";
import { getMyProperties, type MyProperty } from "../../api/property";
import styles from "./MyPropertiesPage.module.css";
import { deleteProperty } from "../../api/property";

const filters = [
    "Svi oglasi",
    "Aktivni",
    "Na čekanju",
    "Neaktivni",
    "Odbijeni",
] as const;

type Filter = (typeof filters)[number];

const statusLabels: Record<MyProperty["status"], string> = {
    active: "Aktivan",
    pending: "Na čekanju",
    inactive: "Neaktivan",
    rejected: "Odbijen",
};

const statusClasses: Record<MyProperty["status"], string> = {
    active: "active",
    pending: "pending",
    inactive: "inactive",
    rejected: "rejected",
};

const filterStatuses: Partial<Record<Filter, MyProperty["status"]>> = {
    Aktivni: "active",
    "Na čekanju": "pending",
    Neaktivni: "inactive",
    Odbijeni: "rejected",
};



function getImageUrl(property: MyProperty) {
    const image =
        property.images.find((item) => item.is_main) ||
        property.images.find((item) => item.is_thumbnail) ||
        property.images[0];

    if (!image) return null;

    const imageUrl =
        image.thumbnail ||
        image.medium ||
        image.image;

    if (imageUrl.startsWith("http")) return imageUrl;

    return new URL(imageUrl, window.location.origin).toString();
}

function formatCity(city: string | null) {
    if (!city) return "";

    return city
        .split("_")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

function formatPrice(property: MyProperty) {
    const price = new Intl.NumberFormat("sr-RS", {
        maximumFractionDigits: 0,
    }).format(Number(property.price));

    if (property.type === "daily_rental") {
        return `${price} € / dan`;
    }

    if (property.listing_type === "iznajmljivanje") {
        return `${price} € / mesečno`;
    }

    return `${price} €`;
}

function formatDetails(property: MyProperty) {
    const details = [];

    if (property.area) {
        details.push(`${Number(property.area)} m²`);
    }

    if (property.rooms) {
        details.push(`${property.rooms} sobe`);
    }

    if (property.floor !== null && property.floor !== undefined) {
        details.push(`${property.floor}. sprat`);
    }

    return details.join(" · ");
}

function formatUpdated(date: string) {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "";

    return `Ažurirano ${parsedDate.toLocaleDateString("sr-RS")}`;
}

export default function MyPropertiesPage() {
    const navigate = useNavigate();
    const [openMenuId, setOpenMenuId] = useState<number | null>(null);
    const [filter, setFilter] = useState<Filter>("Svi oglasi");
    const [query, setQuery] = useState("");
    const [listings, setListings] = useState<MyProperty[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [userName] = useState("Nikola Plazinić");
    const [initials] = useState("NP");
    const [propertyToDelete, setPropertyToDelete] = useState<number | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const handleDeleteProperty = async () => {
        if (propertyToDelete === null) return;

        const id = propertyToDelete;

        try {
            setDeletingId(id);

            await deleteProperty(id);

            setListings((prev) =>
                prev.filter((listing) => listing.id !== id)
            );

            setPropertyToDelete(null);
            setOpenMenuId(null);
        } catch (error) {
            console.error("Greška prilikom brisanja oglasa:", error);
            setError("Došlo je do greške prilikom brisanja oglasa.");
        } finally {
            setDeletingId(null);
        }
    };

    const fetchListings = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getMyProperties();
            setListings(response.data.results);
        } catch (error) {
            console.error("Error loading properties:", error);
            setError("Došlo je do greške prilikom učitavanja oglasa.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchListings();
    }, [fetchListings]);

    const counts = useMemo(() => ({
        total: listings.length,
        active: listings.filter((item) => item.status === "active").length,
        pending: listings.filter((item) => item.status === "pending").length,
        inactive: listings.filter((item) => item.status === "inactive").length,
        rejected: listings.filter((item) => item.status === "rejected").length,
    }), [listings]);

    const visibleListings = useMemo(() => {
        return listings.filter((listing) => {
            const expectedStatus = filterStatuses[filter];

            const matchesFilter =
                filter === "Svi oglasi" ||
                listing.status === expectedStatus;

            const searchableText = [
                listing.title,
                listing.city,
                listing.address,
                listing.category_name,
            ]
                .filter(Boolean)
                .join(" ")
                .toLocaleLowerCase("sr");

            const matchesQuery = searchableText.includes(
                query.trim().toLocaleLowerCase("sr")
            );

            return matchesFilter && matchesQuery;
        });
    }, [listings, filter, query]);

    const getFilterCount = (item: Filter) => {
        if (item === "Svi oglasi") return counts.total;

        const status = filterStatuses[item];

        return listings.filter((listing) => listing.status === status).length;
    };

    return (
        <ProfileLayout fullName={userName} initials={initials}>
            <div className={styles.page}>
                <div className={styles.heading}>
                    <div>
                        <span className={styles.eyebrow}>KORISNIČKI NALOG</span>
                        <h1>Moji oglasi</h1>
                        <p>Upravljajte svojim oglasima i pratite njihov status.</p>
                    </div>

                    <button
                        className={styles.primaryButton}
                        type="button"
                        onClick={() => navigate("/dodaj-nekretninu")}
                    >
                        ＋ Novi oglas
                    </button>
                </div>

                <div className={styles.stats}>
                    <div>
                        <span>Ukupno oglasa</span>
                        <strong>{counts.total}</strong>
                        <small>Svi vaši oglasi</small>
                    </div>

                    <div>
                        <span>Aktivni oglasi</span>
                        <strong>{counts.active}</strong>
                        <small>Trenutno vidljivi</small>
                    </div>

                    <div>
                        <span>Na čekanju</span>
                        <strong>{counts.pending}</strong>
                        <small>Čekaju proveru</small>
                    </div>

                    <div>
                        <span>Neaktivni i odbijeni</span>
                        <strong>{counts.inactive + counts.rejected}</strong>
                        <small>Nisu javno dostupni</small>
                    </div>
                </div>

                <section className={styles.listingsPanel}>
                    <div className={styles.panelHeading}>
                        <div>
                            <h2>Pregled oglasa</h2>
                            <p>Pronađite i upravljajte svojim nekretninama.</p>
                        </div>

                        <label className={styles.search}>
                            <span>⌕</span>
                            <input
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Pretražite svoje oglase"
                            />
                        </label>
                    </div>

                    <div className={styles.filters}>
                        {filters.map((item) => (
                            <button
                                key={item}
                                type="button"
                                onClick={() => setFilter(item)}
                                className={filter === item ? styles.activeFilter : ""}
                            >
                                {item}
                                <span>{getFilterCount(item)}</span>
                            </button>
                        ))}
                    </div>

                    {loading ? (
                        <div className={styles.empty}>
                            <strong>Učitavanje oglasa...</strong>
                        </div>
                    ) : error ? (
                        <div className={styles.empty}>
                            <strong>{error}</strong>
                            <button type="button" onClick={fetchListings}>
                                Pokušajte ponovo
                            </button>
                        </div>
                    ) : visibleListings.length > 0 ? (
                        <div className={styles.list}>
                            {visibleListings.map((listing) => {
                                const imageUrl = getImageUrl(listing);

                                return (
                                    <article
                                        className={styles.listing}
                                        key={listing.id}
                                    >
                                        {imageUrl ? (
                                            <img src={imageUrl} alt={listing.title} />
                                        ) : (
                                            <div className={styles.imagePlaceholder}>
                                                Bez fotografije
                                            </div>
                                        )}

                                        <div className={styles.listingInfo}>
                                            <div className={styles.titleRow}>
                                                <h3>{listing.title}</h3>

                                                <span
                                                    className={`${styles.status} ${styles[statusClasses[listing.status]]}`}
                                                >
                                                    {statusLabels[listing.status]}
                                                </span>
                                            </div>

                                            <p>
                                                {[formatCity(listing.city), listing.address]
                                                    .filter(Boolean)
                                                    .join(" · ")}
                                            </p>

                                            <strong className={styles.price}>
                                                {formatPrice(listing)}
                                            </strong>

                                            <span className={styles.details}>
                                                {formatDetails(listing)}
                                            </span>

                                            <small>
                                                {formatUpdated(listing.last_updated)}
                                            </small>
                                        </div>

                                        <div className={styles.actions}>
                                            <button
                                                type="button"
                                                onClick={() => navigate(`/nekretnina/${listing.id}`)}
                                            >
                                                Pregled oglasa
                                            </button>

                                            <div className={styles.actionMenuWrapper}>
                                                <button
                                                    type="button"
                                                    className={styles.moreButton}
                                                    onClick={() =>
                                                        setOpenMenuId((current) =>
                                                            current === listing.id ? null : listing.id
                                                        )
                                                    }
                                                    aria-label="Opcije oglasa"
                                                    aria-expanded={openMenuId === listing.id}
                                                >
                                                    ⋯
                                                </button>

                                                {openMenuId === listing.id && (
                                                    <div className={styles.actionMenu}>
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setOpenMenuId(null);
                                                                navigate(`/izmeni-oglas/${listing.id}`);
                                                            }}
                                                        >
                                                            <span>✎</span>
                                                            Izmeni oglas
                                                        </button>

                                                        <button
                                                            type="button"
                                                            disabled
                                                            className={styles.disabledMenuItem}
                                                        >
                                                            <span>↗</span>
                                                            Promoviši oglas
                                                            <small>Uskoro</small>
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className={styles.deleteMenuItem}
                                                            onClick={() => {
                                                                setOpenMenuId(null);
                                                                setPropertyToDelete(listing.id);
                                                            }}
                                                        >
                                                            <i className="ph ph-trash"></i>
                                                            Obriši oglas
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    ) : (
                        <div className={styles.empty}>
                            <strong>Nema oglasa za prikaz</strong>
                            <span>
                                Pokušajte sa drugim filterom ili pojmom za pretragu.
                            </span>
                        </div>
                    )}
                </section>
            </div>

            {propertyToDelete !== null && (
                <div
                    className={styles.modalOverlay}
                    onClick={() => {
                        if (deletingId === null) {
                            setPropertyToDelete(null);
                        }
                    }}
                >
                    <div
                        className={styles.deleteModal}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className={styles.deleteModalIcon}>
                            <i className="ph ph-trash"></i>
                        </div>

                        <h2>Obriši oglas?</h2>

                        <p>
                            Da li ste sigurni da želite da obrišete ovaj oglas?
                            Ova radnja je trajna i oglas neće biti moguće vratiti.
                        </p>

                        <div className={styles.modalActions}>
                            <button
                                type="button"
                                className={styles.cancelDeleteButton}
                                disabled={deletingId !== null}
                                onClick={() => setPropertyToDelete(null)}
                            >
                                Otkaži
                            </button>

                            <button
                                type="button"
                                className={styles.confirmDeleteButton}
                                disabled={deletingId !== null}
                                onClick={handleDeleteProperty}
                            >
                                {deletingId !== null ? (
                                    <>
                                        <i className="ph ph-spinner-gap"></i>
                                        Brisanje...
                                    </>
                                ) : (
                                    <>
                                        <i className="ph ph-trash"></i>
                                        Obriši oglas
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </ProfileLayout>
    );
}
