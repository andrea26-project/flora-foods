import React from "react";
export default function Pill({ children }){
  return <span className="inline-flex items-center rounded-full bg-lemon px-3 py-1 text-xs font-semibold text-neutral-900">{children}</span>;
}