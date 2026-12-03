import type React from "react";
import type { JSX } from "react/jsx-runtime";
import { Swiper, SwiperSlide, type SwiperProps } from "swiper/react";
import { EffectFade, Navigation, Pagination } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { ArrowLeft } from "../../icons/ArrowLeft";
import { ArrowRight } from "../../icons/ArrowRight";

type Slides = {
  id: number;
  src: string;
  alt: string;
};

type ImageSliderProps = SwiperProps & {
  slides: Slides[];
};

const ImageSlider: React.FC<ImageSliderProps> = ({
  slides,
  ...props
}): JSX.Element => {
  return (
    <div className="relative">
      <button
        id="swiper-button-prev-custom"
        className="absolute left-2 top-1/2 z-10 -translate-y-1/2 bg-primary-500 p-2 text-white swiper-button-prev-custom"
      >
        <ArrowLeft />
      </button>

      <button
        id="swiper-button-next-custom"
        className="absolute right-2 top-1/2 z-10 -translate-y-1/2 bg-primary-500 p-2 text-white swiper-button-next-custom"
      >
        <ArrowRight />
      </button>

      <Swiper
        {...props}
        modules={[EffectFade, Navigation, Pagination]}
        pagination={{ clickable: true }}
        navigation={{
          prevEl: "#swiper-button-prev-custom",
          nextEl: "#swiper-button-next-custom",
        }}
        effect="fade"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="flex justify-center items-center">
              <img src={slide.src} alt={slide.alt} width="90%" height={300} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ImageSlider;
