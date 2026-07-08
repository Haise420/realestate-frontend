import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProperty } from "../../api/property";
import { FIELD_LABELS } from "../../config/fieldLabels";
import { FIELD_CHOICES_MAP } from "../../config/fieldChoicesMap";

type Property = Record<string, any>;

const SECTIONS = {
  "Osnovni podaci": [
    "title",
    "price",
    "listing_type",
    "apartment_type",
    "property_condition",
    "area",
    "total_number_of_rooms",
    "bathroom_number",
    "floor",
    "floor_level",
  ],
  Lokacija: ["country", "city", "address", "located", "public_transport"],
  Oprema: [
    "heating_type",
    "technical_equipment",
    "additional_equipment",
    "additional_furnishing",
    "hot_water",
  ],
  Dodatno: ["registered", "owner", "description"],
};

export default function PropertyPage() {
  const { id } = useParams();

  const [property, setProperty] = useState<Property | null>(null);
  const [choices, setChoices] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    Promise.all([
      getProperty(id),
      fetch("http://127.0.0.1:8000/api/choices/").then((res) => res.json()),
    ])
      .then(([propRes, choicesRes]) => {
        setProperty(propRes.data);
        setChoices(choicesRes);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p style={{ padding: 20 }}>Loading...</p>;
  if (!property) return <p style={{ padding: 20 }}>Nema oglasa</p>;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* 🟦 IMAGES */}
        {property.images?.length ? (
          <div style={styles.gallery}>
            {property.images.map((img: any, i: number) => (
              <img
                key={i}
                src={`http://127.0.0.1:8000${img.image}`}
                style={styles.image}
              />
            ))}
          </div>
        ) : (
          <div style={styles.noImage}>No Image</div>
        )}

        {/* 🟦 TITLE */}
        <h1 style={styles.title}>{property.title}</h1>

        {/* 🟦 PRICE */}
        <p style={styles.price}>
          {property.price?.toLocaleString()} €
        </p>

        {/* 🟦 SECTIONS */}
        {Object.entries(SECTIONS).map(([sectionTitle, fields]) => {
          const visibleFields = fields.filter((key) => property[key]);

          if (!visibleFields.length) return null;

          return (
            <div key={sectionTitle} style={styles.section}>
              <h2 style={styles.sectionTitle}>{sectionTitle}</h2>

              <div style={styles.infoGrid}>
                {visibleFields.map((key) => {
                  const value = property[key];
                  if (!value) return null;

                  const label = FIELD_LABELS[key] || key;

                  const choiceKey = FIELD_CHOICES_MAP[key];
                  const fieldChoices =
                    choiceKey && choices ? choices[choiceKey] : null;

                  let displayValue: any = value;

                  // 🟦 MULTI SELECT
                  if (Array.isArray(value) && fieldChoices) {
                    displayValue = value
                      .map((v) => fieldChoices[v] || v)
                      .join(", ");
                  }

                  // 🟦 SINGLE SELECT
                  else if (fieldChoices && typeof value === "string") {
                    displayValue = fieldChoices[value] || value;
                  }

                  // 🟦 BOOLEAN
                  else if (typeof value === "boolean") {
                    displayValue = value ? "Da" : "Ne";
                  }

                  // 🟦 DATE
                  else if (typeof value === "string" && value.includes("T")) {
                    displayValue = new Date(value).toLocaleDateString();
                  }

                  // 🟦 STRING CLEANUP
                  else if (typeof value === "string") {
                    displayValue =
                      value.charAt(0).toUpperCase() + value.slice(1);
                  }

                  return (
                    <div key={key} style={styles.field}>
                      <strong>{label}:</strong> {displayValue}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "#f5f7fa",
    minHeight: "100vh",
    padding: "30px",
    display: "flex",
    justifyContent: "center",
  },
  card: {
    background: "white",
    borderRadius: "12px",
    maxWidth: "1000px",
    width: "100%",
    padding: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  },
  gallery: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "10px",
    marginBottom: "20px",
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover" as const,
    borderRadius: "8px",
  },
  noImage: {
    height: "200px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#eee",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  title: {
    fontSize: "26px",
    marginBottom: "10px",
  },
  price: {
    fontSize: "22px",
    color: "#0070f3",
    marginBottom: "20px",
  },
  section: {
    marginTop: "25px",
  },
  sectionTitle: {
    fontSize: "20px",
    marginBottom: "10px",
    borderBottom: "2px solid #eee",
    paddingBottom: "5px",
  },
  infoGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
  },
  field: {
    background: "#f9f9f9",
    padding: "10px",
    borderRadius: "6px",
  },
};