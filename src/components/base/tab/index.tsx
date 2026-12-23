import type React from "react";
import type { JSX } from "react";

const Tab: React.FC = (): JSX.Element => {
  return (
    <ul className="flex [&_li]:w-full [&_li]:text-center bg-gray-200 py-0.5 rounded-3xl [&_li]:p-2 [&_li]:font-normal">
      <li className="bg-primary-600 rounded-3xl text-gray-100 ">منوی سفارش</li>
      <li>اطلاعات مجموعه</li>
    </ul>
  );
};

export default Tab;
