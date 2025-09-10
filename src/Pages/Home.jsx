import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Step1 from "../Components/Form/Step1";
import Step2 from "../Components/Form/Step2";
import Step3 from "../Components/Form/Step3";
import Step4 from "../Components/Form/Step4";

const MultiStepForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    feature1: "",
    feature2: "",
    interests1: "",
    interests2: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  // Validation function
  const validate = () => {
    if (step === 1) {
      if (!formData.name.trim()) {
        toast.error("Name is required");
        return false;
      }
      if (!formData.email.trim()) {
        toast.error("Email is required");
        return false;
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        toast.error("Email is invalid");
        return false;
      }
      if (!formData.message.trim()) {
        toast.error("Message is required");
        return false;
      }
    }

    if (step === 2) {
      if (!formData.feature1) {
        toast.error("Please select a feature!");
        return;
      }
      if (!formData.interests1) {
        toast.error("Write your interests!");
        return;
      }
    }

    if (step === 3) {
      if (!formData.feature2) {
        toast.error("Please select a feature!");
        return;
      }
      if (!formData.interests2) {
        toast.error("Write your interests!");
        return;
      }
    }

    return true;
  };

  const nextStep = () => {
    if (validate()) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className=" flex mt-12 justify-center bg-white">
      <div className="w-full max-w-2xl  shadow-md p-2 sm:p-4">
        <div className=" pb-2">
          <h2 className="text-center text-blue-600 font-medium mb-4">
            Multistep Form
          </h2>
          <h1 className="text-[28px] sm:text-[45px] font-semibold text-center mb-6">
            Give us your{" "}
            <span className="bg-blue-600 text-white px-2">feedback</span>
          </h1>
        </div>
        <div className="w-full max-w-xl  px-4 sm:px-16 mx-auto">
          <div className="flex items-center justify-between mb-6">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`flex-1 h-1 mx-1 rounded ${
                  step >= s ? "bg-blue-600" : "bg-gray-300"
                }`}
              ></div>
            ))}
          </div>

          {step === 1 && (
            <Step1 formData={formData} handleChange={handleChange} />
          )}
          {step === 2 && (
            <Step2 formData={formData} handleChange={handleChange} />
          )}
          {step === 3 && (
            <Step3 formData={formData} handleChange={handleChange} />
          )}
          {step === 4 && <Step4 />}

          {step < 4 && (
            <div className="flex justify-between mt-2">
              <button
                onClick={prevStep}
                disabled={step === 1}
                className={`px-4 py-2 rounded-3xl border ${
                  step === 1
                    ? "border-gray-300 text-gray-300 cursor-not-allowed"
                    : "border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition"
                }`}
              >
                Previous Step
              </button>

              <button
                onClick={nextStep}
                className="px-6 py-2 rounded-3xl bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                Next Step
              </button>
            </div>
          )}
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default MultiStepForm;
