import Image from 'next/image';
import GridContainer from "../components/grid";
import Button from '../components/button';

export default function Hero() {
  const texts = ["DRINKS QUE ENCANTAM", "EXPERIÊNCIAS ÚNICAS", "ELEVANDO SABORES"];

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
    <section id="hero" className="min-h-screen pt-28 mb-40 bg-primary">
      <Image
        src="/assets/hero/red-fruits.png"
        alt="Frutas Vermelhas"
        width={307.338}
        height={628.746}
        className="absolute top-[32rem] left-0 z-10 animate-float"
      />

      <Image
        src="/assets/hero/red-fruits-2.png"
        alt="Frutas Vermelhas"
        width={307}
        height={400}
        className="absolute top-10 right-0 z-20 animate-float"
      />
      <div className='relative max-w-[1440px] mx-auto'>
        <Image
          src="/assets/hero/background.png"
          alt="Hero background"
          width={1440}
          height={700}
          className="absolute top-60 left-0 right-0 mx-auto max-w-full"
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
              <Button href='#contactForm' text="SAIBA MAIS"  />
            </div>
          </div>
        </GridContainer>
        <div className='flex rotate-[6.8deg] bg-[#E6F5E9] text-[#347043] font-medium p-4 absolute -bottom-[32rem] w-full z-40 shadow-custom-shadow right-0 left-0 mx-auto overflow-hidden'>
          <div className='flex justify-between items-center whitespace-nowrap animate-marquee w-full gap-12'>
            <div className='flex justify-between w-full gap-24 text-3xl'>
              {generateSpans(40)}
            </div>
          </div>
        </div>

        {/* <div className='relative overflow-hidden'>
          <div className='flex whitespace-nowrap animate-marquee'>
            <span className="mx-4 p-4 bg-[#E6F5E9] text-[#347043] font-medium shadow-custom-shadow">DRINKS QUE ENCANTAM</span>
            <span className="mx-4 p-4 bg-[#E6F5E9] text-[#347043] font-medium shadow-custom-shadow">EXPERIÊNCIAS ÚNICAS</span>
            <span className="mx-4 p-4 bg-[#E6F5E9] text-[#347043] font-medium shadow-custom-shadow">DRINKS QUE ENCANTAM</span>
            <span className="mx-4 p-4 bg-[#E6F5E9] text-[#347043] font-medium shadow-custom-shadow">ELEVANDO SABORES</span>
            <span className="mx-4 p-4 bg-[#E6F5E9] text-[#347043] font-medium shadow-custom-shadow">EXPERIÊNCIAS ÚNICAS</span>
          </div>
        </div> */}
      </div>
    </section>
  );
}
