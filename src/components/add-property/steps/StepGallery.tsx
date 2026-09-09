import ImageUploader from "../fields/ImageUploader";
import PropertyPreview from "../preview/PropertyPreview";
import type { PropertyFormData } from "../../../types/propertyForm";
import styles from "./StepGallery.module.css";

type StepGalleryProps = {
  form: PropertyFormData;
  images: File[];
  setImages: (images: File[]) => void;
};

const StepGallery = ({
  form,
  images,
  setImages,
}: StepGalleryProps) => {
  return (
    <section className={styles.stepGallery}>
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
        />
      </div>

      <div className={styles.previewColumn}>
        <div className={styles.sectionHeader}>
          <h3>Pregled oglasa</h3>
          <p>
            Ovako će Vaš oglas izgledati u pretrazi.
          </p>
        </div>

        <PropertyPreview
          form={form}
          images={images}
        />
      </div>
    </section>
  );
};

export default StepGallery;