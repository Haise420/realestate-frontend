import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getProperty } from "../../api/property";

import Navbar from "../../components/navigation/Navbar";
import { marketplaceNavbar } from "../../config/navbar/marketplaceNavbar";
import type { Property } from "../../types/property";
import PropertyBreadcrumbs from "../../components/view-property/PropertyBreadcrumbs";
import PropertyGallery from "../../components/view-property/PropertyGallery";
import PropertySummary from "../../components/view-property/PropertySummary";
import PropertyActions from "../../components/view-property/PropertyActions";
import PropertyDetails from "../../components/view-property/PropertyDetails";
import PropertyDescription from "../../components/view-property/PropertyDescription";
import PropertyContactCard from "../../components/view-property/PropertyContactCard";

import styles from "./PropertyPage.module.css";


export default function PropertyPage() {
  const { id } = useParams();

  const [property, setProperty] = useState<Property | null>(null);
  const [setChoices] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    Promise.all([
      getProperty(id),
      fetch("http://127.0.0.1:8000/api/choices/").then((res) =>
        res.json()
      ),
    ])
      .then(([propertyResponse, choicesResponse]) => {
        setProperty(propertyResponse.data);
        setChoices(choicesResponse);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!property) {
    return <p>Nema oglasa</p>;
  }

  return (
    <>
      <Navbar
        introFinished={true}
        config={marketplaceNavbar}
      />

      <main className={styles.page}>
        <div className={styles.pageWrapper}>

          {/* LEFT SIDE */}
          <div className={styles.leftColumn}>

            <PropertyBreadcrumbs
              property={property}
            />

            <PropertyGallery
              property={property}
            />

            <PropertySummary
              property={property}
            />

            <PropertyActions
              property={property}
            />

            <PropertyDetails
              property={property}
             
            />

            <PropertyDescription
              property={property}
            />

          </div>

          {/* RIGHT SIDE */}
          <aside className={styles.rightColumn}>
            <PropertyContactCard
              property={property}
            />
          </aside>

        </div>
      </main>
    </>
  );
}