
import ImageUploader from "../fields/ImageUploader";
import PropertyPreview from "../preview/PropertyPreview";
import type { PropertyFormData } from "../../../types/propertyForm";
import styles from "./StepGallery.module.css";

type ExistingPropertyImage = {
    id: number;
    image: string;
    is_main: boolean;
    is_thumbnail: boolean;
};

type StepGalleryProps = {
  form: PropertyFormData;
  images: File[];
  setImages: React.Dispatch<React.SetStateAction<File[]>>;
  existingImages: ExistingPropertyImage[];
  showPreview: boolean;
  onRemoveExisting: (imageId: number) => void;
};

const StepGallery = ({
  form,
  images,
  setImages,
  existingImages,
  showPreview,
  onRemoveExisting,
}: StepGalleryProps) => {
  return (
    <section
      className={`${styles.stepGallery} ${
        showPreview ? styles.previewMode : ""
      }`}
    >
      <div className={styles.galleryColumn}>
        <div className={styles.sectionHeader}>
          <h3>Galerija slika</h3>
          <p>
            Dodajte fotografije i proverite kako će oglas
            izgledati pre objave.
          </p>
        </div>

        <ImageUploader
            images={images}
            onChange={setImages}
            existingImages={existingImages}
            onRemoveExisting={onRemoveExisting}
        />
      </div>

      <div className={styles.previewColumn}>
        <div className={styles.sectionHeader}>
          <h3>Pregled oglasa</h3>
          <p>Ovako će Vaš oglas izgledati u pretrazi.</p>
        </div>

        <PropertyPreview
          form={form}
          images={images}
          existingImages={existingImages}
        />
      </div>
    </section>
  );
};

export default StepGallery;
