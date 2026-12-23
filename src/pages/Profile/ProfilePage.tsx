
import { useEffect, useState } from "react";
import VerifiedIcon from "../../assets/images/badge-verified-icon.png";
import api from "../../api/axios";
import { getMe } from "../../api/auth";
import {
    getProperty,
    getFavoriteProperties,
} from "../../api/property";
import styles from "./ProfilePage.module.css";
import PropertyCard from "../../components/property/PropertyCard";
import type { Property } from "../../types/property";
import type { User } from "../../types/user";
import profileAddIcon from "../../assets/images/profile-add.png";
import profileCallIcon from "../../assets/images/profile-call.png";
import profileDocumentIcon from "../../assets/images/profile-document.png";
import profileInfoIcon from "../../assets/images/profile-info.png";
import profileLocationIcon from "../../assets/images/profile-location.png";
import profileMailIcon from "../../assets/images/profile-mail.png";
import profilePromotionGreenIcon from "../../assets/images/profile-promotion-green.png";
import profilePromotionIcon from "../../assets/images/profile-promotion.png";
import profileUserIcon from "../../assets/images/profile-user.png";
import profileWatchIcon from "../../assets/images/profile-watch.png";
import ProfileLayout from "./layout/ProfileLayout";
import ProfileVerifiedIcon from "../../assets/images/verified-icon.png";


type Choice = {
    value: string;
    label: string;
};

type Choices = {
    gradovi?: Choice[] | Record<string, string>;
    KLIJENT?: Choice[] | Record<string, string>;
};

type FavoriteResponse = {
    id?: number;
    property_id?: number;
    property?: number | { id?: number };
};

export default function ProfilePage() {
   
    const [user, setUser] = useState<User | null>(null);
    const [choices, setChoices] = useState<Choices>({});
    const [favorites, setFavorites] = useState<Property[]>([]);

    const [loading, setLoading] = useState(true);
    const [favoritesLoading, setFavoritesLoading] = useState(true);

    const [favoritePage, setFavoritePage] = useState(0);

    const FAVORITES_PER_PAGE = 2;

    const totalFavoritePages = Math.ceil(
        favorites.length / FAVORITES_PER_PAGE
    );

    const currentFavoritePage = Math.min(
        favoritePage,
        Math.max(0, totalFavoritePages - 1)
    );

    const visibleFavorites = favorites.slice(
        currentFavoritePage * FAVORITES_PER_PAGE,
        (currentFavoritePage + 1) * FAVORITES_PER_PAGE
    );

    const firstFavoriteNumber =
        favorites.length === 0
            ? 0
            : currentFavoritePage * FAVORITES_PER_PAGE + 1;

    const lastFavoriteNumber = Math.min(
        (currentFavoritePage + 1) * FAVORITES_PER_PAGE,
        favorites.length
    );

    // Učitavanje profila, izbora i favorita
    useEffect(() => {
        let isMounted = true;

        const loadPage = async () => {
            try {
                const [
                    userResult,
                    choicesResult,
                    favoritesResult,
                ] = await Promise.allSettled([
                    getMe(),
                    api.get("choices/"),
                    getFavoriteProperties(),
                ]);

                if (!isMounted) return;

                // Profil korisnika
                if (userResult.status === "fulfilled") {
                    setUser(userResult.value.data);
                } else {
                    console.error(
                        "Greška pri učitavanju profila:",
                        userResult.reason
                    );
                }

                // Izbori za forme
                if (choicesResult.status === "fulfilled") {
                    setChoices(choicesResult.value.data);
                } else {
                    console.error(
                        "Greška pri učitavanju izbora:",
                        choicesResult.reason
                    );
                }

                // Favoriti
                if (favoritesResult.status === "fulfilled") {
                    const responseData = favoritesResult.value.data;

                    const favoriteList: FavoriteResponse[] =
                        Array.isArray(responseData)
                            ? responseData
                            : responseData?.results ?? [];

                    

                    const favoriteIds = favoriteList
                        .map((favorite: any) => {
                            const property = favorite.property;

                            if (
                                typeof property === "object" &&
                                property !== null
                            ) {
                                return property.id;
                            }

                            return (
                                property ??
                                favorite.property_id ??
                                favorite.id
                            );
                        })
                        .map((id: unknown) => {
                            const parsedId = Number(id);

                            return Number.isFinite(parsedId) &&
                                parsedId > 0
                                ? parsedId
                                : null;
                        })
                        .filter(
                            (id): id is number => id !== null
                        );

                   

                    const favoriteDetails = await Promise.allSettled(
                        favoriteIds.map((id) => getProperty(id))
                    );

                    if (!isMounted) return;

                    const loadedFavorites: Property[] = favoriteDetails
                        .filter(
                            (
                                result
                            ): result is PromiseFulfilledResult<
                                Awaited<
                                    ReturnType<typeof getProperty>
                                >
                            > => result.status === "fulfilled"
                        )
                        .map((result) => ({
                            ...result.value.data,
                            is_favorite: true,
                        }));

                    setFavorites(loadedFavorites);

                    

                    favoriteDetails.forEach((result, index) => {
                        if (result.status === "rejected") {
                            console.error(
                                `Greška pri učitavanju favorita ID ${favoriteIds[index]}:`,
                                result.reason
                            );
                        }
                    });
                } else {
                    console.error(
                        "Greška pri učitavanju favorita:",
                        favoritesResult.reason
                    );
                }
            } catch (error) {
                console.error(
                    "Greška pri učitavanju stranice profila:",
                    error
                );
            } finally {
                if (isMounted) {
                    setLoading(false);
                    setFavoritesLoading(false);
                }
            }
        };

        loadPage();

        return () => {
            isMounted = false;
        };
    }, []);



    const getChoiceLabel = (
        data: Choice[] | Record<string, string> | undefined,
        value?: string
    ) => {
        if (!value || !data) return value || "—";

        if (Array.isArray(data)) {
            return (
                data.find((item) => item.value === value)?.label ??
                value
            );
        }

        return data[value] ?? value;
    };

    const fullName =
        [user?.first_name, user?.last_name]
            .filter(Boolean)
            .join(" ") || "Korisnik";

    const initials = fullName
        .split(/\s+/)
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

    if (loading) {
        return (
            <div className={styles.loading}>
                Učitavanje profila...
            </div>
        );
    }

    if (!user) {
        return (
            <div className={styles.loading}>
                Nije moguće učitati podatke profila.
            </div>
        );
    }

    return (
        <ProfileLayout
            activeItem="Moj profil"
            fullName={fullName}
            initials={initials}
        >
            <div className={styles.profileOverview}>
                
<section className={styles.profileHeader}>
    {/* IDENTITET KORISNIKA */}
    <div className={styles.profileIdentity}>
        <div className={styles.avatar}>
            {initials}
        </div>

        <div className={styles.identityContent}>
            <div className={styles.nameLine}>
                <h1>{fullName}</h1>

                <img src={VerifiedIcon} alt="Verifikovan" />
            </div>

            <p className={styles.identityInfo}>
                <span className={styles.infoIcon}><img src={profileUserIcon} alt="" /></span>
                {getChoiceLabel(
                    choices.KLIJENT,
                    user.client_type
                ) || "Korisnik"}
            </p>

            <p className={styles.identityInfo}>
                <span className={styles.infoIcon}><img src={profileLocationIcon} alt="" /></span>
                {user.city || "Lokacija nije uneta"}
            </p>

            <span className={styles.memberSince}>
                Član od {new Date(user.created_at).toLocaleDateString("sr-Latn-RS", { month: "long", year: "numeric" })}
            </span>
        </div>
    </div>

    {/* KONTAKT INFORMACIJE */}
    <div className={styles.profileOverlay}>
    <div className={styles.profileContact}>
        <div className={styles.contactRow}>
            <span className={styles.contactIcon}><img src={profileMailIcon} alt="" /></span>

            <span className={styles.contactValue}>
                {user.email || "Email nije unet"}
            </span>

            <span className={styles.verificationStatus}>
                {user.email ? "Verifikovan" : "Nije unet"}
                 <img src={ProfileVerifiedIcon} alt="" />
            </span>
           
        </div>

        <div className={styles.contactRow}>
            <span className={styles.contactIcon}><img src={profileCallIcon} alt="" /></span>

            <span className={styles.contactValue}>
                {user.cell_phone || "Telefon nije unet"}
            </span>

            <span className={styles.verificationStatus}>
                {user.cell_phone ? "Verifikovan" : "Nije unet"}
                <img src={ProfileVerifiedIcon} alt="" />
            </span>
            
        </div>
    </div>

    {/* STATISTIKA */}
    <div className={styles.profileStats}>
        <div className={styles.statRow}>
            <span className={styles.statIcon}><img src={profileWatchIcon} alt="" /></span>
            <span>Stopa odgovora</span>
            <strong>—</strong>
            <span className={styles.statInfo}><img src={profileInfoIcon} alt="" /></span>
        </div>

        <div className={styles.statRow}>
            <span className={styles.statIcon}><img src={profilePromotionIcon} alt="" /></span>
            <span>Prosečno vreme odgovora</span>
            <strong>—</strong>
            <span className={styles.statInfo}><img src={profileInfoIcon} alt="" /></span>
        </div>
    </div>
    </div>
</section>


                <section className={styles.quickActions}>
                    <h2>Brze radnje</h2>

                    <button type="button">
                        <span><img src={profileAddIcon} alt="" /></span>
                        Novi oglas
                    </button>

                    <button type="button">
                        <span><img src={profileDocumentIcon} alt="" /></span>
                        Pregled računa i plaćanja
                    </button>

                    <button type="button">
                        <span><img src={profilePromotionGreenIcon} alt="" /></span>
                        Planiraj promociju
                    </button>
                </section>
            </div>

            <div className={styles.contentGrid}>
                <section className={styles.favoritesSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <h2>Favoriti</h2>
                            <p>
                                Oglasi koje ste sačuvali za kasnije.
                            </p>
                        </div>

                        <span className={styles.countBadge}>
                            {favorites.length}
                        </span>
                    </div>

                    {favoritesLoading ? (
                        <div className={styles.emptyState}>
                            Učitavanje omiljenih oglasa...
                        </div>
                    ) : favorites.length > 0 ? (
                        <>
                            <div className={styles.favoritesCarousel}>
                                {visibleFavorites.map((property) => (
                                    <PropertyCard
                                        key={property.id}
                                        property={property}
                                    />
                                ))}
                            </div>

                            <div className={styles.favoritesPagination}>
                                <span className={styles.paginationInfo}>
                                    {firstFavoriteNumber}–{lastFavoriteNumber} od{" "}
                                    {favorites.length}
                                </span>

                                <div className={styles.paginationControls}>
                                    <button
                                        type="button"
                                        disabled={currentFavoritePage === 0}
                                        onClick={() =>
                                            setFavoritePage((page) =>
                                                Math.max(0, page - 1)
                                            )
                                        }
                                        aria-label="Prethodna stranica favorita"
                                    >
                                        ←
                                    </button>

                                    <span>
                                        {currentFavoritePage + 1} /{" "}
                                        {totalFavoritePages}
                                    </span>

                                    <button
                                        type="button"
                                        disabled={
                                            currentFavoritePage >=
                                            totalFavoritePages - 1
                                        }
                                        onClick={() =>
                                            setFavoritePage((page) =>
                                                Math.min(
                                                    totalFavoritePages - 1,
                                                    page + 1
                                                )
                                            )
                                        }
                                        aria-label="Sledeća stranica favorita"
                                    >
                                        →
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className={styles.emptyState}>
                            <div className={styles.emptyIcon}>♡</div>
                            <h3>Vaši omiljeni oglasi</h3>
                            <p>
                                Ovde će se prikazivati nekretnine koje
                                sačuvate klikom na srce.
                            </p>
                        </div>
                    )}
                </section>

                <section className={styles.draftsSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <h2>Nacrti</h2>
                            <p>
                                Samo vi vidite nacrte. Nastavite
                                tamo gde ste stali.
                            </p>
                        </div>

                        <span className={styles.countBadge}>
                            —
                        </span>
                    </div>

                    <div className={styles.emptyState}>
                        <div className={styles.emptyIcon}>
                            ▤
                        </div>

                        <h3>Nema nacrta za prikaz</h3>

                        <p>
                            Oglasi koje započnete, a ne objavite,
                            pojaviće se ovde.
                        </p>
                    </div>
                </section>
            </div>
        </ProfileLayout>
    );
}
