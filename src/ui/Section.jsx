import React from "react";
export default function Section({ id, className = "", children }){
  return <section id={id} className={`py-16 md:py-24 ${className}`}>{children}</section>;
}