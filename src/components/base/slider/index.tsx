import type React from "react";
import type { JSX } from "react/jsx-runtime";
import { Swiper, SwiperSlide, type SwiperProps } from "swiper/react";
// import { EffectFade } from "swiper/modules";

// Import Swiper styles
import "swiper/swiper.css";
// import "swiper/modules/effect-fade.css";

type Slides = {
  id: number;
  src: string;
  alt: string;
};

type SliderProps = SwiperProps & {
  slides: Slides[];
};

const Slider: React.FC<SliderProps> = ({ slides, ...props }): JSX.Element => {
  return (
    <Swiper
      {...props}
      // modules={[EffectFade]} effect="fade"
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <div className="flex justify-center items-center">
            <img src={slide.src} alt={slide.alt} width="90%" height={300} />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Slider;
