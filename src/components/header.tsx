// header section
import type React from "react";
import { Button } from "../base/button";
import Logo from "../base/logo";
import Container from "../base/container";

export const Header: React.FC = () => {
  return (
    <header>
      <Container>
        <div className="flex justify-between items-center px-6 py-2">
          <div>
            <Logo />
          </div>

          <div className="[&>Button]:mr-2 flex items-center">
            <div className="hidden md:flex">
              <Button
                variant="text"
                color="secondary"
                onClick={() => {
                  console.log("hello");
                }}
              >
                سفارش اینترنتی
              </Button>

              <Button
                variant="text"
                color="secondary"
                onClick={() => {
                  console.log("hello");
                }}
              >
                قوانین سایت
              </Button>
            </div>
            <Button
              variant="contained"
              color="primary"
              onClick={() => {
                console.log("hello");
              }}
            >
              ورود
            </Button>
          </div>
        </div>
      </Container>
    </header>
  );
};
