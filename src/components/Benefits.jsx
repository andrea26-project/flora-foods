import React from "react";
import Section from "../ui/Section.jsx";
import Container from "../ui/Container.jsx";
import Button from "../ui/Button.jsx";

const items = [
  { title:"Gut-friendly by design", desc:"We pair live cultures with gentle acids—easy-sipping pH, no harsh fizz." },
  { title:"Clean labels that win shelves", desc:"Short ingredients, big flavour. Packs & cans act like mini billboards." },
  { title:"Marketing baked in", desc:"Naming, tone, colours. Brand assets your audience wants to photograph." },
  { title:"Sampling that converts", desc:"Field-tested kits & UGC playbooks to turn curious sips into repeat buys." },
];

export default function Benefits(){
  return (
    <Section id="benefits" className="bg-gradient-to-b from-mint/40 via-white to-lilac/20">
      <Container>
        <div className="grid items-start gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">From science to shelf—made simple</h2>
            <p className="mt-3 text-neutral-700">We translate functional nutrition into friendly, high-conversion storytelling across packaging, POS, and socials.</p>
            <div className="mt-6 grid gap-4">
              {items.map((i) => (
                <div key={i.title} className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
                  <h3 className="font-bold text-neutral-900">{i.title}</h3>
                  <p className="mt-1 text-sm text-neutral-700">{i.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
            <h4 className="text-sm font-semibold text-coral">Evidence, simplified</h4>
            <p className="mt-2 text-sm text-neutral-700">Probiotic CFU: 3–5B per serve. Gentle acids, prebiotic fibre, no artificial sweeteners.</p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              {["CFU tested","Low sugar","Vegan","Gluten-free","Recyclable","Non-GMO"].map(b => (
                <div key={b} className="rounded-xl bg-lemon/70 px-3 py-2 text-sm font-semibold text-neutral-900">{b}</div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button as="a" href="#branding" variant="secondary">Explore Packaging</Button>
              <Button as="a" href="#stories">See Community</Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}