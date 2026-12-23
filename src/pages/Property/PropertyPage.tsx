import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getProperty, getChoices } from "../../api/property";

import Navbar from "../../components/navigation/Navbar";
import { marketplaceNavbar } from "../../config/navbar/marketplaceNavbar";
import type { Property } from "../../types/property";
import PropertyBreadcrumbs from "../../components/view-property/PropertyBreadcrumbs";
import PropertyGallery from "../../components/view-property/PropertyGallery";
import PropertySummary from "../../components/view-property/PropertySummary";

import PropertyDetails from "../../components/view-property/PropertyDetails";
import PropertyDescription from "../../components/view-property/PropertyDescription";
import PropertyContactCard from "../../components/view-property/PropertyContactCard";
import { useNavigate } from "react-router-dom";
import { createConversation } from "../../api/messages";
import styles from "./PropertyPage.module.css";
import { useAuth } from "../../context/AuthContext";

export default function PropertyPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [property, setProperty] = useState<Property | null>(null);
  const [choices, setChoices] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const handleSendMessage = async () => {
      if (!property) return;
      console.log("PROPERTY CLIENT ID:", property.client.id);
      console.log("AUTH USER:", user);
      console.log("AUTH USER ID:", user?.id);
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

    Promise.all([
      getProperty(id),
      getChoices(),
    ])
      .then(([propertyResponse, choicesResponse]) => {
        setProperty(propertyResponse.data);
        setChoices(choicesResponse.data);
      })
      .catch((error) => {
        console.error("Greška pri učitavanju oglasa:", error);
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

                <PropertyBreadcrumbs property={property} />

                {/* GALLERY */}
                <PropertyGallery property={property} />

                {/* SUMMARY + CONTACT + DESCRIPTION */}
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

                {/* PROPERTY DETAILS */}
                <PropertyDetails
                    property={property}
                    choices={choices}
                />

            </div>
        </main>
    </>
);


}