import type { PropsWithChildren } from "react";
import type React from "react";
import type { JSX } from "react/jsx-runtime";

const Container: React.FC<PropsWithChildren> = ({ children }): JSX.Element => {
  return <div className="max-w-7xl mx-auto px-2 md:p-5">{children}</div>;
};

export default Container;
