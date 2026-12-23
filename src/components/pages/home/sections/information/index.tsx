import React, { useState, type JSX } from "react";
import { Button } from "../../../../base/button";
import { ArrowBottom } from "../../../../icons/ArrowBottom";
import { NavigationModal } from "./modals/navigationModal";
import { BranchModal } from "./modals/branchModal";
import SvgHandBag from "../../../../icons/HandBag";
import SvgMotorCycle from "../../../../icons/MotorDelivery";

const Information: React.FC = (): JSX.Element => {
  const [isBranchModalShow, setIsBranchModalShow] = useState<boolean>(false);
  const [isNavigationModalShow, setIsNavigationModalShow] =
    useState<boolean>(false);

  const closeModals = () => {
    setIsBranchModalShow(false);
    setIsNavigationModalShow(false);
  };

  return (
    <div className="flex flex-col md:flex-row justify-between py-12 gap-5">
      <div className="flex gap-3 justify-evenly items-center md:justify-start md:items-end">
        <div className="flex-1.5">
          <Button
            variant="contained"
            onClick={() => setIsBranchModalShow(true)}
            size="small"
            icon={<ArrowBottom className="mt-1 mr-1" />}
            color="info"
            fullWidth
          >
            شعبه شهرک غرب
          </Button>
        </div>
        <div className="flex-2">
          <Button
            variant="contained"
            size="small"
            onClick={() => setIsNavigationModalShow(true)}
            icon={<ArrowBottom className="mt-1 mr-1" />}
            color="info"
            fullWidth
            disabled
          >
            محدوده سرویس‌دهی پیک
          </Button>
        </div>
      </div>
      <div className="flex py-2 px-14 justify-between border border-gray-200 rounded-2xl bg-gray-50">
        <div className="flex items-center gap-2">
          <SvgHandBag className="text-4xl" />
          <div>
            <h3>تا 15 دقیقه</h3>
            <h4 className="text-gray-500 font-light text-sm">تحویل حضوری</h4>
          </div>
        </div>
        <div className="w-[0.5px] h-full bg-gray-400 mx-4"></div>

        <div className="flex items-center gap-2">
          <SvgMotorCycle className="text-4xl" />
          <div>
            <h3>تا 120 دقیقه</h3>
            <h4 className="text-gray-500 font-light text-sm">ارسال با پیک</h4>
          </div>
        </div>
      </div>

      {isBranchModalShow && <BranchModal onClick={closeModals} />}
      {isNavigationModalShow && <NavigationModal onClick={closeModals} />}
    </div>
  );
};

export default Information;
