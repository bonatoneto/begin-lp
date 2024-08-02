/* eslint-disable @next/next/no-img-element */
'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GridContainer from '../components/grid';
import Button from '../components/button';
import { FeatureCardMobile } from '../components/cardMobile';
import morango from '/public/assets/features/morango.png';
import morangoMobile from '/public/assets/features/morango-mobile.svg';
import frutasVermelhas from '/public/assets/features/frutas-vermelhas.png'
import frutasVermelhasMobile from '/public/assets/features/morango-mobile.svg'
import garrafa from '/public/assets/features/frutas-vermelhas-garrafa.png'
import garrafaMobile from '/public/assets/features/morango-mobile.svg'

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    id: 1,
    resume: "Espumas para Drinks",
    title: "O charme das espumas Begin®",
    image: morango,
    mobileImage: morangoMobile,
    description: "Elas que fazem total diferença na experiência e visual de cada drink, nossa linha é diversificada para  deixar seus clientes maravilhados com o sabor indescritível!",
    backgroundColor: "bg-[#542B3D]",
    productBackgroundColor: "bg-[#FAD6E6]",
  },
  {
    id: 2,
    resume: "Frutas para Drinks",
    title: "O frescor inexplicável das frutas Begin®",
    image: frutasVermelhas,
    mobileImage: frutasVermelhasMobile,
    description: "Selecionados minuciosamente para que seus clientes possam degustar Elas que fazem total diferença na experiência e visual de cada drink, nossa linha é diversificada para  deixar seus clientes maravilhados com o sabor indescritível!",
    backgroundColor: "bg-[#6C384F]",
    productBackgroundColor: "bg-[#FDEBF3]",
  },
  {
    id: 3,
    resume: "Xaropes para Drinks",
    title: "O doce que traz o sabor dos drinks está no xarope Begin® ",
    image: garrafa,
    mobileImage: garrafaMobile,
    description: "Elas que fazem total diferença na experiência e visual de cada drink, nossa linha é diversificada para  deixar seus clientes maravilhados com o sabor indescritível!",
    backgroundColor: "bg-[#8F4A69]",
    productBackgroundColor: "bg-[#FDEBF3]",
  }
];

export default function Features() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const toggleCard = (index: number) => {
    setOpenIndex(openIndex === index ? 0 : index);
  };

  return (
    <section
      id="features"
      className="relative mt-32 lg:mt-96 lg:py-32 bg-[#FDEBF3]"
    >
      <Image
        src="/assets/features/background.svg"
        alt="Features background"
        width={200}
        height={700}
        className="absolute -top-24 w-full md:-top-44 3xl:-top-56"
      />
      <div className='bg-[#FDEBF3] max-w-[1440px] mx-auto relative'>
        <GridContainer className='gap-y-4 lg:gap-y-14'>
          <div className='max-w-[80%] col-span-full z-20 lg:max-w-full'>
            <h2 className='text-start text-[40px] leading-10 text-secondary font-black lg:text-center lg:text-6xl'>
              Reduza o desperdício de insumos e maximize seus lucros
            </h2>
          </div>
          <ul className='max-w-full col-span-full flex gap-1 z-50'>
            {cards.map((card, index) => (
              <li key={card.id}>
                <div
                  className={`hidden lg:block ${card.backgroundColor} h-[720px] p-4 text-white rounded-lg ${openIndex === index ? 'w-full' : 'w-20'}`}
                >
                  <div
                    className={`flex flex-col justify-between items-center h-full ${openIndex === index && 'hidden'} cursor-pointer`}
                    onClick={() => toggleCard(index)}
                  >
                    <span>0{index + 1}</span>
                    <h2 className="text-xl font-bold vertical-text rotate-180">
                      {openIndex === index ? card.title : card.resume}
                    </h2>
                  </div>
                  {openIndex === index && (
                      <div className="flex items-center gap-8 xl:gap-14 h-full p-6 text-[#E9EAEF]">
                      <span className='text-lg'>0{index + 1}</span>
                      <div className='flex flex-col max-w-[40%] gap-4'>
                        <h2 className="text-5xl font-light">{card.title}</h2>
                        <p>{card.description}</p>
                        <Button href='#contactForm' text="COMPRAR AGORA" />
                      </div>
                        <div className={`relative lg:h-[22rem] xl:h-[27.5rem] w-[27.5rem] rounded-[4rem] ${card.productBackgroundColor} z-20`}>
                          <Image
                            className='absolute bottom-0 right-0 lg:min-w-[400px] xl:min-w-[500px] rounded-br-[4rem] z-30'
                            src={card.image}
                            alt='imagem do produto'
                          />
                        </div>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </GridContainer>
        <ul className="relative flex w-full gap-2 overflow-auto hide-scrollbar z-40 lg:hidden">
          {cards.map((card, index) => (
            <li key={card.id} className="flex w-full lg:hidden first:ml-6 last:mr-6">
              <FeatureCardMobile
                title={card.title}
                description={card.description}
                image={card.mobileImage}
                index={index}
                bgColor={card.backgroundColor}
                productBgColor={card.productBackgroundColor}
              />
          </li>
          ))}
        </ul>
      </div>
      <Image
        src="/assets/features/background-b.png"
        alt="Features background"
        width={2000}
        height={700}
        className="absolute w-full -bottom-20 sm:-bottom-24 md:-bottom-40 lg:-bottom-60"
      />
    </section>
  );
}
