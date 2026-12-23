import { CATEGORY_FIELDS } from "../../../config/formConfig";
import DynamicSection from "../fields/DynamicSection";
import styles from "./StepDetails.module.css";
import keyIcon from "../../../assets/images/key-icon.png";
import { formatPropertyType } from "../../../utils/formatText";

const getCategoryGroup = (
  category: string,
  choices: any
) => {
  for (const [group, subcategories] of Object.entries(
    choices.kategorija_map || {}
  )) {
    if ((subcategories as string[]).includes(category)) {
      return group;
    }
  }

  return null;
};

type StepDetailsProps = {
  form: any;
  choices: any;
  updateField: any;
};

const StepDetails = ({
  form,
  choices,
  updateField,
}: StepDetailsProps) => {
  const group =
    getCategoryGroup(form.category, choices) || form.type;

  const sections = CATEGORY_FIELDS[group] || [];

  const detailSections = sections.filter(
    (section: any) =>
      section.section === "Zgrada" ||
      section.section === "Dokumentacija" ||
      section.section === "Nekretnina" ||
      section.section === "Ostali parametri"
  );

  return (
    <section>
      <div className={styles.basicInfoWrap}>
        <div className={styles.basicInfo}>
          <h2>Detalji nekretnine</h2>
          <p>
            Unesite samo detalje relevantne za odabranu nekretninu.
          </p>
        </div>

        <div className={styles.propertyInfo}>
          <img src={keyIcon} alt="" />

          <p>
            Vrsta oglasa:{" "}
            {form.listing_type === "prodaja"
              ? "Prodaja"
              : form.listing_type === "iznajmljivanje"
              ? "Izdavanje"
              : form.listing_type === "stan_na_dan"
              ? "Stan na dan"
              : "-"}
          </p>

          <hr className={styles.divider} />

          <img src={keyIcon} alt="" />

           <p>
            Tip nekretnine:{" "}
            {formatPropertyType(form.type)}
          </p>
        </div>
      </div>

      {detailSections.map((section: any) => (
        <DynamicSection
          key={section.section}
          section={section}
          form={form}
          choices={choices}
          updateField={updateField}
          categoryGroup={group}
        />
      ))}
    </section>
  );
};

export default StepDetails;