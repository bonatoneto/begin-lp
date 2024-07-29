import { motion, useTransform, MotionValue, circOut } from "framer-motion";
import Image from 'next/image';
import Button from "./button";
import { useState, useEffect } from 'react';

type Card = {
  id: number;
  title: string;
  description: string;
  image: string;
};

type CardTemplateProps = {
  card: Card;
  progress: MotionValue<number>;
  offset: {
    start: number;
    end: number;
  };
  index: number;
  activeCardIndex: number;
};

export function CardTemplate({
  card,
  progress,
  offset,
  index,
  activeCardIndex,
}: CardTemplateProps) {
  // Determine whether this card is the active card
  const isActive = index === activeCardIndex;

  const width = useTransform(
    progress,
    [offset.start, offset.end],
    isActive ? ['20%', '100%'] : ['0%', '0%'], // Adjust width for active/inactive cards
    { ease: circOut }
  );

  const opacity = useTransform(
    progress,
    [offset.start, offset.end],
    isActive ? [0, 1] : [0, 0], // Adjust opacity for active/inactive cards
    { ease: circOut }
  );

  const content = {
    opacity: useTransform(
      progress,
      [offset.start + 0.1, offset.end - 0.1],
      isActive ? [0, 1] : [0, 0], // Adjust content opacity
      { ease: circOut }
    ),
    y: useTransform(
      progress,
      [offset.start + 0.1, offset.end - 0.1],
      isActive ? ['2rem', '0rem'] : ['2rem', '2rem'], // Adjust content position
      { ease: circOut }
    ),
  };

  if (!card) return null;

  return (
    <motion.div
      style={{ width }}
      className="bg-[#542B3D] h-[720px] p-4 text-white rounded-lg"
    >
      <motion.div style={{ opacity: opacity }}>
        <div className="flex flex-col justify-between items-center h-full">
          <span>0{index + 1}</span>
          <h2 className="text-xl font-bold vertical-text">{card.title}</h2>
        </div>
        <motion.div
          style={{ opacity: content.opacity, y: content.y }}
          className="flex items-center gap-14 h-full p-6 text-[#E9EAEF]"
        >
          <span className='text-lg'>0{index + 1}</span>
          <div className='flex flex-col max-w-[40%] gap-4'>
            <h2 className="text-5xl font-light">{card.title}</h2>
            <p>{card.description}</p>
            <Button href='#contact' text="COMPRAR AGORA" />
          </div>
          <div className='bg-[#FAD6E6] max-h-[27.5rem] max-w-[27.5rem] rounded-[4rem] z-20'>
            <Image src={card.image} width={664} height={664} alt='' className='w-[41.5rem] h-[31.5rem] -mt-[4rem] -ml-6' />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default CardTemplate;
