
import { useState } from "react";
import { X, Images, CaretLeft, CaretRight } from "@phosphor-icons/react";



import type { Property } from "../../types/property";
import styles from "./PropertyGallery.module.css";

type PropertyGalleryProps = {
  property: Property;
};

export default function PropertyGallery({
  property,
}: PropertyGalleryProps) {
  const images = property.images || [];

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images.length) return null;

  const mainImageIndex = Math.max(
    images.findIndex((image) => image.is_main),
    0
  );

  const sortedImages = [
    ...images.slice(mainImageIndex),
    ...images.slice(0, mainImageIndex),
  ];

  const visibleImages = sortedImages.slice(0, 5);
  const remainingImages = images.length - visibleImages.length;

  const openFullscreen = (index: number) => {
    setActiveIndex(index);
    setIsFullscreen(true);
  };

  return (
    <>
      <section className={styles.gallery}>
        <div
            className={`${styles.mosaic} ${
              images.length === 1
                ? styles.oneImage
                : images.length === 2
                  ? styles.twoImages
                  : images.length === 3
                    ? styles.threeImages
                    : images.length === 4
                      ? styles.fourImages
                      : styles.fiveImages
            }`}
          >
          {visibleImages.map((image, index) => (
            <button
              type="button"
              key={image.id}
              className={`${styles.imageButton} ${
                index === 0 ? styles.mainImage : styles.secondaryImage
              }`}
              onClick={() => openFullscreen(index)}
            >
              <img
                src={image.medium || image.image}
                alt={`${property.title} - fotografija ${index + 1}`}
                className={styles.image}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
              />

              {index === 4 && remainingImages > 0 && (
                <span className={styles.moreOverlay}>
                  <Images size={18} weight="regular" />
                  Prikaži svih {images.length} fotografija
                </span>
              )}
            </button>
          ))}


        </div>
      </section>

      {isFullscreen && (
  <div
    className={styles.fullscreen}
    onClick={() => setIsFullscreen(false)}
  >
    <div
      className={styles.fullscreenPanel}
      onClick={(event) => event.stopPropagation()}
    >
      {/* HEADER */}
      <div className={styles.fullscreenHeader}>
        <div className={styles.fullscreenPropertyInfo}>
          <h2>{property.title}</h2>
          <span>Galerija nekretnine</span>
        </div>

        <button
          type="button"
          className={styles.closeButton}
          onClick={() => setIsFullscreen(false)}
          aria-label="Zatvori galeriju"
        >
          <X size={20} weight="bold" />
        </button>
      </div>

      {/* MAIN IMAGE */}
      <div className={styles.fullscreenMain}>
        <button
          type="button"
          className={`${styles.galleryArrow} ${styles.previousArrow}`}
          onClick={() =>
            setActiveIndex((current) =>
              current === 0 ? sortedImages.length - 1 : current - 1
            )
          }
          aria-label="Prethodna fotografija"
        >
          <CaretLeft size={20} weight="bold" />
        </button>

        <div className={styles.fullscreenImageWrapper}>
          <img
            src={
              sortedImages[activeIndex].large ||
              sortedImages[activeIndex].image
            }
            alt={`${property.title} - fotografija ${activeIndex + 1}`}
            className={styles.fullscreenImage}
          />
        </div>

        <button
          type="button"
          className={`${styles.galleryArrow} ${styles.nextArrow}`}
          onClick={() =>
            setActiveIndex((current) =>
              current === sortedImages.length - 1 ? 0 : current + 1
            )
          }
          aria-label="Sledeća fotografija"
        >
          <CaretRight size={20} weight="bold" />
        </button>
      </div>

      {/* COUNTER */}
      <div className={styles.fullscreenCounter}>
        <span>Fotografija</span>
        <span>·</span>
        <span>
          {activeIndex + 1} / {sortedImages.length}
        </span>
      </div>

      {/* THUMBNAILS */}
      <div className={styles.fullscreenThumbnails}>
        {sortedImages.map((image, index) => (
          <button
            type="button"
            key={`thumbnail-${image.id}`}
            className={`${styles.thumbnail} ${
              activeIndex === index ? styles.activeThumbnail : ""
            }`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Prikaži fotografiju ${index + 1}`}
          >
            <img
              src={image.medium || image.image}
              alt=""
            />
          </button>
        ))}
      </div>
    </div>
  </div>
)}
    </>
  );
}
