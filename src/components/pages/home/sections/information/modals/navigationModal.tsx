import React, { type JSX } from "react";
import Modal from "../../../../../base/modal";

type BranchModalProps = {
  onClick?: () => void;
};
export const NavigationModal: React.FC<BranchModalProps> = ({
  onClick = () => {},
}): JSX.Element => {
  return (
    <div>
      <Modal title="لطفا محدوده مورد نظر خود را انتخاب کنید" onClose={onClick}>
        <div className="bg-white p-4 rounded-lg shadow-lg w-64">
          <h3 className="text-lg font-bold mb-4">انتخاب شعبه</h3>
          <ul>
            <li className="py-2 border-b cursor-pointer">شعبه شهرک غرب</li>
            <li className="py-2 border-b cursor-pointer">شعبه ونک</li>
            <li className="py-2 border-b cursor-pointer">شعبه پاسداران</li>
            <li className="py-2 cursor-pointer">شعبه تجریش</li>
          </ul>
        </div>
      </Modal>
    </div>
  );
};
