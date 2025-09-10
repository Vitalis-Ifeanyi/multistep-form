import React from "react";

const Step1 = ({ formData, handleChange }) => {
  return (
    <>
      <p className="text-sm text-blue-600 mb-2 font-semibold">Step 1/4</p>
      <h3 className="font-semibold mb-1">
        Enter your Name and Email to Begin!
      </h3>
      <p className="text-gray-500 text-xs mb-4">
        Lorem ipsum is placeholder text.
      </p>
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-1 block">Name</label>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-gray-100 p-3 rounded mb-2 focus:outline-blue-600"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-gray-100 p-3 rounded mb-2 focus:outline-blue-600"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">Message</label>
          <textarea
            name="message"
            placeholder="Message"
            value={formData.message}
            onChange={handleChange}
            className="w-full  h-32 bg-gray-100 p-3 rounded mb-2 resize-none focus:outline-blue-600"
          />
        </div>
      </div>
    </>
  );
};

export default Step1;
