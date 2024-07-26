'use client'

import { useState } from 'react';
import Image from 'next/image';
import GridContainer from '../components/grid';

export default function Products() {
  const [activeTab, setActiveTab] = useState('FRUTAS');

  return (
    <section className="pt-28 pb-48">
      <GridContainer className="">
        <div className='col-span-full flex justify-center items-center flex-col gap-4'>
          <h2 className='text-secondary text-[4rem] leading-[120%] font-bold text-center max-w-[90%]'>
            Confira nosso portfólio de produtos para o seu bar ou restaurante
          </h2>
          <p className='text-2xl text-center text-secondary max-w-[90%]'>
            Nossos insumos são cuidadosamente selecionados para ajudar você a reduzir o desperdício, aumentar o lucro por drinks e padronizar suas receitas.
            <span className='font-bold'> Com ingredientes de alta qualidade e medidas precisas, você terá mais sabor e mais sucesso em seu bar.</span>
          </p>
        </div>
      </GridContainer>

      <div className="flex flex-col items-center  mt-20 mb-10">
        <div className="rounded-[4rem] bg-[#E9EAEF] p-2 cursor-pointer flex items-center">
          <ul className='flex font-bold h-full'>
            <li className={`px-8 py-2 ${activeTab === 'XAROPES' ? 'text-white bg-[#252A61] rounded-[4rem]' : 'text-gray-500'}`} onClick={() => setActiveTab('XAROPES')}>XAROPES</li>
            <hr className="bg-[#C0C0C0] mx-4 w-[2px] h-6 self-center" />
            <li className={`px-8 py-2 ${activeTab === 'ESPUMAS' ? 'text-white bg-[#252A61] rounded-[4rem]' : 'text-gray-500'}`} onClick={() => setActiveTab('ESPUMAS')}>ESPUMAS</li>
            <hr className="bg-[#C0C0C0] mx-4 w-[2px] h-6 self-center" />
            <li className={`px-8 py-2 ${activeTab === 'FRUTAS' ? 'text-white bg-[#252A61] rounded-[4rem]' : 'text-gray-500'}`} onClick={() => setActiveTab('FRUTAS')}>FRUTAS</li>
          </ul>
        </div>

        <div className={`${activeTab === 'FRUTAS' ? 'block' : 'hidden'}`}>
          <GridContainer className="col-span-full mt-20 gap-x-8 gap-y-16">
            <div className='col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#FFF0C8] rounded-[3rem] relative h-[18rem] w-[18rem]'>
                <Image src='/assets/products/begin-abacaxi.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Abacaxi para Drinks <br /> 1 litro</p>
            </div>

            <div className='col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#E9EAEF] rounded-[3rem] relative h-[18rem] w-[18rem]'>
                <Image src='/assets/products/amora.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Amora para Drinks <br /> 1 Litro</p>
            </div>

            <div className='col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#F2F5D7] rounded-[3rem] relative h-[18rem] w-[18rem]'>
                <Image src='/assets/products/begin-limao-gengibre.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Gengibre para Drinks<br /> 1 litro</p>
            </div>

            <div className='col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#FDEBF3] rounded-[3rem] relative h-[18rem] w-[18rem]'>
                <Image src='/assets/products/frutas-vermelhas.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Frutas Vermelhas para Drinks<br /> 1 litro</p>
            </div>
          </GridContainer>

          <div className='col-span-full bg-[#56BA6F] py-4 overflow-hidden text-nowrap my-14 max-w-[1440px]'>
            <span className='text-[#E9EAEF] text-3xl max-w-[1440px]'>* 1 litro rende até 20 drinks com 50ml de fruta * 1 litro rende até 20 drinks com 50ml de fruta * 1 litro rende até 30 drinks com 50ml de fruta</span>
          </div>

          <GridContainer className='col-span-full'>
            <div className='col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#EEF8F1] rounded-[3rem] relative h-[18rem] w-[18rem]'>
                <Image src='/assets/products/kiwi.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Kiwi para Drinks<br /> 1 litro</p>
            </div>

            <div className='row-2 col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#FFF0C8] rounded-[3rem] relative h-[18rem] w-[18rem]'>
                <Image src='/assets/products/tropicais.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Frutas Tropicais para Drinks<br /> 1 litro</p>
            </div>

            <div className='col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#FDF2F7] rounded-[3rem] relative h-[18rem] w-[18rem]'>
                <Image src='/assets/products/morango.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Morango para Drinks<br /> 1 litro</p>
            </div>

            <div className='col-span-3 flex flex-col items-center justify-center gap-4'>
              <div className='bg-[#FFF0C8] rounded-[3rem] relative h-[18rem] w-[18rem]'>
                <Image src='/assets/products/maracuja.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
              </div>
              <p className='text-center'>Abacaxi para Drinks <br /> 1 litro</p>
            </div>
          </GridContainer>
      </div>

      <div className={`${activeTab === 'ESPUMAS' ? 'block' : 'hidden'}`}>
          <GridContainer className="col-span-full mt-20 gap-x-8 gap-y-16">
            {/* Adicione os produtos da categoria Vegetais aqui */}
            <div>

            </div>
          </GridContainer>
        </div>

        <div className={`${activeTab === 'XAROPES' ? 'block' : 'hidden'}`}>
          <GridContainer className="col-span-full mt-20 gap-x-8 gap-y-16">
            {/* Adicione os produtos da categoria Outros Produtos aqui */}
            <div></div>
          </GridContainer>
        </div>
      </div>
    </section>
  );
}
