import type React from "react";
import type { JSX } from "react/jsx-runtime";
import AcceptanceBanner from "../../base/acceptanceBanner";
import Container from "../../base/container";
import Slider from "./sections/slider";
import Innformation from "./sections/information";
import Menu from "./sections/menu";

const HomePage: React.FC = (): JSX.Element => {
  return (
    <>
      <AcceptanceBanner />
      <Container>
        <Slider />
        <Innformation />
      </Container>
      <Menu />
    </>
  );
};

export default HomePage;
