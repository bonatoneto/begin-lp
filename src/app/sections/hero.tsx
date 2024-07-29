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
    <section id="hero" className="relative min-h-screen pt-10 lg:pt-28 md:mb-40 bg-primary">
      <Image
        src="/assets/hero/red-fruits.png"
        alt="Frutas Vermelhas"
        width={307.338}
        height={628.746}
        className="hidden lg:block absolute md:top-[28rem] left-0 z-[26] animate-float will-change-transform"
      />

      <Image
        src="/assets/hero/red-fruits.png"
        alt="Frutas Vermelhas"
        width={200}
        height={200}
        className="md:hidden absolute top-[22rem] left-0 z-20 animate-float will-change-transform"
      />

      <Image
        src="/assets/hero/red-fruits-2.png"
        alt="Frutas Vermelhas"
        width={307}
        height={400}
        className="hidden md:block absolute top-0 right-0 z-20 animate-float will-change-transform"
      />
      <Image
        src="/assets/hero/background.svg"
        alt="Hero background"
        width={1440}
        height={700}
        className="absolute top-[28rem] md:top-[22rem] 2xl:top-32 w-full"
      />
      <div className='relative max-w-[1440px] mx-auto'>
        <GridContainer className='relative'>
          <div className='col-span-full flex flex-col items-start lg:items-center gap-2 lg:gap-8 z-50'>
            <h1 className='text-5xl md:text-7xl lg:text-8xl text-secondary font-black lg:text-center'>Seu Buteco precisa lucrar com drinks incríveis</h1>
            <p className='md:text-lg lg:text-3xl text-secondary lg:text-center max-w-[75%]'>
              Descubra como reduzir o desperdício e aumentar o sabor dos seus drinks para obter mais lucro com a Begin.
            </p>
            <div className="flex justify-center mt-6 lg:mt-8">
              <Button href='#contactForm' text="SAIBA MAIS"  />
            </div>
          </div>
          <div className='col-span-full flex justify-center items-center absolute w-full flex-col'>
            <div className='flex mt-[23rem] md:mt-72'>
            <Image
              src="/assets/hero/limao-abacaxi.png"
              alt="Limão siciliano"
              width={900}
              height={800}
              className="z-10 animate-float-horizontal will-change-transform ml-28 md:-ml-14 lg:ml-0"
              />

            <Image
              src="/assets/hero/limao.png"
              alt="Limão e Gengibre"
              width={554}
              height={554}
              className="z-10 animate-float-horizontal will-change-transform hidden md:block"
              />
            </div>
            <div className='flex rotate-[5.657deg] bg-[#E6F5E9] text-[#347043] font-medium p-4 -mt-24 lg:-mt-[9rem] w-[101vw] z-[10] shadow-custom-shadow overflow-hidden'>
              <div className='flex justify-between items-center whitespace-nowrap animate-marquee w-full gap-12 will-change-transform'>
                <div className='flex justify-between w-full gap-14 md:gap-24 text-xs md:text-3xl'>
                  {generateSpans(40)}
                </div>
              </div>
            </div>
          </div>
        </GridContainer>
      </div>
    </section>
  );
}


// segunda

// import Image from 'next/image';
// import GridContainer from "../components/grid";
// import Button from '../components/button';

// export default function Hero() {
//   const texts = ["DRINKS QUE ENCANTAM", "EXPERIÊNCIAS ÚNICAS", "ELEVANDO SABORES"];

//   const generateSpans = (count: number) => {
//     const spans = [];
//     let lastText = null;
//     for (let i = 0; i < count; i++) {
//       let nextText = texts[i % texts.length];
//       if (nextText === lastText) {
//         nextText = texts[(i + 1) % texts.length];
//       }
//       spans.push(<span key={i}>{nextText}</span>);
//       lastText = nextText;
//     }
//     return spans;
//   };

//   return (
//     <section id="hero" className="min-h-screen pt-10 lg:pt-28 mb-40 bg-primary">
//       <Image
//         src="/assets/hero/red-fruits.png"
//         alt="Frutas Vermelhas"
//         width={307.338}
//         height={628.746}
//         className="hidden md:block absolute md:top-[34rem] left-0 z-[26] animate-float will-change-transform"
//       />

//       <Image
//         src="/assets/hero/red-fruits.png"
//         alt="Frutas Vermelhas"
//         width={200}
//         height={200}
//         className="md:hidden absolute top-[28rem] left-0 z-10 animate-float will-change-transform"
//       />

//       <Image
//         src="/assets/hero/red-fruits-2.png"
//         alt="Frutas Vermelhas"
//         width={307}
//         height={400}
//         className="hidden md:block absolute top-24 right-0 z-20 animate-float will-change-transform"
//       />
//       <Image
//         src="/assets/hero/background.svg"
//         alt="Hero background"
//         width={1440}
//         height={700}
//         className="absolute top-[30rem] md:top-[28rem] 2xl:top-12 w-full"
//       />
//       <div className='relative max-w-[1440px] mx-auto'>
//         <GridContainer className='relative'>
//           <div className='col-span-full flex flex-col items-start lg:items-center gap-2 lg:gap-8 z-50'>
//             <h1 className='text-5xl md:text-7xl lg:text-8xl text-secondary font-black lg:text-center'>Seu Buteco precisa lucrar com drinks incríveis</h1>
//             <p className='md:text-lg lg:text-3xl text-secondary lg:text-center max-w-[75%]'>
//               Descubra como reduzir o desperdício e aumentar o sabor dos seus drinks para obter mais lucro com a Begin.
//             </p>
//             <div className="flex justify-center mt-6 lg:mt-8">
//               <Button href='#contactForm' text="SAIBA MAIS"  />
//             </div>
//           </div>
//           <div className='col-span-full flex absolute mt-72'>
//             <Image
//               src="/assets/hero/limao-abacaxi.png"
//               alt="Limão siciliano"
//               width={900}
//               height={800}
//               className="z-10 animate-float-horizontal will-change-transform"
//             />

//             <Image
//               src="/assets/hero/limao.png"
//               alt="Limão e Gengibre"
//               width={554}
//               height={554}
//               className="z-20 animate-float-horizontal will-change-transform"
//             />

//           </div>
//           <div className='flex rotate-[6.8deg] bg-[#E6F5E9] text-[#347043] font-medium p-4 absolute -bottom-[20rem] md:-bottom-[38rem] lg:-bottom-[34rem] w-[101vw] z-[25] shadow-custom-shadow left-1/2 transform -translate-x-1/2 mx-auto overflow-hidden'>
//             <div className='flex justify-between items-center whitespace-nowrap animate-marquee w-full gap-12 will-change-transform'>
//               <div className='flex justify-between w-full gap-24 text-3xl'>
//                 {generateSpans(40)}
//               </div>
//             </div>
//           </div>
//         </GridContainer>
//       </div>
//     </section>
//   );
// }




// import Image from 'next/image';
// import GridContainer from "../components/grid";
// import Button from '../components/button';

// export default function Hero() {
//   const texts = ["DRINKS QUE ENCANTAM", "EXPERIÊNCIAS ÚNICAS", "ELEVANDO SABORES"];

//   const generateSpans = (count: number) => {
//     const spans = [];
//     let lastText = null;
//     for (let i = 0; i < count; i++) {
//       let nextText = texts[i % texts.length];
//       if (nextText === lastText) {
//         nextText = texts[(i + 1) % texts.length];
//       }
//       spans.push(<span key={i}>{nextText}</span>);
//       lastText = nextText;
//     }
//     return spans;
//   };

//   return (
//     <section id="hero" className="min-h-screen pt-10 lg:pt-28 mb-40 bg-primary">
//       <Image
//         src="/assets/hero/red-fruits.png"
//         alt="Frutas Vermelhas"
//         width={307.338}
//         height={628.746}
//         className="hidden md:block absolute md:top-[32rem] left-0 z-[26] animate-float will-change-transform"
//       />

//       <Image
//         src="/assets/hero/red-fruits.png"
//         alt="Frutas Vermelhas"
//         width={200}
//         height={200}
//         className=" md:hidden absolute top-[28rem] left-0 z-10 animate-float will-change-transform"
//       />

//       <Image
//         src="/assets/hero/red-fruits-2.png"
//         alt="Frutas Vermelhas"
//         width={307}
//         height={400}
//         className="hidden md:block absolute top-10 right-0 z-20 animate-float will-change-transform"
//       />
//       <Image
//         src="/assets/hero/background.svg"
//         alt="Hero background"
//         width={1440}
//         height={700}
//         className="absolute top-[30rem] md:top-[28rem] 2xl:top-12 w-full"
//       />
//       <div className='relative max-w-[1440px] mx-auto'>
//         <GridContainer className='relative'>
//           <Image
//             src="/assets/hero/limao-abacaxi.png"
//             alt="Limão siciliano"
//             width={900}
//             height={800}
//             className="absolute top-80 md:top-64 -right-24 lg:right-0 lg:-left-10 z-0 animate-float-horizontal will-change-transform"
//           />

//           <Image
//             src="/assets/hero/limao.png"
//             alt="Limão e Gengibre"
//             width={554}
//             height={554}
//             className="absolute top-[13rem] -right-28 z-[5] animate-float-horizontal will-change-transform hidden lg:block"
//           />
//           <div className='col-span-full flex flex-col items-start lg:items-center gap-2 lg:gap-8 z-50'>
//             <h1 className='text-5xl md:text-7xl lg:text-7xl text-secondary font-black lg:text-center'>Seu Buteco precisa lucrar com drinks incríveis</h1>
//             <p className='md:text-lg lg:text-3xl text-secondary lg:text-center max-w-[75%]'>
//               Descubra como reduzir o desperdício e aumentar o sabor dos seus drinks para obter mais lucro com a Begin.
//             </p>
//             <div className="flex justify-center mt-6 lg:mt-8">
//               <Button href='#contactForm' text="SAIBA MAIS"  />
//             </div>
//           </div>
//           <div className='flex rotate-[6.8deg] bg-[#E6F5E9] text-[#347043] font-medium p-4 absolute -bottom-[20rem] md:-bottom-[38rem] lg:-bottom-[34rem] w-[101vw] z-[25] shadow-custom-shadow left-1/2 transform -translate-x-1/2 mx-auto overflow-hidden'>
//             <div className='flex justify-between items-center whitespace-nowrap animate-marquee w-full gap-12 will-change-transform'>
//               <div className='flex justify-between w-full gap-24 text-3xl'>
//                 {generateSpans(40)}
//               </div>
//             </div>
//           </div>
//         </GridContainer>
//       </div>
//     </section>
//   );
// }

