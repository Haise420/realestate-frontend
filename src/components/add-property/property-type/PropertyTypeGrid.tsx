import { PROPERTY_TYPES } from "../../../config/propertyTypes";
import PropertyTypeCard from "./PropertyTypeCard";
import styles from "./PropertyTypeGrid.module.css";

type PropertyTypeGridProps = {
  selectedType: string;
  onSelect: (type: string) => void;
};

const PropertyTypeGrid = ({
  selectedType,
  onSelect,
}: PropertyTypeGridProps) => {
  return (
    <div className={styles.grid}>
      {PROPERTY_TYPES.map((item) => (
        <PropertyTypeCard
          key={item.value}
          item={item}
          selected={selectedType === item.value}
          onSelect={() => onSelect(item.value)}
        />
      ))}
    </div>
  );
};

export default PropertyTypeGrid;