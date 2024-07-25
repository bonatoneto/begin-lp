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
    <section className="">
      <GridContainer className="">
        <div className='col-span-full'>
          <h2>
            Confira nosso portfólio de produtos para o seu bar ou restaurante
          </h2>
        </div>
      </GridContainer>
    </section>
  );
};
