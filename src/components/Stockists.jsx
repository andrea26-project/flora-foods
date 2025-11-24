import React from "react";
import Section from "../ui/Section.jsx";
import Container from "../ui/Container.jsx";
import Button from "../ui/Button.jsx";

const stockists = ["Livit Hub Cafe","Green Village Store","Island Grocer","Straits & Co.","Harbor Wholefoods","Kin Culture Club"];

export default function Stockists(){
  return (
    <Section id="stockists">
      <Container>
        <div className="grid items-start gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Find us on shelves</h2>
            <p className="mt-3 text-neutral-700">Now serving in select cafés, co-working hubs, and boutique grocers.</p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {stockists.map((s) => (
                <div key={s} className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-center text-sm font-semibold text-neutral-800 shadow-sm">{s}</div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
            <h3 className="font-bold text-neutral-900">Wholesale & Partnerships</h3>
            <p className="mt-2 text-sm text-neutral-700">Tastings, co-branded activations, and wellness collabs. Plug-and-play kits for your first order.</p>
            <ul className="mt-3 list-disc pl-5 text-sm text-neutral-700">
              <li>Starter order: 3 core SKUs</li>
              <li>Counter-top display + tasting guide</li>
              <li>UGC prompts & story templates</li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button as="a" href="#cta">Request Wholesale Catalogue</Button>
              <Button as="a" href="#cta" variant="secondary">Get Sample Pack</Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}