
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { getProperty, getChoices } from "../../api/property";
import { createConversation } from "../../api/messages";

import Navbar from "../../components/navigation/Navbar";
import SEO from "../../components/seo/SEO";
import { marketplaceNavbar } from "../../config/navbar/marketplaceNavbar";

import type { Property } from "../../types/property";
import PropertyBreadcrumbs from "../../components/view-property/PropertyBreadcrumbs";
import PropertyGallery from "../../components/view-property/PropertyGallery";
import PropertySummary from "../../components/view-property/PropertySummary";
import PropertyDetails from "../../components/view-property/PropertyDetails";
import PropertyDescription from "../../components/view-property/PropertyDescription";
import PropertyContactCard from "../../components/view-property/PropertyContactCard";

import { useAuth } from "../../context/AuthContext";
import styles from "./PropertyPage.module.css";

const SITE_URL = "https://nadjigajbu.com";

const LISTING_LABELS: Record<string, string> = {
    prodaja: "na prodaju",
    iznajmljivanje: "za izdavanje",
    stan_na_dan: "za izdavanje na dan",
    novogradnja: "u novogradnji",
};

function createPropertyDescription(property: Property) {
    const listing = LISTING_LABELS[property.listing_type] || property.listing_type;
    const parts = [
        property.category_name,
        listing,
        property.city,
        property.area ? `${property.area} m²` : null,
        property.price ? `${property.price.toLocaleString("sr-RS")} €` : null,
    ].filter(Boolean);

    const details = parts.join(", ");
    const description = property.description
        ?.replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    const result = description
        ? `${details}. ${description}`
        : `Pogledajte oglas: ${property.title}. ${details}. Pronađite više nekretnina na NadjiGajbu.`;

    return result.length > 160 ? `${result.slice(0, 157).trim()}...` : result;
}

export default function PropertyPage() {
    const { id } = useParams();
    useAuth();
    const navigate = useNavigate();

    const [property, setProperty] = useState<Property | null>(null);
    const [choices, setChoices] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const handleSendMessage = async () => {
        if (!property) return;

        try {
            const conversation = await createConversation(property.client.id);

            navigate("/poruke", {
                state: {
                    conversationId: conversation.id,
                },
            });
        } catch (error) {
            console.error("Greška pri otvaranju razgovora:", error);
        }
    };
useEffect(() => {
    if (!id) return;

    let cancelled = false;

    Promise.all([getProperty(id), getChoices()])
        .then(([propertyResponse, choicesResponse]) => {
            if (cancelled) return;
            setProperty(propertyResponse.data);
            setChoices(choicesResponse.data);
        })
        .catch((error) => {
            if (cancelled) return;
            console.error("Greška pri učitavanju oglasa:", error);
            setProperty(null);
        })
        .finally(() => {
            if (!cancelled) setLoading(false);
        });

    return () => {
        cancelled = true;
    };
}, [id]);

    if (loading) {
        return <p>Učitavanje oglasa...</p>;
    }

    if (!property) {
        return <p>Nema oglasa.</p>;
    }

   

    const seoTitle = `${property.title} | ${property.city} | NadjiGajbu`;

    const seoDescription = createPropertyDescription(property);

    const mainImage =
        property.images.find((image) => image.is_main) ||
        property.images[0];

    const imagePath = mainImage?.large || mainImage?.medium || mainImage?.image;

    const seoImage = imagePath
        ? imagePath.startsWith("http")
            ? imagePath
            : `${SITE_URL}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`
        : undefined;

    return (
        <>
            <SEO
                title={seoTitle}
                description={seoDescription}
                canonical={`/nekretnina/${property.id}`}
                image={seoImage}
            />

            <Navbar introFinished={true} config={marketplaceNavbar} />

            <main className={styles.page}>
                <div className={styles.pageWrapper}>
                    <PropertyBreadcrumbs property={property} />

                    <PropertyGallery property={property} />

                    <div className={styles.contentSection}>
                        <div className={styles.mainColumn}>
                            <PropertySummary property={property} />
                            <PropertyDescription property={property} />
                        </div>

                        <aside className={styles.rightColumn}>
                            <PropertyContactCard
                                property={property}
                                onSendMessage={handleSendMessage}
                            />
                        </aside>
                    </div>

                    <PropertyDetails
                        property={property}
                        choices={choices}
                    />
                </div>
            </main>
        </>
    );
}
