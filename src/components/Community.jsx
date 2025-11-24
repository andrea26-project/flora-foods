import React from "react";
import Section from "../ui/Section.jsx";
import Container from "../ui/Container.jsx";

const testimonials = [
  { quote: "Feels indulgent but clean—my 3pm slump is officially cancelled.", name: "Jamie L.", tag: "Cafe Owner, Perth" },
  { quote: "Our community loved the launch sampling. The ginger-lime is a hit!", name: "Raditya", tag: "Wellness Studio, Bali" },
  { quote: "A brand that understands design, flavour, and function. Rare.", name: "Saskia", tag: "Retail Buyer" },
];

export default function Community(){
  return (
    <Section id="stories" className="bg-gradient-to-b from-white to-skyish/10">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Loved IRL</h2>
          <p className="mt-3 text-neutral-700">From yoga studios to beach cafés, our snacks and sips show up where wellness actually happens.</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, idx) => (
            <figure key={idx} className="flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
              <blockquote className="text-neutral-800">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-neutral-900">{t.name} <span className="font-normal text-neutral-600">— {t.tag}</span></figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  );
}