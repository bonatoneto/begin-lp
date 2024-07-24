'use client';

import Image from 'next/image';
import { useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GridContainer from '../components/grid';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    id: 1,
    title: "O charme das espumas Begin®",
    image: "/assets/hero/red-fruits.png",
    button: "COMPRAR AGORA",
    description: "Essa é a famosa texturização que faz diferença na experiência visual de cada drink, nossa linha é desenvolvida para deixar seus clientes maravilhados com o sabor inconfundível!"
  },
  {
    id: 2,
    title: "Frutas para Drinks",
    image: "/assets/hero/limao-abacaxi.png",
    button: null,
    description: "As frutas frescas são a base perfeita para qualquer drink, garantindo um sabor autêntico e refrescante."
  },
  {
    id: 3,
    title: "Xarope para Drinks",
    image: "/assets/hero/limao.png",
    button: null,
    description: "Nossos xaropes são feitos com ingredientes naturais para dar aquele toque especial e único ao seu drink."
  }
];

export default function Features() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const toggleCard = (index: number) => {
    setOpenIndex(openIndex === index ? 0 : index);
  };

  return (
    <section className="relative min-h-screen py-10">
      <Image
        src="/assets/features/background.svg"
        alt="Features background"
        width={1440}
        height={700}
        className="absolute left-0 right-0 mx-auto"
      />
      <div className='bg-[#FDEBF3] mt-36 py-32 max-w-[1440px] mx-auto'>
        <GridContainer className='gap-y-14'>
          <div className='col-span-full z-20 '>
            <h2 className='text-6xl text-secondary font-black text-center'>Reduza o desperdício de insumos e maximize seus lucros</h2>
          </div>
          <div className='col-span-full flex gap-4 z-20'>
            {cards.map((card, index) => (
              <div key={card.id} className={`bg-[#542B3D] h-[720px]  p-4 text-white rounded-lg ${openIndex === index ? 'w-full' : 'w-20'}`}>
                <div className={`flex flex-col justify-between items-center h-full ${openIndex === index && 'hidden'}`} onClick={() => toggleCard(index)}>
                  <span>0{index + 1}</span>
                  <h2 className="text-xl font-bold vertical-text">{card.title}</h2>
                </div>
                {openIndex === index && (
                  <div className="flex">
                    <span>0{index}</span>
                    <p className="text-base md:w-2/3">{card.description}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </GridContainer>
      </div>
      <Image
        src="/assets/features/background-b.png"
        alt="Features background"
        width={1440}
        height={700}
        className="absolute -bottom-40 left-0 right-0 mx-auto"
      />
    </section>
  );
}
