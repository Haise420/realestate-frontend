
import { useMemo, useState } from "react";
import styles from "./ImageUploader.module.css";
import uploadIcon from "../../../assets/images/upload-icon.png";
import dragIcon from "../../../assets/images/drag-icon.png";
import { Star, Trash } from "@phosphor-icons/react";

type ExistingPropertyImage = {
  id: number;
  image: string;
  is_main: boolean;
  is_thumbnail: boolean;
};

type ImageUploaderProps = {
  images: File[];
  onChange: (images: File[]) => void;
  existingImages: ExistingPropertyImage[];
  onRemoveExisting: (imageId: number) => void;
};

type ImageItemProps = {
  image: File;
  index: number;
  displayIndex: number;
  total: number;
  onRemove: (index: number) => void;
  onMove: (fromIndex: number, toIndex: number) => void;

};

const ImageItem = ({
  image,
  index,
  displayIndex,
  total,
  onRemove,
  onMove,
}: ImageItemProps) => {
  const imageUrl = useMemo(
    () => URL.createObjectURL(image),
    [image]
  );

  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = (
    e: React.DragEvent<HTMLButtonElement>
  ) => {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(index));
    setIsDragging(true);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleDragOver = (
    e: React.DragEvent<HTMLDivElement>
  ) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (
    e: React.DragEvent<HTMLDivElement>
  ) => {
    e.preventDefault();

    const fromIndex = Number(
      e.dataTransfer.getData("text/plain")
    );

    if (
      Number.isNaN(fromIndex) ||
      fromIndex === index ||
      fromIndex < 0 ||
      fromIndex >= total
    ) {
      return;
    }

    onMove(fromIndex, index);
  };

  return (
    <div
      className={`${styles.imageItem} ${
        displayIndex === 0 ? styles.mainImage : ""
      } ${isDragging ? styles.dragging : ""}`}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <img
        src={imageUrl}
        alt={`Slika ${displayIndex + 1}`}
      />

      {displayIndex === 0 && (
        <span className={styles.mainBadge}>
          Glavna slika
        </span>
      )}

      <button
        type="button"
        className={styles.dragButton}
        draggable
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        aria-label="Promeni redosled slike"
      >
        <img src={dragIcon} alt="" />
      </button>

      {displayIndex !== 0 && (
        <div className={styles.mobileOrderButtons}>
          <button
            type="button"
            onClick={() => onMove(index, 0)}
            aria-label="Postavi kao glavnu fotografiju"
            title="Postavi kao glavnu"
          >
            <Star size={19} weight="fill" />
          </button>
        </div>
      )}

      <span className={styles.imageCount}>
        {displayIndex + 1}/{total}
      </span>

      <button
        type="button"
        className={styles.removeButton}
        onClick={() => onRemove(index)}
        aria-label="Ukloni sliku"
      >
        <Trash size={17} weight="fill" />
      </button>
    </div>
  );
};

const ImageUploader = ({
  images,
  onChange,
  existingImages,
  onRemoveExisting,
}: ImageUploaderProps) => {
  const totalImages = existingImages.length + images.length;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files || []);

    onChange([...images, ...files]);

    e.target.value = "";
  };

  const removeImage = (index: number) => {
    onChange(images.filter((_, i) => i !== index));
  };

  const moveImage = (
    fromIndex: number,
    toIndex: number
  ) => {
    if (
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= images.length ||
      toIndex >= images.length ||
      fromIndex === toIndex
    ) {
      return;
    }

    const newImages = [...images];

    const [movedImage] = newImages.splice(fromIndex, 1);

    newImages.splice(toIndex, 0, movedImage);

    onChange(newImages);
  };

  return (
    <div className={styles.uploader}>
      <div className={styles.galleryGrid}>

        {/* Upload polje */}
        <label className={styles.uploadBox}>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleChange}
          />

          <span className={styles.uploadIcon}>
            <img src={uploadIcon} alt="" />
          </span>

          <span className={styles.uploadTitle}>
            Prevucite slike ovde
          </span>

          <span className={styles.uploadText}>
            ili kliknite da izaberete
          </span>

          <span className={styles.uploadFormats}>
            JPG, PNG do 10MB
          </span>
        </label>

        {/* Postojeće fotografije */}
        {existingImages.map((item, index) => (
          <div
            key={`${item.image}-${index}`}
            className={`${styles.imageItem} ${
              item.is_main ? styles.mainImage : ""
            }`}
          >
            <img
              src={item.image}
              alt={`Slika ${index + 1}`}
            />

            {item.is_main && (
              <span className={styles.mainBadge}>
                Glavna slika
              </span>
            )}

            <button
                type="button"
                className={styles.removeButton}
                onClick={() => onRemoveExisting(item.id)}
                aria-label="Obriši sliku"
                title="Obriši sliku"
            >
                <Trash size={17} weight="fill" /> 

            </button>

            <span className={styles.imageCount}>
              {index + 1}/{totalImages}
            </span>
          </div>
        ))}

        {/* Nove fotografije */}
        {images.map((image, index) => (
          <ImageItem
            key={`${image.name}-${index}`}
            image={image}
            index={index}
            displayIndex={existingImages.length + index}
            total={totalImages}
            onRemove={removeImage}
            onMove={moveImage}
          />
        ))}

      </div>

      <div className={styles.infoBox}>
        <div className={styles.infoIcon}>i</div>

        <div>
          <strong>
            Prva slika biće prikazana kao glavna slika oglasa.
          </strong>

          <p>
            Prevucite slike na računaru ili dodirnite
            zvezdicu na telefonu da postavite fotografiju
            kao glavnu.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImageUploader;
