// src/components/PropertyCard.tsx
import { Link } from "react-router-dom";

type Props = {
  property: any;
};

const getMainImage = (images: any[]) => {
  if (!images || images.length === 0) return null;

  const main = images.find((img) => img.is_main);
  return main ? main.image : images[0].image;
};



export default function PropertyCard({ property }: Props) {
  const image = getMainImage(property.images);
    console.log("PROPERTY:", property);
console.log("IMAGES:", property.images);
console.log("SELECTED IMAGE:", image);
  return (
         <Link to={`/property/${property.id}`} style={{ textDecoration: "none", color: "inherit" }}>
            <div
              style={styles.card}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.02)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              {image ? (
                <img
                  src={`http://127.0.0.1:8000${image}`}
                  alt="property"
                  style={styles.image}
                />
              ) : (
                <div style={styles.noImage}>No Image</div>
              )}

              <div style={styles.content}>
                <h3 style={styles.title}>{property.title}</h3>

                <p style={styles.price}>{property.price} €</p>

                <p style={styles.info}>📍 {property.city}</p>
                <p style={styles.info}>🏠 {property.area} m²</p>

                <p style={styles.type}>{property.type}</p>
              </div>
            </div>
          </Link>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    overflow: "hidden",
    background: "#fff",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    cursor: "pointer",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },

  image: {
    width: "100%",
    height: "160px",
    objectFit: "cover" as const,
  },

  noImage: {
    width: "100%",
    height: "160px",
    background: "#eee",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#888",
    fontSize: "14px",
  },

  content: {
    padding: "12px",
  },

  title: {
    marginBottom: "8px",
    textTransform: "capitalize" as const,
  },

  price: {
    fontWeight: "bold",
    fontSize: "18px",
    marginBottom: "6px",
  },

  info: {
    margin: "2px 0",
    textTransform: "capitalize" as const,
  },

  type: {
    fontSize: "12px",
    color: "gray",
    marginTop: "6px",
  },
};