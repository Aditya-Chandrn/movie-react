import React from "react";

const Badge = ({ text }) => {
  return (
    <div className="rounded-lg shadow-lg text-neutral-600 bg-neutral-300 w-fit px-2 py-0.5 text-sm font-semibold">
      {text}
    </div>
  );
};

export default Badge;
