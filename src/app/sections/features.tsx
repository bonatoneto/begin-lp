'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GridContainer from '../components/grid';
import Button from '../components/button';
import { FeatureCardMobile } from '../components/cardMobile';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    id: 1,
    resume: "Espumas para Drinks",
    title: "O charme das espumas Begin®",
    image: "/assets/features/morango.png",
    mobileImage: "/assets/features/morango-mobile.svg",
    description: "Elas que fazem total diferença na experiência e visual de cada drink, nossa linha é diversificada para  deixar seus clientes maravilhados com o sabor indescritível!",
    backgroundColor: "bg-[#542B3D]"
  },
  {
    id: 2,
    resume: "Frutas para Drinks",
    title: "O frescor inexplicável das frutas Begin®",
    image: "/assets/features/frutas-vermelhas.png",
    mobileImage: "/assets/features/morango-mobile.svg",
    description: "Selecionados minuciosamente para que seus clientes possam degustar Elas que fazem total diferença na experiência e visual de cada drink, nossa linha é diversificada para  deixar seus clientes maravilhados com o sabor indescritível!",
    backgroundColor: "bg-[#6C384F]"
  },
  {
    id: 3,
    resume: "Xaropes para Drinks",
    title: "O doce que traz o sabor dos drinks está no xarope Begin® ",
    image: "/assets/features/frutas-vermelhas-garrafa.png",
    mobileImage: "/assets/features/morango-mobile.svg",
    description: "Elas que fazem total diferença na experiência e visual de cada drink, nossa linha é diversificada para  deixar seus clientes maravilhados com o sabor indescritível!",
    backgroundColor: "bg-[#8F4A69]"
  }
];

export default function Features() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const toggleCard = (index: number) => {
    setOpenIndex(openIndex === index ? 0 : index);
  };

  return (
    <section className="relative mt-32 lg:mt-96 lg:py-32 bg-[#FDEBF3]">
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
          <ul className='max-w-full col-span-full flex gap-4 z-20 overflow-auto hide-scrollbar'>
            {cards.map((card, index) => (
              <React.Fragment key={card.id}>
                <li>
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
                        <div className="flex items-center gap-14 h-full p-6 text-[#E9EAEF]">
                        <span className='text-lg'>0{index + 1}</span>
                        <div className='flex flex-col max-w-[40%] gap-4'>
                          <h2 className="text-5xl font-light">{card.title}</h2>
                          <p>{card.description}</p>
                          <Button href='#contactForm' text="COMPRAR AGORA" />
                        </div>
                        <div className='max-h-[27.5rem] max-w-[27.5rem] rounded-[4rem] bg-reg-light z-20'>
                          <Image
                            className='w-[41.5rem] h-[31.5rem] -mt-[4rem] -ml-6'
                            src={card.image}
                            width={664}
                            height={664}
                            alt='imagem do produto'
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </li>
                <li className="flex w-full lg:hidden">
                  <FeatureCardMobile
                    title={card.title}
                    description={card.description}
                    image={card.mobileImage}
                    index={index}
                    bgColor={card.backgroundColor}
                  />
                </li>
              </React.Fragment>
            ))}
          </ul>
        </GridContainer>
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
