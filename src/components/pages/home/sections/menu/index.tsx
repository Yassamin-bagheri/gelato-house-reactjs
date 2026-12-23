import type { JSX } from "react";
import type React from "react";
import Tab from "../../../../base/tab";

const Menu: React.FC = (): JSX.Element => {
  return (
    <div className="bg-gray-50 rounded-xl p-3.5">
      <Tab />
    </div>
  );
};

export default Menu;
