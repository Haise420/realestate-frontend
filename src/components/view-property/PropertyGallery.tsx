
import { useState } from "react";
import { X, Images, CaretLeft, CaretRight } from "@phosphor-icons/react";

import type { Property } from "../../types/property";
import styles from "./PropertyGallery.module.css";

type PropertyGalleryProps = {
    property: Property;
};

export default function PropertyGallery({ property }: PropertyGalleryProps) {
    const images = property.images || [];

    const [isFullscreen, setIsFullscreen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);

    if (!images.length) return null;

    const mainImageIndex = Math.max(images.findIndex((image) => image.is_main), 0);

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

    const closeFullscreen = () => setIsFullscreen(false);

    const previousImage = () => {
        setActiveIndex((current) =>
            current === 0 ? sortedImages.length - 1 : current - 1
        );
    };

    const nextImage = () => {
        setActiveIndex((current) =>
            current === sortedImages.length - 1 ? 0 : current + 1
        );
    };

    return (
        <>
            <section className={styles.gallery} aria-label={`Fotografije nekretnine ${property.title}`}>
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
                            aria-label={`Otvori fotografiju ${index + 1} od ${images.length}`}
                        >
                            <img
                                src={image.medium || image.image}
                                alt={`${property.title} – fotografija ${index + 1}`}
                                className={styles.image}
                                loading={index === 0 ? "eager" : "lazy"}
                                fetchPriority={index === 0 ? "high" : "auto"}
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
                    onClick={closeFullscreen}
                >
                    <div
                        className={styles.fullscreenPanel}
                        role="dialog"
                        aria-modal="true"
                        aria-label={`Galerija nekretnine ${property.title}`}
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className={styles.fullscreenHeader}>
                            <div className={styles.fullscreenPropertyInfo}>
                                <h2>{property.title}</h2>
                                <span>Galerija nekretnine</span>
                            </div>

                            <button
                                type="button"
                                className={styles.closeButton}
                                onClick={closeFullscreen}
                                aria-label="Zatvori galeriju"
                            >
                                <X size={20} weight="bold" />
                            </button>
                        </div>

                        <div className={styles.fullscreenMain}>
                            {sortedImages.length > 1 && (
                                <button
                                    type="button"
                                    className={`${styles.galleryArrow} ${styles.previousArrow}`}
                                    onClick={previousImage}
                                    aria-label="Prethodna fotografija"
                                >
                                    <CaretLeft size={20} weight="bold" />
                                </button>
                            )}

                            <div className={styles.fullscreenImageWrapper}>
                                <img
                                    src={
                                        sortedImages[activeIndex].large ||
                                        sortedImages[activeIndex].image
                                    }
                                    alt={`${property.title} – fotografija ${activeIndex + 1}`}
                                    className={styles.fullscreenImage}
                                    decoding="async"
                                />
                            </div>

                            {sortedImages.length > 1 && (
                                <button
                                    type="button"
                                    className={`${styles.galleryArrow} ${styles.nextArrow}`}
                                    onClick={nextImage}
                                    aria-label="Sledeća fotografija"
                                >
                                    <CaretRight size={20} weight="bold" />
                                </button>
                            )}
                        </div>

                        <div className={styles.fullscreenCounter} aria-live="polite">
                            <span>Fotografija</span>
                            <span>·</span>
                            <span>{activeIndex + 1} / {sortedImages.length}</span>
                        </div>

                        {sortedImages.length > 1 && (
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
                                        aria-current={activeIndex === index ? "true" : undefined}
                                    >
                                        <img
                                            src={image.thumbnail || image.medium || image.image}
                                            alt=""
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
