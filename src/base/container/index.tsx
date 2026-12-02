import type { PropsWithChildren } from "react";
import type React from "react";
import type { JSX } from "react/jsx-runtime";

const Container: React.FC<PropsWithChildren> = ({ children }): JSX.Element => {
  return <div className="max-w-7xl mx-auto">{children}</div>;
};

export default Container;
