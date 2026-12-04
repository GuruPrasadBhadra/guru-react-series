import React, { forwardRef } from "react";
import { useId } from "react";

const Select = ({ options, label, classname = "", ...props }, ref) => {
  const Id = useId();

  return (
    <>
      <div className="w-full">
        <label htmlFor={Id} className={``}>
          {label && label}
        </label>
        <select
          ref={ref}
          id={Id}
          className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full ${classname}`}
        >
          {options &&
            options.map((option) => <option key={option}>{option}</option>)}
        </select>
      </div>
    </>
  );
};

export default forwardRef(Select);
