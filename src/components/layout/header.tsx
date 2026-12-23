import { Button } from "../base/button";
import Container from "../base/container";
import Logo from "../base/logo";
import { ThreeLineMenu } from "../icons/ThreeLineMenu";

export const Header: React.FC = () => {
  return (
    <header>
      <Container>
        <div className="flex justify-between items-center pb-7 md:pb-2 pt-3">
          <div className="flex items-center gap-2.5">
            <ThreeLineMenu stroke="#000" className="md:hidden" />
            <div className="md:hidden">
              <Logo size="Xsmall" />
            </div>
            <div className="hidden md:flex">
              <Logo size="small" />
            </div>
          </div>
          <div className="[&>Button]:mr-2 flex items-center">
            <div className="hidden md:flex">
              <Button
                variant="text"
                color="primary"
                onClick={() => {
                  console.log("Hello");
                }}
              >
                سفارش اینترنتی
              </Button>
              <Button
                variant="text"
                color="primary"
                onClick={() => {
                  console.log("Hello");
                }}
              >
                قوانین سایت
              </Button>
            </div>
            <Button
              variant="contained"
              color="primary"
              onClick={() => {
                console.log("Hello");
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
