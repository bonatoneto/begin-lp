'use client'

import GridContainer from '../components/grid';
import { useState } from 'react';
import Image from 'next/image';

export default function Products() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <section className="mt-28">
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
        <GridContainer className="col-span-full mt-20 gap-x-4 gap-y-16">
          <div className='col-span-3 flex flex-col items-center justify-center gap-4'>
            <div className='bg-[#FFF0C8] rounded-[3rem] relative h-[18rem] w-[19rem]'>
              <Image src='/assets/products/begin-abacaxi.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
            </div>
            <p className='text-center'>Abacaxi para Drinks <br /> 1 litro</p>
          </div>

          <div className='col-span-3 flex flex-col items-center justify-center gap-4'>
            <div className='bg-[#FFF0C8] rounded-[3rem] relative h-[18rem] w-[19rem]'>
              <Image src='/assets/products/begin-abacaxi.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
            </div>
            <p className='text-center'>Abacaxi para Drinks <br /> 1 litro</p>
          </div>

          <div className='col-span-3 flex flex-col items-center justify-center gap-4'>
            <div className='bg-[#FFF0C8] rounded-[3rem] relative h-[18rem] w-[19rem]'>
              <Image src='/assets/products/begin-abacaxi.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
            </div>
            <p className='text-center'>Abacaxi para Drinks <br /> 1 litro</p>
          </div>

          <div className='col-span-3 flex flex-col items-center justify-center gap-4'>
            <div className='bg-[#FFF0C8] rounded-[3rem] relative h-[18rem] w-[19rem]'>
              <Image src='/assets/products/begin-abacaxi.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
            </div>
            <p className='text-center'>Abacaxi para Drinks <br /> 1 litro</p>
          </div>



          <div className='col-span-3 flex flex-col items-center justify-center gap-4'>
            <div className='bg-[#FFF0C8] rounded-[3rem] relative h-[18rem] w-[19rem]'>
              <Image src='/assets/products/begin-abacaxi.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
            </div>
            <p className='text-center'>Abacaxi para Drinks <br /> 1 litro</p>
          </div>

          <div className='row-2 col-span-3 flex flex-col items-center justify-center gap-4'>
            <div className='bg-[#FFF0C8] rounded-[3rem] relative h-[18rem] w-[19rem]'>
              <Image src='/assets/products/begin-abacaxi.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
            </div>
            <p className='text-center'>Abacaxi para Drinks <br /> 1 litro</p>
          </div>

          <div className='col-span-3 flex flex-col items-center justify-center gap-4'>
            <div className='bg-[#FFF0C8] rounded-[3rem] relative h-[18rem] w-[19rem]'>
              <Image src='/assets/products/begin-abacaxi.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
            </div>
            <p className='text-center'>Abacaxi para Drinks <br /> 1 litro</p>
          </div>

          <div className='col-span-3 flex flex-col items-center justify-center gap-4'>
            <div className='bg-[#FFF0C8] rounded-[3rem] relative h-[18rem] w-[19rem]'>
              <Image src='/assets/products/begin-abacaxi.png' alt='Begin abacaxi' width={683.39} height={512.543} className='absolute bottom-0' />
            </div>
            <p className='text-center'>Abacaxi para Drinks <br /> 1 litro</p>
          </div>
        </GridContainer>
      </GridContainer>
    </section>
  );
};
