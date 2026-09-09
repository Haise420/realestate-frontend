import { CATEGORY_FIELDS } from "../../../config/formConfig";
import DynamicSection from "../fields/DynamicSection";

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

type StepDescriptionProps = {
  form: any;
  choices: any;
  updateField: any;
};

const StepDescription = ({
  form,
  choices,
  updateField,
}: StepDescriptionProps) => {
  const group =
    getCategoryGroup(form.category, choices) || form.type;

  const sections = CATEGORY_FIELDS[group] || [];

  const descriptionSections = sections.filter(
    (section: any) => section.section === "Opis oglasa"
  );

  return (
    <section>


      {descriptionSections.map((section: any) => (
        <DynamicSection
          key={section.section}
          section={section}
          form={form}
          choices={choices}
          updateField={updateField}
        />
      ))}
    </section>
  );
};

export default StepDescription;