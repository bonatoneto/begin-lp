"use client";

import Button from "@/app/components/button";
import { FeatureCardMobile } from "@/app/components/cardMobile";
import GridContainer from "@/app/components/grid";
import { Content } from "@prismicio/client";
import { PrismicNextImage } from "@prismicio/next";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import Image from "next/image";
import { useState } from "react";

export type CardsProps = SliceComponentProps<Content.CardsSlice>;

const Cards = ({ slice }: CardsProps): JSX.Element => {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const primary = slice.primary;

  const toggleCard = (index: number) => {
    setOpenIndex(openIndex === index ? 0 : index);
  };

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
    >
      <div
        id="features"
        className="relative mt-32 lg:mt-[32rem] lg:py-32 bg-[#FDEBF3]"
      >
        <Image
          src="/assets/features/background.svg"
          alt="Features background"
          width={200}
          height={700}
          className="absolute -top-24 w-full md:-top-44 3xl:-top-56"
        />
        <div className="bg-[#FDEBF3] max-w-[1440px] mx-auto relative">
          <GridContainer className="gap-y-4 lg:gap-y-14">
            <div className="max-w-[80%] col-span-full z-20 lg:max-w-full">
              <div className="text-start text-[40px] leading-10 text-secondary font-black lg:text-center lg:text-6xl">
                <PrismicRichText field={primary.sectionTitle} />
              </div>
            </div>
            <ul className="max-w-full col-span-full flex gap-1 z-50">
              {primary.cards.map((card, index) => (
                <li key={index + 1}>
                  <div
                    className={`hidden lg:block h-[720px] p-4 text-white rounded-lg ${openIndex === index ? "w-full" : "w-20"}`}
                    style={{ backgroundColor: `${card.cardColor}` }}
                  >
                    <div
                      className={`flex flex-col justify-between items-center h-full ${openIndex === index && "hidden"} cursor-pointer`}
                      onClick={() => toggleCard(index)}
                    >
                      <span>0{index + 1}</span>
                      <div className="text-xl font-bold vertical-text rotate-180">
                        <PrismicRichText field={openIndex === index ? card.cardTitle : card.cardTitleResume} />
                      </div>
                    </div>
                    {openIndex === index && (
                      <div className="flex items-center gap-8 xl:gap-14 h-full p-6 text-[#E9EAEF]">
                        <span className="text-lg">0{index + 1}</span>
                        <div className="flex flex-col max-w-[40%] gap-4">
                          <div className="text-5xl font-light">
                            <PrismicRichText field={card.cardTitle} />
                          </div>
                          <PrismicRichText field={card.cardDescription} />
                          <Button href="#contactForm" text="COMPRAR AGORA" />
                        </div>
                        <div
                          className={`relative lg:h-[22rem] xl:h-[27.5rem] w-[27.5rem] rounded-[4rem] z-20`}
                          style={{ backgroundColor: `${card.productBackgroundColor}`}}
                        >
                          <div className="absolute bottom-0 right-0 lg:min-w-[400px] xl:min-w-[500px] rounded-br-[4rem] z-30">
                            <PrismicNextImage field={card.productImage} />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </GridContainer>
          <ul className="relative flex w-full gap-2 overflow-auto hide-scrollbar z-40 lg:hidden">
            {primary.cards.map((card, index) => (
              <li
                key={index}
                className="flex w-full lg:hidden first:ml-6 last:mr-6"
              >
                <FeatureCardMobile
                  title={card.cardTitle}
                  description={card.cardDescription}
                  image={card.productImageMobile}
                  index={index}
                  bgColor={card.cardColor}
                  productBgColor={card.productBackgroundColor}
                />
              </li>
            ))}
          </ul>
        </div>
        <Image
          src="/assets/features/background-b.png"
          alt="Features background"
          width={2000}
          height={700}
          className="absolute w-full -bottom-20 sm:-bottom-24 md:-bottom-40 lg:-bottom-60"
        />
      </div>
    </section>
  );
};

export default Cards;
