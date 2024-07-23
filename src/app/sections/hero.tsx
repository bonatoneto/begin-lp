// Hero.tsx
import Image from 'next/image';
import GridContainer from "../components/grid";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen py-28 bg-primary">
      <Image
        src="/assets/hero/background.png"
        alt="Hero background"
        width={1440}
        height={700}
        className="absolute -bottom-"

      />

      {/* <Image
        src="/assets/hero/red-fruits.png"
        alt="Frutas Vermelhas"
        width={307.338}
        height={628.746}
        className="absolute top-40 left-0"
      />

      <Image
        src="/assets/hero/limao-abacaxi.png"
        alt="Limão siciliano"
        width={539.07}
        height={539.07}
        className="absolute top-1/2 left-56"
      />

      <Image
        src="/assets/hero/limao.png"
        alt="Limão e Gengibre"
        width={307.338}
        height={628.746}
        className="absolute top-1/2 right-72"
      />

      <Image
        src="/assets/hero/red-fruits-2.png"
        alt="Frutas Vermelhas"
        width={307}
        height={400}
        className="absolute -top-12 right-0"
      /> */}
      <GridContainer>
        <div className='col-span-full flex flex-col items-center gap-8 z-10'>
          <h1 className='text-8xl text-secondary font-black text-center'>Seu Buteco precisa lucrar com drinks incríveis</h1>
          <p className='text-3xl text-secondary text-center max-w-[75%]'>
            Descubra como reduzir o desperdício e aumentar o sabor dos seus drinks para obter mais lucro com a Begin.
          </p>
          <div className="flex justify-center mt-8">
            <a className='rounded-[62rem] bg-[#C0C971] py-2 px-6'>
              <span className='text-[#252A61]'>SAIBA MAIS</span>
            </a>
          </div>
        </div>
      </GridContainer>
    </section>
  );
}
