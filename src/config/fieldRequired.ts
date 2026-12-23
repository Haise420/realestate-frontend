export const REQUIRED_FIELDS = new Set([
  "listing_type",
  "category",
  "price",
  "area",
  "country",
  "city",
  "address",
  "description",
  "structure",
]);

export const CATEGORY_REQUIRED_FIELDS: Record<string, string[]> = {
  poljoprivredna_zemljista: [
    "price",
    "land_area_in_ares",
    "city",
    "address",
    "description",
  ],
};

export const isFieldRequired = (
  field: string,
  categoryGroup?: string
) => {
  const categoryFields = categoryGroup
    ? CATEGORY_REQUIRED_FIELDS[categoryGroup]
    : undefined;

  if (categoryFields) {
    return categoryFields.includes(field);
  }

  return REQUIRED_FIELDS.has(field);
};