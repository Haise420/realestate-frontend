import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";

import type { Property } from "../../types/property";

import styles from "./PropertyGallery.module.css";

type PropertyGalleryProps = {
  property: Property;
};

export default function PropertyGallery({
  property,
}: PropertyGalleryProps) {
  const images = property.images;

  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(
    null
  );

  const [isFullscreen, setIsFullscreen] = useState(false);

  const initialSlide = Math.max(
    images.findIndex((image) => image.is_main),
    0
  );

  if (!images.length) {
    return null;
  }

  return (
    <>
      <div className={styles.gallery}>
        {/* Main slider */}
        <div
          className={styles.mainSlider}
          
        >
          <Swiper
            modules={[Navigation, Thumbs]}
            navigation
            thumbs={{
              swiper: thumbsSwiper && !thumbsSwiper.destroyed
                ? thumbsSwiper
                : null,
            }}
            initialSlide={initialSlide}
            slidesPerView={1}
          >
            {images.map((image, index) => (
              <SwiperSlide key={`${image.image}-${index}`}>
                <img
                  src={image.image}
                  alt={`${property.title} - slika ${index + 1}`}
                  className={styles.image}
                  onClick={() => setIsFullscreen(true)}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Thumbnail slider */}
        {images.length > 1 && (
          <div className={styles.thumbnails}>
            <Swiper
              modules={[Navigation, Thumbs]}
              navigation
              onSwiper={setThumbsSwiper}
              slidesPerView={4}
              spaceBetween={10}
              watchSlidesProgress
            >
              {images.map((image, index) => (
                <SwiperSlide key={`${image.image}-thumb-${index}`}>
                  <img
                    src={image.image}
                    alt={`${property.title} - thumbnail ${index + 1}`}
                    className={styles.thumbnail}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
      </div>

      {isFullscreen && (
        <div
          className={styles.fullscreen}
          onClick={() => setIsFullscreen(false)}
        >
          <button
            type="button"
            className={styles.closeButton}
            onClick={(event) => {
              event.stopPropagation();
              setIsFullscreen(false);
            }}
          >
            ×
          </button>

          <div
            className={styles.fullscreenContent}
            onClick={(event) => event.stopPropagation()}
          >
            <Swiper
              modules={[Navigation]}
              navigation
              initialSlide={initialSlide}
              slidesPerView={1}
              className={styles.fullscreenSwiper}
            >
              {images.map((image, index) => (
                <SwiperSlide key={`fullscreen-${image.image}-${index}`}>
                  <img
                    src={image.image}
                    alt={`${property.title} - slika ${index + 1}`}
                    className={styles.fullscreenImage}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
    </>
  );
}