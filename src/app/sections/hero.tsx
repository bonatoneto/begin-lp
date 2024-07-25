import Image from 'next/image';
import GridContainer from "../components/grid";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen pt-28 mb-40 bg-primary">
      <Image
        src="/assets/hero/background.png"
        alt="Hero background"
        width={1440}
        height={700}
        className="absolute -bottom-80 left-0 right-0 mx-auto max-w-full"
      />

      <Image
        src="/assets/hero/red-fruits.png"
        alt="Frutas Vermelhas"
        width={307.338}
        height={628.746}
        className="absolute top-[31rem] left-0 z-10"
      />

      <Image
        src="/assets/hero/red-fruits-2.png"
        alt="Frutas Vermelhas"
        width={307}
        height={400}
        className="absolute top-10 right-0 z-20"
      />
      <GridContainer className='relative'>
        <Image
          src="/assets/hero/limao-abacaxi.png"
          alt="Limão siciliano"
          width={900}
          height={800}
          className="absolute top-64 -left-10 z-30"
        />

        <Image
          src="/assets/hero/limao.png"
          alt="Limão e Gengibre"
          width={554}
          height={554}
          className="absolute top-[13rem] -right-28 z-40"
        />
        <div className='col-span-full flex flex-col items-center gap-8 z-50'>
          <h1 className='text-8xl text-secondary font-black text-center'>Seu Buteco precisa lucrar com drinks incríveis</h1>
          <p className='text-3xl text-secondary text-center max-w-[75%]'>
            Descubra como reduzir o desperdício e aumentar o sabor dos seus drinks para obter mais lucro com a Begin.
          </p>
          <div className="flex justify-center mt-8">
            <a className='rounded-[62rem] bg-[#C0C971] py-2 px-6'>
              <span className='text-[#252A61] font-black'>SAIBA MAIS</span>
            </a>
          </div>
        </div>

      </GridContainer>
      <div className='flex justify-between items-center rotate-[6.8deg] bg-[#E6F5E9] text-[#347043] font-medium p-4 absolute -bottom-[8rem] w-full z-40 shadow-custom-shadow -right-8 -left-8 mx-auto'>
        <span>
          DRINKS QUE ENCANTAM
        </span>
        <span>
          EXPERIÊNCIAS ÚNICAS
        </span>
        <span>
          DRINKS QUE ENCANTAM
        </span>
        <span>
          ELEVANDO SABORES
        </span>
        <span>
          EXPERIÊNCIAS ÚNICAS
        </span>
      </div>
    </section>
  );
}
