import React from "react";

const Step2 = ({ formData, handleChange }) => {
  return (
    <div>
      <p className="text-sm text-blue-600 font-medium">Step 2/4</p>
      <h2 className=" font-bold mt-2">
        Which feature are you most interested in?
      </h2>
      <p className="text-gray-500 text-sm mb-4">
        Lorem ipsum is placeholder text.
      </p>

      <label className="block mb-2 text-sm font-medium">Choose Option</label>
      <select
        name="feature1"
        value={formData.feature1}
        onChange={handleChange}
        className="w-full bg-gray-100 p-3 rounded mb-4 focus:outline-blue-600"
      >
        <option value="" className="text-gray-300">
          Select One
        </option>
        <option value="design">Good</option>
        <option value="performance">Better</option>
        <option value="usability">Best</option>
      </select>

      <label className="block mb-2 text-sm font-medium">Message</label>
      <textarea
        name="interests1"
        placeholder="Message"
        value={formData.interests1}
        onChange={handleChange}
        className="w-full h-32 bg-gray-100 p-3 rounded mb-2 resize-none focus:outline-blue-600"
      />
    </div>
  );
};

export default Step2;
