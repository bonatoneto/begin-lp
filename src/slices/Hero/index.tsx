import Button from "@/app/components/button";
import GridContainer from "@/app/components/grid";
import { Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import Image from "next/image";

export type HeroProps = SliceComponentProps<Content.HeroSlice>;

const Hero = ({ slice }: HeroProps): JSX.Element => {
  const texts = [
    "DRINKS QUE ENCANTAM",
    "EXPERIÊNCIAS ÚNICAS",
    "ELEVANDO SABORES",
  ];

  const generateSpans = (count: number) => {
    const spans = [];
    let lastText = null;
    for (let i = 0; i < count; i++) {
      let nextText = texts[i % texts.length];
      if (nextText === lastText) {
        nextText = texts[(i + 1) % texts.length];
      }
      spans.push(<span key={i}>{nextText}</span>);
      lastText = nextText;
    }
    return spans;
  };

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
    >
      <div
        id="hero"
        className="relative min-h-[100vh] sm:min-h-screen pt-10 lg:pt-14 md:mb-40 bg-primary"
      >
        <Image
          src="/assets/hero/red-fruits.png"
          alt="Frutas Vermelhas"
          width={307.338}
          height={628.746}
          className="hidden lg:block absolute md:top-[26rem] left-0 z-[26] animate-float will-change-transform"
        />

        <Image
          src="/assets/hero/red-fruits-mobile.png"
          alt="Frutas Vermelhas"
          width={238}
          height={208}
          className="md:hidden absolute top-[32rem] md:top-[36rem] left-0 z-50 animate-float will-change-transform"
        />

        <Image
          src="/assets/hero/red-fruits-2.png"
          alt="Frutas Vermelhas"
          width={307}
          height={400}
          className="hidden md:block absolute top-0 md:-top-20 right-0 z-20 animate-float will-change-transform"
        />
        <Image
          src="/assets/hero/background.svg"
          alt="Hero background"
          width={1440}
          height={700}
          className="absolute top-[28rem] md:top-[22rem] 2xl:top-32 w-full"
        />
        <div className="relative max-w-[1440px] mx-auto">
          <GridContainer className="relative">
            <div className="col-span-full flex flex-col items-start lg:items-center gap-2 lg:gap-8 z-50">
              <div className="text-5xl md:text-7xl lg:text-8xl text-secondary font-black lg:text-center">
                <PrismicRichText field={slice.primary.heroTitle}/>
              </div>
              <div className="min-w-full md:min-w-[75%] md:text-lg lg:text-3xl text-secondary lg:text-center md:max-w-[75%]">
                <PrismicRichText field={slice.primary.heroSubtitle}/>
              </div>
              <div className="flex justify-center mt-6 lg:mt-8">
                <Button href="#features" text="SAIBA MAIS" />
              </div>
            </div>
            <div className="col-span-full flex justify-center items-center absolute w-full flex-col z-40">
              <div className="flex mt-[16rem] md:mt-[10rem] w-full justify-between">
                <Image
                  src="/assets/hero/limao-abacaxi.svg"
                  alt="Limão siciliano"
                  width={462}
                  height={627}
                  className="z-10 animate-float-horizontal will-change-transform mt-28 ml-28 lg:-ml-14 xl:ml-24"
                />

                <Image
                  src="/assets/hero/limao.png"
                  alt="Limão e Gengibre"
                  width={589.106}
                  height={777.38}
                  className="relative z-10 animate-float-horizontal will-change-transform hidden lg:block -mr-28 -mt-4 2xl:-mt-8 lg:top-16"
                />
              </div>
              <div className="flex rotate-[5.657deg] bg-[#E6F5E9] text-[#347043] font-medium p-4 -mt-24 md:-mt-42 lg:-mt-[9.5rem] 2xl:-mt-[9rem] w-[101vw] z-[10] shadow-custom-shadow overflow-hidden">
                <div className="flex justify-between items-center whitespace-nowrap animate-marquee w-full gap-12 will-change-transform">
                  <div className="flex justify-between w-full gap-6 md:gap-20 text-xs md:text-3xl">
                    {generateSpans(40)}
                  </div>
                </div>
              </div>
            </div>
          </GridContainer>
        </div>
      </div>
    </section>
  );
};

export default Hero;
