
import PropertyTypeGrid from "../property-type/PropertyTypeGrid";
import styles from "./StepPropertyType.module.css";

import SaleIcon from "../../../assets/icons/SaleIcon";
import RentIcon from "../../../assets/icons/RentIcon";
import DailyIcon from "../../../assets/icons/DailyIcon";

type StepPropertyTypeProps = {
  selectedType: string;
  selectedListingType: string;
  onSelect: (type: string) => void;
  onListingTypeSelect: (value: string) => void;
};

const StepPropertyType = ({
  selectedType,
  selectedListingType,
  onSelect,
  onListingTypeSelect,
}: StepPropertyTypeProps) => {
  return (
    <section className={styles.stepPropertyType}>
      <div className={styles.intro}>
        <h2>Šta želite da oglasite?</h2>
        <p>
          Izaberite tip nekretnine koji želite da oglasite.
        </p>
      </div>

      <div className={styles.propertyTypeWrap}>
        <h3>Vrsta oglasa</h3>

        <div className={styles.propertyType}>
          <button
            type="button"
            className={
              selectedListingType === "prodaja"
                ? styles.selected
                : ""
            }
            onClick={() => onListingTypeSelect("prodaja")}
          >
            <SaleIcon />
            Prodaja
          </button>

          <button
            type="button"
            className={
              selectedListingType === "iznajmljivanje"
                ? styles.selected
                : ""
            }
            onClick={() =>
              onListingTypeSelect("iznajmljivanje")
            }
          >
            <RentIcon />
            Izdavanje
          </button>

          <button
            type="button"
            className={
              selectedListingType === "stan_na_dan"
                ? styles.selected
                : ""
            }
            onClick={() =>
              onListingTypeSelect("stan_na_dan")
            }
          >
            <DailyIcon />
            Stan na dan
          </button>
        </div>
      </div>

      <PropertyTypeGrid
        selectedType={selectedType}
        onSelect={onSelect}
      />
    </section>
  );
};

export default StepPropertyType;
