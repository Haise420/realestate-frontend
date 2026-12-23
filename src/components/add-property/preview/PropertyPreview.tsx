
import PropertyCard from "../../property/PropertyCard";
import { CATEGORY_LABELS } from "../../../config/categoryLabels";
import type { Property, PropertyImage } from "../../../types/property";
import type { PropertyFormData } from "../../../types/propertyForm";

type PreviewImage = Pick<
    PropertyImage,
    "image" | "is_main" | "is_thumbnail"
>;

type PropertyPreviewProps = {
    form: PropertyFormData;
    images: File[];
    existingImages: PreviewImage[];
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
    existingImages,
}: PropertyPreviewProps) => {

    const newPreviewImages = images.map((file, index) => ({
        image: URL.createObjectURL(file),
        is_main: existingImages.length === 0 && index === 0,
        is_thumbnail: existingImages.length === 0 && index === 0,
    }));

    const previewImages = [
        ...existingImages,
        ...newPreviewImages,
    ];

    const previewProperty = {
        id: 0,
        address: form.address || "",
        is_favorite: false,
        listing_type: form.listing_type || "",
        badge_label: getBadgeLabel(form.listing_type || ""),
        category_name:
            CATEGORY_LABELS[form.category] ||
            form.category ||
            "",
        category: 0,
        title: form.title || "",
        price: Number(form.price) || 0,
        price_per_square: 0,
        area: form.area ? Number(form.area) : null,
        rooms: form.total_number_of_rooms
            ? Number(form.total_number_of_rooms)
            : null,
        floor: form.floor ? Number(form.floor) : null,
        city: form.city || "",
        location: form.located || "",
        registered: Boolean(form.registered),
        technical_equipment: form.technical_equipment || [],
        additional_furnishing: form.additional_furnishing || [],
        bathroom_number: form.bathroom_number
            ? Number(form.bathroom_number)
            : null,
        total_number_of_rooms: form.total_number_of_rooms
            ? Number(form.total_number_of_rooms)
            : null,
        images: previewImages,
        client: {
            id: 0,
            client_type: "",
            first_name: "",
            last_name: "",
        },
        last_updated: new Date().toISOString(),
        type: form.type || "",
    } as Property;

    return (
        <PropertyCard
            property={previewProperty}
            isPreview
        />
    );
};

export default PropertyPreview;
