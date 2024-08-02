'use client'

import { useState } from 'react';
import Image from 'next/image';
import GridContainer from '../components/grid';
import Button from '../components/button';

export default function Products() {
  const [activeTab, setActiveTab] = useState('XAROPES');

  const XaropeTexts = ["* 750ML rende até 20 drinks com 50ml de fruta", " * 1 litro rende até 30 drinks com 50ml de fruta"];
  const EspumasTexts = ["* 240 gramas rende até 12 drinks"];
  const FrutasTexts = ["* 1 litro rende até 20 drinks com 50ml de fruta "];

  const generateSpans = (count: number, texts: string[]) => {
    const spans = [];
    let lastText = null;
    for (let i = 0; i < count; i++) {
      let nextText = texts[i % texts.length];
      if (nextText === lastText) {
        nextText = texts[(i + 1) % texts.length];
      }
      spans.push(<span key={i} className='text-[#E9EAEF] text-xs md:text-base'>{nextText.toUpperCase()}</span>);
      lastText = nextText;
    }
    return spans;
  };

  return (
    <section className="pt-16 md:pt-32 lg:pt-48" id="products">
      <GridContainer>
        <div className='col-span-full flex justify-center items-center flex-col gap-4'>
          <h2 className='text-secondary text-[2.5rem] md:text-[4rem] leading-[120%] font-bold text-start md:text-center max-w-[90%]'>
            Confira nosso portfólio de produtos para o seu bar ou restaurante
          </h2>
          <p className='text-base md:text-2xl text-start md:text-center text-secondary max-w-[90%]'>
            Nossos insumos são cuidadosamente selecionados para ajudar você a reduzir o desperdício, aumentar o lucro por drinks e padronizar suas receitas.
            <span className='font-bold'> Com ingredientes de alta qualidade e medidas precisas, você terá mais sabor e mais sucesso em seu bar.</span>
          </p>
        </div>
      </GridContainer>

      <div className="flex flex-col items-center mt-11 mb-11 lg:mt-20 lg:mb-10">
        <div className="rounded-[4rem] bg-[#E9EAEF] p-2 cursor-pointer flex items-center text-xs md:text-base">
          <ul className='flex font-bold'>
            <li className={`px-4 md:px-8 py-2 ${activeTab === 'XAROPES' ? 'text-white bg-[#252A61] rounded-[4rem]' : 'text-gray-500'}`} onClick={() => setActiveTab('XAROPES')}>XAROPES</li>
            <hr className="bg-[#C0C0C0] mx-4 w-[2px] h-6 self-center" />
            <li className={`px-4 md:px-8 py-2 ${activeTab === 'ESPUMAS' ? 'text-white bg-[#252A61] rounded-[4rem]' : 'text-gray-500'}`} onClick={() => setActiveTab('ESPUMAS')}>ESPUMAS</li>
            <hr className="bg-[#C0C0C0] mx-4 w-[2px] h-6 self-center" />
            <li className={`px-4 md:px-8 py-2 ${activeTab === 'FRUTAS' ? 'text-white bg-[#252A61] rounded-[4rem]' : 'text-gray-500'}`} onClick={() => setActiveTab('FRUTAS')}>FRUTAS</li>
          </ul>
        </div>

        <div className={`${activeTab === 'XAROPES' ? 'block' : 'hidden'}`}>
          <GridContainer className="col-span-full mt-20 gap-x-4 xl:gap-x-8 gap-y-16">
            <div className='col-span-2 md:cols-span-4 lg:col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#FFF0C8] rounded-[3rem] relative h-[18rem] lg:h-[15rem] xl:h-[18rem] max-w-[18rem] w-full'>
                <Image src='/assets/products/x-limao.png' alt='Xarope Limão Siciliano' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Limão Siciliano<br /> 750 ml</p>
            </div>

            <div className='col-span-2 md:cols-span-4 lg:col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#FDEBF3] rounded-[3rem] relative h-[18rem] lg:h-[15rem] xl:h-[18rem] max-w-[18rem] w-full'>
                <Image src='/assets/products/x-frutas-vermelhas.png' alt='Xarope Flutas Vermelhas' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Frutas Vermelhas<br /> 750 ml</p>
            </div>

            <div className='col-span-2 md:cols-span-4 lg:col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#E5EAF6] rounded-[3rem] relative h-[18rem] lg:h-[15rem] xl:h-[18rem] max-w-[18rem] w-full'>
                <Image src='/assets/products/x-limao.png' alt='Xarope Gengibre e Limão' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Gengibre e limão<br /> 750 ml</p>
            </div>

            <div className='col-span-2 md:cols-span-4 lg:col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#E6F5E9] rounded-[3rem] relative h-[18rem] lg:h-[15rem] xl:h-[18rem] max-w-[18rem] w-full'>
                <Image src='/assets/products/x-maca.png' alt='Begin Maça Verde' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Maça Verde<br /> 750 ml</p>
            </div>
          </GridContainer>

          <div className='col-span-full bg-[#56BA6F] py-4 overflow-hidden my-14 w-[100vw] '>
            <div className='flex justify-between items-center whitespace-nowrap animate-marquee w-full gap-12 will-change-transform max-w-full'>
              <div className='flex justify-between w-full text-xl gap-2'>
                {generateSpans(100, XaropeTexts)}
              </div>
            </div>
          </div>

          <GridContainer className='col-span-full'>
            <div className='col-span-2 md:cols-span-4 lg:col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#FFF8E4] rounded-[3rem] relative h-[18rem] lg:h-[15rem] xl:h-[18rem] max-w-[18rem] w-full'>
                <Image src='/assets/products/x-tangerina.png' alt='Xarope Limão Siciliano' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Tangerina<br /> 750 ml</p>
            </div>
          </GridContainer>
        </div>

        <div className={`${activeTab === 'ESPUMAS' ? 'block' : 'hidden'}`}>
          <GridContainer className="col-span-full mt-20 gap-x-4 xl:gap-x-8 gap-y-16">
            <div className='col-span-2 md:cols-span-4 lg:col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#FFF0C8] rounded-[3rem] relative h-[18rem] lg:h-[15rem] xl:h-[18rem] max-w-[18rem] w-full'>
                <Image src='/assets/products/e-tangerina.png' alt='Xarope Tangerina' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Tangerina<br /> 240g</p>
            </div>

            <div className='col-span-2 md:cols-span-4 lg:col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#E9EAEF] rounded-[3rem] relative h-[18rem] lg:h-[15rem] xl:h-[18rem] max-w-[18rem] w-full'>
                <Image src='/assets/products/e-blueberry.png' alt='Xarope Blueberry' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Blueberry<br /> 240g</p>
            </div>

            <div className='col-span-2 md:cols-span-4 lg:col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#FFF0C8] rounded-[3rem] relative h-[18rem] lg:h-[15rem] xl:h-[18rem] max-w-[18rem] w-full'>
                <Image src='/assets/products/e-gengibre.png' alt='Xarope Gengibre' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Gengibre<br /> 240g</p>
            </div>

            <div className='col-span-2 md:cols-span-4 lg:col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#FDEBF3] rounded-[3rem] relative h-[18rem] lg:h-[15rem] xl:h-[18rem] max-w-[18rem] w-full'>
                <Image src='/assets/products/e-morango.png' alt='Begin Morango' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Morango<br /> 1 litro</p>
            </div>
          </GridContainer>

          <div className='col-span-full bg-[#56BA6F] py-4 overflow-hidden my-14 w-[100vw] '>
            <div className='flex justify-between items-center whitespace-nowrap animate-marquee w-full gap-12 will-change-transform max-w-full'>
              <div className='flex justify-between w-full text-xl gap-2'>
                {generateSpans(100, EspumasTexts)}
              </div>
            </div>
          </div>

          <GridContainer className='col-span-full'>
            <div className='col-span-2 md:cols-span-4 lg:col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#FFF0C8] rounded-[3rem] relative h-[18rem] lg:h-[15rem] xl:h-[18rem] max-w-[18rem] w-full'>
                <Image src='/assets/products/e-siciliano.png' alt='Xarope Limão Siciliano' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Limão Siciliano<br /> 240g</p>
            </div>
          </GridContainer>
        </div>

        <div className={`${activeTab === 'FRUTAS' ? 'block' : 'hidden'}`}>
          <GridContainer className="col-span-full mt-20 gap-x-4 xl:gap-x-8 gap-y-16">
            <div className='col-span-2 md:cols-span-4 lg:col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#FFF0C8] rounded-[3rem] relative h-[18rem] lg:h-[15rem] xl:h-[18rem] max-w-[18rem] w-full'>
                <Image src='/assets/products/begin-abacaxi.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Abacaxi para Drinks <br /> 1 litro</p>
            </div>

            <div className='col-span-2 md:cols-span-4 lg:col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#E9EAEF] rounded-[3rem] relative h-[18rem] lg:h-[15rem] xl:h-[18rem] max-w-[18rem] w-full'>
                <Image src='/assets/products/amora.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Amora para Drinks <br /> 1 Litro</p>
            </div>

            <div className='col-span-2 md:cols-span-4 lg:col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#F2F5D7] rounded-[3rem] relative h-[18rem] lg:h-[15rem] xl:h-[18rem] max-w-[18rem] w-full'>
                <Image src='/assets/products/begin-limao-gengibre.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Gengibre para Drinks<br /> 1 litro</p>
            </div>

            <div className='col-span-2 md:cols-span-4 lg:col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#FDEBF3] rounded-[3rem] relative h-[18rem] lg:h-[15rem] xl:h-[18rem] max-w-[18rem] w-full'>
                <Image src='/assets/products/frutas-vermelhas.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Frutas Vermelhas para Drinks<br /> 1 litro</p>
            </div>
          </GridContainer>

          <div className='col-span-full bg-[#56BA6F] py-4 overflow-hidden my-14 w-[100vw] '>
            <div className='flex justify-between items-center whitespace-nowrap animate-marquee w-full gap-12 will-change-transform max-w-full'>
              <div className='flex justify-between w-full text-xl gap-2'>
                {generateSpans(100, FrutasTexts)}
              </div>
            </div>
          </div>

          <GridContainer className='col-span-full'>
            <div className='col-span-2 md:cols-span-4 lg:col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#EEF8F1] rounded-[3rem] relative lg:h-[15rem] xl:h-[18rem] max-w-[18rem] w-full'>
                <Image src='/assets/products/kiwi.png' alt='Kiwi para Drinks' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Kiwi para Drinks<br /> 1 litro</p>
            </div>

            <div className='col-span-2 md:cols-span-4 lg:col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#FFF0C8] rounded-[3rem] relative h-[18rem] lg:h-[15rem] xl:h-[18rem] max-w-[18rem] w-full'>
                <Image src='/assets/products/tropicais.png' alt='Frutas Tropicais para Drinks' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Frutas Tropicais para Drinks<br /> 1 litro</p>
            </div>

            <div className='col-span-2 md:cols-span-4 lg:col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#FDF2F7] rounded-[3rem] relative h-[18rem] lg:h-[15rem] xl:h-[18rem] max-w-[18rem] w-full'>
                <Image src='/assets/products/morango.png' alt='Morango para Drinks' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Morango para Drinks<br /> 1 litro</p>
            </div>

            <div className='col-span-2 md:cols-span-4 lg:col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#FFF0C8] rounded-[3rem] relative h-[18rem] lg:h-[15rem] xl:h-[18rem] max-w-[18rem] w-full'>
                <Image src='/assets/products/maracuja.png' alt='Abacaxi para Drinks' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Abacaxi para Drinks <br /> 1 litro</p>
            </div>
          </GridContainer>
        </div>
        <div className="mt-4 lg:mt-10">
          <Button text="COMPRAR AGORA" href="#contact" />
        </div>
      </div>
    </section>
  );
}
