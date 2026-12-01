import { Header } from "./header";
// import { Footer } from "./footer";
import React from "react";

export const Layout: React.FC<React.PropsWithChildren> = ({ children }) => {
  return (
    <React.Fragment>
      <Header />
      <main>{children}</main>
      {/* <Footer /> */}
    </React.Fragment>
  );
};
