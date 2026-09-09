import PropertyCard from "../../property/PropertyCard";
import { CATEGORY_LABELS } from "../../../config/categoryLabels";
import type { Property } from "../../../types/property";
import type { PropertyFormData } from "../../../types/propertyForm";

type PropertyPreviewProps = {
  form: PropertyFormData;
  images: File[];
};

const getBadgeLabel = (listingType: string) => {
  switch (listingType) {
    case "prodaja":
      return "Prodaja";

    case "iznajmljivanje":
      return "Izdavanje";

    case "stan_na_dan":
      return "Stan na dan";

    default:
      return "";
  }
};

const PropertyPreview = ({
  form,
  images,
}: PropertyPreviewProps) => {
  const previewImages = images.map((file, index) => ({
    image: URL.createObjectURL(file),
    is_main: index === 0,
    is_thumbnail: index === 0,
  }));

  const previewProperty: Property = {
    id: 0,

    address: form.address || "",
    is_favorite: false,

    listing_type: form.listing_type || "",

    badge_label: getBadgeLabel(
      form.listing_type || ""
    ),

    category_name:
      CATEGORY_LABELS[form.category] ||
      form.category ||
      "",

    category: 0,

    title: form.title || "",

    price: Number(form.price) || 0,

    price_per_square: 0,

    area: form.area
      ? Number(form.area)
      : null,

    rooms: form.total_number_of_rooms
      ? Number(form.total_number_of_rooms)
      : null,

    floor: form.floor
      ? Number(form.floor)
      : null,

    city: form.city || "",

    location: form.located || "",

    registered: Boolean(form.registered),

    technical_equipment:
      form.technical_equipment || [],

    additional_furnishing:
      form.additional_furnishing || [],

    images: previewImages,

    client: {
      id: 0,
      client_type: "",
      first_name: "",
      last_name: "",
    },

    last_updated:
      new Date().toISOString(),

    type: form.type || "",
  };

  return (
    <PropertyCard
      property={previewProperty}
    />
  );
};

export default PropertyPreview;