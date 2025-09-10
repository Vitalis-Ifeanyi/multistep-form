import React from "react";
import successImage from "/success_tick.png";

const Step4 = () => {
  return (
    <div className="text-center flex flex-col items-center justify-center gap-2">
      <img
        src={successImage}
        alt="Success"
        className="mx-auto mb-4 w-40 h-40"
      />
      <p className="text-blue-600 font-semibold text-2xl">
        Form Submitted Successfully
      </p>
    </div>
  );
};

export default Step4;
