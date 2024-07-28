'use client';

import Image from 'next/image';
import { useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GridContainer from '../components/grid';
import Button from '../components/button';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    id: 1,
    resume: "Espumas para Drinks",
    title: "O charme das espumas Begin®",
    image: "/assets/features/morango.png",
    description: "Elas que fazem total diferença na experiência e visual de cada drink, nossa linha é diversificada para  deixar seus clientes maravilhados com o sabor indescritível!"
  },
  {
    id: 2,
    resume: "Frutas para Drinks",
    title: "O frescor inexplicável das frutas Begin®",
    image: "/assets/products/frutas-vermelhas.png",
    description: "Selecionados minuciosamente para que seus clientes possam degustar Elas que fazem total diferença na experiência e visual de cada drink, nossa linha é diversificada para  deixar seus clientes maravilhados com o sabor indescritível!"
  },
  {
    id: 3,
    resume: "Xaropes para Drinks",
    title: "O doce que traz o sabor dos drinks está no xarope Begin® ",
    image: "/assets/products/frutas-vermelhas-garrafa.png",
    description: "Elas que fazem total diferença na experiência e visual de cada drink, nossa linha é diversificada para  deixar seus clientes maravilhados com o sabor indescritível!"
  }
];

export default function Features() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const toggleCard = (index: number) => {
    setOpenIndex(openIndex === index ? 0 : index);
  };

  return (
    <section className="relative min-h-screen mt-96 2xl:mt-[35rem] py-32">
      <Image
        src="/assets/features/background.svg"
        alt="Features background"
        width={200}
        height={700}
        className="absolute -top-44 2xl:-top-60 w-full"
      />
      <div className='bg-[#FDEBF3] max-w-[1440px] mx-auto relative'>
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
                  <div className="flex items-center gap-14 h-full p-6 text-[#E9EAEF]">
                    <span className='text-lg'>0{index + 1}</span>
                    <div className='flex flex-col max-w-[40%] gap-4'>
                      <h2 className="text-5xl font-light">{card.title}</h2>
                      <p>{card.description}</p>
                      <Button href='#contactForm' text="COMPRAR AGORA" />
                    </div>
                    <div className='bg-[#FAD6E6] max-h-[27.5rem] max-w-[27.5rem] rounded-[4rem] z-20'>
                      <Image src={card.image} width={664} height={664} alt='' className='w-[41.5rem] h-[31.5rem] -mt-[4rem] -ml-6' />
                    </div>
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
        width={2000}
        height={700}
        className="absolute -bottom-40 2xl:-bottom-60 w-full"
      />
    </section>
  );
}
