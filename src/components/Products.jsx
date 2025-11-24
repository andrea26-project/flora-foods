import React, { useState } from "react";
import Section from "../ui/Section.jsx";
import Container from "../ui/Container.jsx";
import Button from "../ui/Button.jsx";
import Pill from "../ui/Pill.jsx";

import glowBites from "../assets/glow-bites-matcha.jpg";
import proteinPuffs from "../assets/protein-puffs-cacao.jpg";
import liveSoda from "../assets/live-soda-ginger-lime.jpg";
import kefirTonic from "../assets/kefir-tonic-pineapple-mint.jpg";

const products = [
  {
    id: "snack-1",
    name: "Glow Bites — Matcha & Coconut",
    short: "Crunchy oat clusters with green-tea antioxidants.",
    desc: "Crunchy oat clusters with stone-ground matcha, toasted coconut, and oats baked low-and-slow.",
    badge: "#low-sugar",
    img: glowBites,
    highlights: [
      "Under 5g sugar per serve",
      "Matcha + coconut for feel-good energy",
      "No artificial colours or sweeteners",
    ],
    nutritionSummary: "Approx. 120 kcal · 4.2g sugar · 5g protein · 4g fibre",
    nutritionFacts: {
      serving: "Per 30g serve",
      calories: 120,
      protein: "5g",
      fat: "4g",
      carbs: "14g",
      sugar: "4.2g",
      fibre: "4g",
    },
  },
  {
    id: "snack-2",
    name: "Protein Puffs — Cacao & Sea Salt",
    short: "10g plant protein per pack. Real cacao, real crunch.",
    desc: "Airy baked puffs with pea protein, real cacao, and a light sea-salt finish.",
    badge: "#plant-protein",
    img: proteinPuffs,
    highlights: [
      "10g plant protein",
      "Baked, not fried",
      "Rich cacao flavour without heaviness",
    ],
    nutritionSummary: "Approx. 130 kcal · 2.8g sugar · 10g protein · 3g fibre",
    nutritionFacts: {
      serving: "Per 30g serve",
      calories: 130,
      protein: "10g",
      fat: "3.5g",
      carbs: "12g",
      sugar: "2.8g",
      fibre: "3g",
    },
  },
  {
    id: "drink-1",
    name: "Live Soda — Ginger Lime",
    short: "Lightly sparkling with 3B CFU live cultures.",
    desc: "Crisp ginger, bright lime, and billions of live cultures in a light, modern soda.",
    badge: "#probiotics",
    img: liveSoda,
    highlights: [
      "3B CFU live cultures per can",
      "Low sugar, no stevia aftertaste",
      "Brewed with real ginger + lime",
    ],
    nutritionSummary: "Approx. 25 kcal · 4g sugar · Live cultures",
    nutritionFacts: {
      serving: "Per 330ml can",
      calories: 25,
      protein: "0g",
      fat: "0g",
      carbs: "6g",
      sugar: "4g",
      fibre: "0g",
    },
  },
  {
    id: "drink-2",
    name: "Kefir Tonic — Pineapple Mint",
    short: "Tropical tang meets cooling mint. 4g sugar per can.",
    desc: "Slow-fermented kefir tonic with pineapple, mint, and a soft sparkle.",
    badge: "#gut-happy",
    img: kefirTonic,
    highlights: [
      "Live kefir cultures",
      "Ultra-refreshing tropical profile",
      "Easy to pair with food or on its own",
    ],
    nutritionSummary: "Approx. 30 kcal · 4g sugar · Live cultures",
    nutritionFacts: {
      serving: "Per 330ml can",
      calories: 30,
      protein: "1g",
      fat: "0g",
      carbs: "7g",
      sugar: "4g",
      fibre: "0g",
    },
  },
];

/** Shared floating modal for both "details" and "nutrition" */
function ProductModal({ state, onClose }) {
  if (!state || !state.type || !state.product) return null;

  const { type, product } = state;

  const handleBackdrop = () => onClose();

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 px-4 sm:px-6"
      onClick={handleBackdrop}
    >
      <div
        className="relative z-50 w-full max-w-xl overflow-hidden rounded-3xl border border-neutral-200/80 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Accent bar */}
        <div className="h-1 w-full bg-gradient-to-r from-coral via-lemon to-skyish" />

        {type === "details" && (
          <div className="grid items-start gap-4 p-5 sm:p-6 sm:grid-cols-[1.1fr,1.6fr]">
            {/* Image + tag */}
            <div className="flex flex-col gap-3">
              <div className="overflow-hidden rounded-2xl border border-neutral-100 bg-neutral-50">
                <img
                  src={product.img}
                  alt={product.name}
                  className="h-40 w-full object-cover"
                />
              </div>
              <Pill>{product.badge}</Pill>
            </div>
            {/* Content */}
            <div className="space-y-2">
              <h3 className="text-lg font-extrabold text-neutral-900">
                {product.name}
              </h3>
              <p className="text-sm text-neutral-700">{product.desc}</p>
              {product.highlights && (
                <ul className="mt-2 space-y-1.5 text-sm text-neutral-800">
                  {product.highlights.map((h, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-coral" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
              {product.nutritionSummary && (
                <p className="mt-3 text-xs font-medium uppercase tracking-wide text-neutral-500">
                  {product.nutritionSummary}
                </p>
              )}
            </div>
          </div>
        )}

        {type === "nutrition" && (
          <div className="p-5 sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-extrabold text-neutral-900">
                  {product.name}
                </h3>
                <p className="text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                  Nutrition facts
                </p>
              </div>
              <Pill>{product.badge}</Pill>
            </div>

            {/* Simple label-style block */}
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 text-xs text-neutral-900">
              <div className="mb-1 flex items-baseline justify-between">
                <span className="font-semibold">
                  Serving size
                </span>
                <span>{product.nutritionFacts?.serving}</span>
              </div>
              <div className="my-2 h-px bg-neutral-300" />
              <div className="mb-1 flex items-baseline justify-between text-sm">
                <span className="font-bold">Calories</span>
                <span className="text-lg font-extrabold">
                  {product.nutritionFacts?.calories}
                </span>
              </div>
              <div className="my-1 h-px bg-neutral-300" />
              <div className="grid grid-cols-2 gap-y-1.5 text-[11px]">
                <span>Protein</span>
                <span className="text-right font-semibold">
                  {product.nutritionFacts?.protein}
                </span>
                <span>Total Fat</span>
                <span className="text-right font-semibold">
                  {product.nutritionFacts?.fat}
                </span>
                <span>Carbohydrates</span>
                <span className="text-right font-semibold">
                  {product.nutritionFacts?.carbs}
                </span>
                <span>of which Sugars</span>
                <span className="text-right font-semibold">
                  {product.nutritionFacts?.sugar}
                </span>
                <span>Fibre</span>
                <span className="text-right font-semibold">
                  {product.nutritionFacts?.fibre}
                </span>
              </div>
            </div>

            <p className="mt-3 text-[10px] text-neutral-500">
              Indicative values for portfolio/demo purposes. Adjust to match your
              final lab-tested panel.
            </p>
          </div>
        )}

        {/* Footer actions */}
        <div className="flex items-center justify-between gap-3 border-t border-neutral-100 px-5 py-3 sm:px-6">
          <span className="text-[10px] text-neutral-500">
            Ready-to-stock formats for cafés, studios & modern retailers.
          </span>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="md"
              className="text-xs sm:text-sm"
              as="a"
              href="#cta"
            >
              Stock this
            </Button>
            <Button
              size="md"
              className="text-xs sm:text-sm"
              onClick={onClose}
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card({ item, onLearnMore, onNutrition }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
      <img
        src={item.img}
        alt={item.name}
        className="h-56 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        loading="lazy"
      />
      <div className="space-y-2 p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-neutral-900">
            {item.name}
          </h3>
          <Pill>{item.badge}</Pill>
        </div>
        <p className="text-sm text-neutral-700">
          {item.short}
        </p>
        <div className="flex items-center gap-2 pt-2">
          <Button
            size="md"
            onClick={() => onLearnMore(item)}
          >
            Learn More
          </Button>
          <Button
            size="md"
            variant="secondary"
            onClick={() => onNutrition(item)}
          >
            Nutrition
          </Button>
        </div>
      </div>
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(600px 200px at 80% 0%, rgba(251,113,133,0.15), transparent)",
        }}
      />
    </div>
  );
}

export default function Products() {
  const [modalState, setModalState] = useState({ type: null, product: null });

  const openDetails = (product) =>
    setModalState({ type: "details", product });

  const openNutrition = (product) =>
    setModalState({ type: "nutrition", product });

  const closeModal = () =>
    setModalState({ type: null, product: null });

  return (
    <Section id="products">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Snack bright. Sip live.
          </h2>
          <p className="mt-3 text-neutral-700">
            A tight edit of flavours your team can actually keep in stock. Designed for real life and real shelves.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p) => (
            <Card
              key={p.id}
              item={p}
              onLearnMore={openDetails}
              onNutrition={openNutrition}
            />
          ))}
        </div>
      </Container>

      <ProductModal state={modalState} onClose={closeModal} />
    </Section>
  );
}
