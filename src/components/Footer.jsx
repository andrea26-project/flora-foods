import React from "react";
import Container from "../ui/Container.jsx";

export default function Footer(){
  return (
    <footer className="border-t border-neutral-200 bg-white py-10">
      <Container className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-coral to-lemon" />
          <div className="text-sm font-bold">flora foods</div>
          <span className="text-xs text-neutral-500">© {new Date().getFullYear()}</span>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-600">
          <a href="#" className="hover:text-coral">Instagram</a>
          <a href="#" className="hover:text-coral">TikTok</a>
          <a href="#" className="hover:text-coral">Press</a>
          <a href="#" className="hover:text-coral">Wholesale</a>
        </div>
      </Container>
    </footer>
  );
}