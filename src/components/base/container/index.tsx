import type { JSX, PropsWithChildren } from "react";

const Container: React.FC<PropsWithChildren> = ({ children }): JSX.Element => {
  return <div className="max-w-7xl mx-auto px-3 md:p-2">{children}</div>;
};

export default Container;
