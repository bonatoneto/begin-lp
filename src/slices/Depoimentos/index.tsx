'use client';

import GridContainer from "@/app/components/grid";
import { Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import Image from "next/image";
import { useState } from "react";

export type DepoimentosProps = SliceComponentProps<Content.DepoimentosSlice>;

const Depoimentos = ({ slice }: DepoimentosProps): JSX.Element => {
  const [selectedMessageIndex, setSelectedMessageIndex] = useState(0);

  const select = (index: number) => {
    setSelectedMessageIndex(index);
  };

  const selectedMessage = slice.primary.depositionsList[selectedMessageIndex];

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
    >
      <>
        <Image
          src="/assets/depositions/background-t.png"
          alt="Depositions background"
          width={3000}
          height={700}
          className=" -top-12 md:-top-24 2xl:-top-32 z-0"
        />
        <div className="relative flex flex-col items-center justify-center bg-[#E9EAEF] pb-12" id="depositions">
          <div className="block lg:hidden">
            <Image
              src="/assets/depositions/left-fruits-mobile.svg"
              alt="Frutas Laranjas"
              width={307.338}
              height={628.746}
              className="absolute -top-36 -left-[5.5rem] max-h-[240px] z-10 animate-float will-change-transform md:-top-80 md:-left-0 md:max-h-full"
            />
            <Image
              src="/assets/depositions/right-fruits-mobile.svg"
              alt="Frutas Vermelhas"
              width={307}
              height={400}
              className="absolute -right-20 top-4 max-h-[260px] z-30 sm:z-20 animate-float will-change-transform md:top-[3.5rem] md:-right-0 md:max-h-full"
            />
          </div>
          <div className="hidden lg:block">
            <Image
              src="/assets/depositions/fruit-left.svg"
              alt="Frutas Laranjas"
              width={307.338}
              height={628.746}
              className="absolute top-5 left-0 max-h-[392px] z-10 animate-float will-change-transform"
            />
            <Image
              src="/assets/depositions/fruir-right.svg"
              alt="Frutas Vermelhas"
              width={565}
              height={493}
              className="absolute -top-[480px] right-0 z-20 animate-float will-change-transform"
            />
          </div>
          <GridContainer className="flex justify-center flex-col items-center z-20">
            <div className="col-span-full max-w-[55rem] z-20 mx-auto">
              <div
                className="text-xs text-secondary font-normal md:text-[2rem] md:leading-[2.8rem]"
              >
                <PrismicRichText field={selectedMessage?.deposition} />
              </div>
              <div
                className="mt-4 text-[1rem] leading-[1.5rem] text-secondary font-extrabold text-center md:mt-[1.5rem] "
              >
                <PrismicRichText field={selectedMessage?.name} />
              </div>
              <div
                className="text-xs leading-[1.125rem] text-secondary font-normal text-center md:text-[1rem] md:leading-[1.5rem]"
              >
                <PrismicRichText field={selectedMessage?.pub} />
              </div>
              <div className="flex gap-[0.5rem] justify-center h-[2rem] mt-2 md:mt-[2.12rem]">
                {slice.primary.depositionsList.map((_, index) => (
                  <div
                    key={index}
                    className={`w-1 h-1 rounded-full cursor-pointer md:w-[0.75rem] md:h-[0.75rem]`}
                    style={{ backgroundColor: `${selectedMessageIndex === index ? '#252A61' : '#DEDFE7'}`}}
                    onClick={() => select(index)}
                  ></div>
                ))}
              </div>
            </div>
            <p
              className="-ml-2 mb-8 text-center text-violet-light text-[52px] font-black italic leading-[4.2rem] uppercase leading-trim text-cap z-20 md:text-8xl lg:mb-0 xl:text-[10rem]"
            >
              Depoimentos
            </p>
          </GridContainer>
        </div>
      </>
    </section>
  );
};

export default Depoimentos;
