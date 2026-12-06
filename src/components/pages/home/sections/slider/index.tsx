import React, { type JSX } from "react";
import ImageSlider from "../../../../base/imageSlider";

export const Slider: React.FC = (): JSX.Element => {
  return (
    <div>
      <ImageSlider
        slidesPerView={1}
        slides={[
          {
            id: 1,
            src: "/assets/images/slide1.jpg",
            alt: "banner1",
          },
          {
            id: 2,
            src: "/assets/images/slide2.jpg",
            alt: "banner2",
          },
          { id: 3, src: "/assets/images/slide3.jpg", alt: "banner3" },
          { id: 4, src: "/assets/images/slide4.jpg", alt: "banner4" },
        ]}
      />
    </div>
  );
};

export default Slider;
