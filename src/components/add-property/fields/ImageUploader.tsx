import { useMemo, useState } from "react";
import styles from "./ImageUploader.module.css";
import uploadIcon from "../../../assets/images/upload-icon.png"
import dragIcon from "../../../assets/images/drag-icon.png"

type ImageUploaderProps = {
  images: File[];
  onChange: (images: File[]) => void;
};

type ImageItemProps = {
  image: File;
  index: number;
  total: number;
  onRemove: (index: number) => void;
  onMove: (fromIndex: number, toIndex: number) => void;
};

const ImageItem = ({
  image,
  index,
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
    e.dataTransfer.setData(
      "text/plain",
      String(index)
    );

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
      fromIndex === index
    ) {
      return;
    }

    onMove(fromIndex, index);
  };

  return (
    <div
      className={`${styles.imageItem} ${
        index === 0 ? styles.mainImage : ""
      } ${isDragging ? styles.dragging : ""}`}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <img
        src={imageUrl}
        alt={`Slika ${index + 1}`}
      />

      {index === 0 && (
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

      <span className={styles.imageCount}>
        {index + 1}/{total}
      </span>

      <button
        type="button"
        className={styles.removeButton}
        onClick={() => onRemove(index)}
        aria-label="Ukloni sliku"
      >
        🗑
      </button>
    </div>
  );
};

const ImageUploader = ({
  images,
  onChange,
}: ImageUploaderProps) => {
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(
      e.target.files || []
    );

    onChange([...images, ...files]);

    e.target.value = "";
  };

  const removeImage = (index: number) => {
    onChange(
      images.filter((_, i) => i !== index)
    );
  };

  const moveImage = (
    fromIndex: number,
    toIndex: number
  ) => {
    const newImages = [...images];

    const [movedImage] = newImages.splice(
      fromIndex,
      1
    );

    newImages.splice(
      toIndex,
      0,
      movedImage
    );

    onChange(newImages);
  };

  return (
    <div className={styles.uploader}>
      <div className={styles.galleryGrid}>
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

        {images.map((image, index) => (
          <ImageItem
            key={`${image.name}-${index}`}
            image={image}
            index={index}
            total={images.length}
            onRemove={removeImage}
            onMove={moveImage}
          />
        ))}
      </div>

      <div className={styles.infoBox}>
        <div className={styles.infoIcon}>
          i
        </div>

        <div>
          <strong>
            Prva slika biće prikazana kao glavna slika oglasa.
          </strong>

          <p>
            Prevucite slike da biste promenili redosled.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImageUploader;