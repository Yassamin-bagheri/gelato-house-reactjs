import type React from "react";
import type { JSX } from "react/jsx-runtime";
import AcceptanceBanner from "../../base/acceptanceBanner";
import Slider from "../../base/slider";

const HomePage: React.FC = (): JSX.Element => {
  return (
    <div>
      <AcceptanceBanner />
      <Slider
        slidesPerView={1}
        slides={[
          {
            id: 1,
            src: "/assets/images/slide1.jpg",
            alt: "gelato",
          },
          {
            id: 2,
            src: "	",
            alt: "",
          },
          { id: 3, src: "", alt: "" },
          { id: 4, src: "", alt: "" },
        ]}
      />
    </div>
  );
};

export default HomePage;
