import styles from "./PropertyTypeCard.module.css";

type PropertyTypeCardProps = {
  item: {
    value: string;
    label: string;
    icon: string | React.ComponentType<{ color?: string }>;
    image?: string;
    description?: string;
    variant: "large" | "small";
    size: "large" | "medium" | "small";
  };
  selected: boolean;
  onSelect: () => void;
};

const PropertyTypeCard = ({
  item,
  selected,
  onSelect,
}: PropertyTypeCardProps) => {
  const Icon = item.icon;

  return (
    <button
      type="button"
      className={`${styles.card} ${item.value} ${
        selected ? styles.selected : ""
      }`}
      onClick={onSelect}
    >
      {item.variant === "large" && item.image && (
        <img
          src={item.image}
          alt=""
          className={styles.backgroundImage}
        />
      )}

      <div
        className={`${styles.content} ${
          item.size === "large"
            ? styles.largeContent
            : item.size === "medium"
            ? styles.mediumContent
            : styles.smallContent
        }`}
      >
        <span className={styles.label}>
          {item.label}
        </span>

        {item.variant === "large" && item.description && (
          <span className={styles.description}>
            {item.description}
          </span>
        )}

        {typeof Icon === "string" ? (
          <img
            src={Icon}
            alt=""
            className={`${styles.icon} ${
              item.size === "large"
                ? styles.largeIcon
                : styles.smallIcon
            }`}
          />
        ) : (
          <Icon
            color={selected ? "#166456" : "#141414"}
          />
        )}
      </div>
    </button>
  );
};

export default PropertyTypeCard;