import type React from "react";
import type { JSX } from "react/jsx-runtime";
import { Swiper, SwiperSlide, type SwiperProps } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";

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
        className="hidden md:block absolute left-2 top-1/2 z-10 -translate-y-1/2 bg-primary-500 p-2 text-white"
      >
        <ArrowLeft />
      </button>
      <button
        id="swiper-button-next-custom"
        className="hidden md:block absolute right-2 top-1/2 z-10 -translate-y-1/2 bg-primary-500  p-2 text-white"
      >
        <ArrowRight />
      </button>
      <Swiper
        {...props}
        modules={[EffectFade, Navigation, Pagination, Autoplay]}
        pagination={{
          clickable: true,
        }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: true,
          pauseOnMouseEnter: true,
        }}
        effect="fade"
        navigation={{
          prevEl: "#swiper-button-prev-custom",
          nextEl: "#swiper-button-next-custom",
        }}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="flex justify-center items-center aspect-video md:aspect-21/9">
              <img
                src={slide.src}
                alt={slide.alt}
                className="w-full h-full object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ImageSlider;
