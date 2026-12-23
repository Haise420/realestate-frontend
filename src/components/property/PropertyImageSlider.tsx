import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import imgIcon from "../../assets/images/img-icon.png";
import addImagePlaceholder from "../../assets/images/add-image-placeholder.png";
import type { Swiper as SwiperType } from "swiper";

import type { Property } from "../../types/property";

import "swiper/css";

import styles from "./PropertyImageSlider.module.css";

type Props = {
    property: Property;
};

function PropertyImageSlider({ property }: Props) {
    const [currentIndex, setCurrentIndex] = useState(0);

    const images = property.images || [];

    // Nema fotografija → prikaži placeholder
    if (images.length === 0) {
        return (
            <div className={styles.slider}>
                <img
                    src={addImagePlaceholder}
                    alt="Dodaj fotografije"
                    className={styles.image}
                />
            </div>
        );
    }

    return (
        <div className={styles.slider}>
            <Swiper
                slidesPerView={1}
                resistance={true}
                onSlideChange={(swiper: SwiperType) =>
                    setCurrentIndex(swiper.activeIndex)
                }
            >
                {images.map((image) => (
                    <SwiperSlide key={image.image}>
                        <img
                            src={image.medium || image.image}
                            alt={property.title}
                            className={styles.image}
                            loading="lazy"
                            decoding="async"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

            <div className={styles.counter}>
                <img src={imgIcon} alt="" />
                {currentIndex + 1}/{images.length}
            </div>
        </div>
    );
}

export default PropertyImageSlider;