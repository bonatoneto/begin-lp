'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type CardType = {
  id: number;
  title: string;
  image: string;
  button: string | null;
};

const cards: CardType[] = [
  {
    id: 1,
    title: "O charme das espumas Begin®",
    image: "/assets/hero/red-fruits.png",
    button: "COMPRAR AGORA"
  },
  {
    id: 2,
    title: "Frutas para Drinks",
    image: "/assets/hero/limao-abacaxi.png",
    button: null
  },
  {
    id: 3,
    title: "Xarope para Drinks",
    image: "/assets/hero/limao.png",
    button: null
  }
];

export default function ExpandingCards() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(card, { flex: 1 }, {
            flex: 1,
            scrollTrigger: {
              trigger: card,
              start: "left center",
              end: "right center",
              scrub: true,
              onEnter: () => expandCard(index),
              onEnterBack: () => expandCard(index),
              onLeave: () => collapseCard(index),
              onLeaveBack: () => collapseCard(index - 1),
            },
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const expandCard = (index: number) => {
    cardsRef.current.forEach((card, i) => {
      if (card) {
        gsap.to(card, { flex: i === index ? 5 : 1, duration: 1 });
      }
    });
  };

  const collapseCard = (index: number) => {
    if (index < cardsRef.current.length && cardsRef.current[index]) {
      gsap.to(cardsRef.current[index], { flex: 1, duration: 1 });
    }
  };

  return (
    <section className="relative min-h-screen bg-pink-100 py-12">
      <div className="text-center py-12">
        <h2 className="text-4xl font-bold">Reduza o desperdício de insumos e maximize seus lucros</h2>
      </div>
      <div ref={containerRef} className="relative flex w-full max-w-6xl mx-auto space-x-4 overflow-x-auto snap-x snap-mandatory">
        {cards.map((card, index) => (
          <div
            key={card.id}
            ref={el => cardsRef.current[index] = el}
            className="card flex-none bg-purple-900 text-white rounded-lg p-6 transition-all duration-300 ease-in-out snap-center"
          >
            <div className="flex flex-col justify-between h-full">
              <div>
                <h3 className="text-xl font-semibold">{card.id}</h3>
                <p className="mt-2">{card.title}</p>
              </div>
              <img src={card.image} alt={card.title} className="mt-4" />
              {card.button && (
                <button className="mt-4 px-4 py-2 bg-green-500 text-white rounded-md">{card.button}</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
