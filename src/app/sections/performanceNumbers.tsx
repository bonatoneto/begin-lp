'use client'

import { useRef, useState, useEffect } from 'react';
import { FadeIn } from "../components/fadeIn";
import GridContainer from "../components/grid";
import Image from 'next/image';
import CountUp from 'react-countup';

const PerformanceNumbers = () => {
  const sectionRef = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        threshold: Array.from({ length: 11 }, (_, index) => index / 10),
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="performance-numbers" ref={sectionRef} className="relative bg-black py-8 lg:py-32">
      <Image
        src="/assets/performance-numbers/background.png"
        alt="Blur background"
        layout="fill"
        objectFit="cover"
        objectPosition="center bottom"
        quality={100}
        className="z-0"
        priority
      />
      <Image
        src="/assets/performance-numbers/blur.png"
        alt="Background Blur"
        width={921}
        height={921}
        className="opacity-90 max-h-[921px] absolute bottom-12 right-1"
      />
      <GridContainer>
        <FadeIn direction="up" duration={1} delay={0.2} className="col-span-full text-start text-primary mb-10 md:mb-20 flex flex-col gap-10 md:gap-20 relative z-10">
          <h2 className="text-5xl lg:text-6xl">A performance da <strong className="font-bold">PayBrokers</strong> em números</h2>
          <p className="text-xl md:text-2xl">Somos a solução completa para navegar com segurança nas complexas regulamentações do mercado <strong className="font-bold">de iGaming no Brasil.</strong></p>
        </FadeIn>
        <GridContainer className="col-span-full gap-y-8 gap-x-10 text-primary text-start relative z-10">
          <div className="col-span-4 bg-[#ffffff12] p-8 rounded-xl border border-[#ffffff26] flex flex-col md:gap-6 bg-opacity-70 min-w-full">
            <p className="text-8xl font-extralight">
              {isInView && <CountUp end={9} duration={5} delay={0.4} />}%
            </p>
            <p className="text-2xl max-w-[85%]">de todas as transações de PIX de cliente para empresa no Brasil.</p>
          </div>
          <div className="col-span-4 bg-[#ffffff12] p-8 rounded-xl border border-[#ffffff26] flex flex-col gap-6 bg-opacity-70 min-w-full">
            <p className="text-8xl font-extralight">
              {isInView && <CountUp end={1} duration={5} delay={0.4} />}
              <span className="text-7xl font-thin">bi</span>
            </p>
            <p className="text-2xl max-w-[85%]">de euros processados por mês.</p>
          </div>
          <div className="col-span-4 bg-[#ffffff12] p-8 rounded-xl border border-[#ffffff26] flex flex-col gap-6 bg-opacity-70 min-w-full">
            <p className="text-8xl font-extralight">
              {isInView && <CountUp end={3} duration={5} delay={0.4} />}
              <span className="text-7xl font-thin">mi</span>
            </p>
            <p className="text-2xl max-w-[85%]">milhões de transações por dia.</p>
          </div>
          <div className="col-span-4 bg-[#ffffff12] p-8 rounded-xl border border-[#ffffff26] flex flex-col gap-6 bg-opacity-70 min-w-full">
            <p className="text-8xl font-extralight">
              <span className="text-7xl font-thin">+</span>
              {isInView && <CountUp end={90} duration={5} delay={0.8} />}
              <span className="text-7xl font-thin">%</span>
            </p>
            <p className="text-2xl max-w-[85%]">taxa de conversão de depósito.</p>
          </div>
          <div className="col-span-4 bg-[#ffffff12] p-8 rounded-xl border border-[#ffffff26] flex flex-col gap-6 bg-opacity-70  min-w-full">
            <p className="text-8xl font-extralight">
              <span className="text-7xl font-thin">+</span>
              {isInView && <CountUp end={90} duration={5} delay={0.8} />}
            </p>
            <p className="text-2xl max-w-[85%]">milhões em transações por mês.</p>
          </div>
          <div className="col-span-4 bg-[#ffffff12] p-8 rounded-xl border border-[#ffffff26] flex flex-col gap-6 bg-opacity-70  min-w-full">
            <p className="text-7xl lg:text-8xl font-extralight">
              {isInView && <CountUp end={1.21} decimals={2} duration={5} delay={0.8} />}
              <span className="text-7xl font-thin">tpv</span>
            </p>
            <p className="text-2xl max-w-[85%]">bilhões por mês EUROS</p>
          </div>
        </GridContainer>
      </GridContainer>
    </section>
  );
}

export default PerformanceNumbers;
