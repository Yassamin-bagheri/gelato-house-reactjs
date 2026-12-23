import type React from "react";
import type { JSX } from "react/jsx-runtime";

type LogoProps = {
  size?: "Xsmall" | "small" | "medium" | "large";
};

const sizes = {
  Xsmall: { width: 40, height: 40 },
  small: { width: 50, height: 50 },
  medium: { width: 70, height: 70 },
  large: { width: 100, height: 100 },
};

const Logo: React.FC<LogoProps> = ({ size = "medium" }): JSX.Element => {
  return (
    <img
      src="/assets/images/logo.png"
      width={sizes[size].width}
      height={sizes[size].height}
    />
  );
};

export default Logo;
