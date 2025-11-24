import React from "react";
export default function Tag({ children }){
  return (
    <span className="inline-flex items-center rounded-full border border-pink-200 bg-pink-50/70 px-3 py-1 text-xs font-medium text-pink-700 shadow-sm backdrop-blur">
      {children}
    </span>
  );
}