'use client'

import GridContainer from '../components/grid';
import { FunctionComponent, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { FadeIn } from '../components/fadeIn';
import Button from '../components/button';

const FAQS: { question: string, answer: string }[] = [
  {
    question: 'Problemas com depósitos e saques',
    answer: 'A segurança das transações financeiras é fundamental no mercado de iGaming. Você precisa de um parceiro confiável que possa garantir a integridade e a proteção dos dados dos seus jogadores.'
  },
  {
    question: 'Riscos de segurança em transações financeiras',
    answer: 'A segurança das transações financeiras é fundamental no mercado de iGaming. Você precisa de um parceiro confiável que possa garantir a integridade e a proteção dos dados dos seus jogadores.'
  },
  {
    question: 'Dificuldade em cumprir com a complexidade das regulamentações',
    answer: 'A segurança das transações financeiras é fundamental no mercado de iGaming. Você precisa de um parceiro confiável que possa garantir a integridade e a proteção dos dados dos seus jogadores.'
  },
  {
    question: 'Altos custos e baixa eficiência no processamento de pagamentos',
    answer: 'A segurança das transações financeiras é fundamental no mercado de iGaming. Você precisa de um parceiro confiável que possa garantir a integridade e a proteção dos dados dos seus jogadores.'
  },
]

interface AccordionProps {
  question: string;
  answer: string;
  index: number;
  isOpen: boolean;
  onToggle: (index: number) => void;
}

const Accordion: FunctionComponent<AccordionProps> = ({ question, answer, index, isOpen, onToggle }) => {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = contentRef.current;
    if (content) {
      content.style.maxHeight = isOpen ? `${content.scrollHeight}px` : '0px';
    }
  }, [isOpen]);

  return (
    <div>
      <button
        onClick={() => onToggle(index)}
        className={`flex items-center text-lg bg-transparent py-4 w-full text-left border-b-[1px] border-[#353535]`}
      >
        <span className="flex-1 text-primary">{question}</span>
        <span className="ml-2 transition-transform transform">
          <Image
            src={isOpen ? "/assets/faq/arrow-down.svg" : "/assets/faq/plus.svg"}
            alt={isOpen ? "Arrow Down" : "Plus"}
            width={15}
            height={15}
          />
        </span>
      </button>
      <div
        ref={contentRef}
        className="overflow-hidden transition-all duration-500 ease-in-out"
      >
        <div className="bg-transparent px-4 py-4 rounded-b-lg text-lg text-[#73C3BD]">
          {answer}
        </div>
      </div>
    </div>
  );
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <section className="bg-black pb-16 md:py-16">
      <GridContainer className="text-start text-primary gap-y-8 md:gap-y-16">
        <FadeIn direction='up' duration={1} delay={0.2} className='col-span-full'>
          <h3 className="text-4xl md:text-5xl lg:text-6xl">Resolvemos os principais gargalos entre operação e seu usuário</h3>
        </FadeIn>
        <div className="col-span-full max-w-[926px] mx-auto flex flex-col gap-4">
          {FAQS.map((faq, index) => (
            <Accordion
              key={index}
              question={faq.question}
              answer={faq.answer}
              index={index}
              isOpen={openIndex === index}
              onToggle={handleToggle}
            />
          ))}
        </div>
        <div className='col-span-full z-10'>
          <Button
            href="#contactForm"
            text="AGENDAR REUNIÃO"
            primaryIcon="/assets/hero/arrow-right.svg"
            hoverIcon="/assets/hero/arrow-right-hover.svg"
            className='max-w-max mx-auto md:mr-0'
          />
        </div>
      </GridContainer>
    </section>
  );
};
