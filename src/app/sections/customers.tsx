import Image from 'next/image';
import GridContainer from '../components/grid';
import { FadeIn } from '../components/fadeIn';

export default function Customers() {

  return (
    <section className="bg-black py-16">
      <GridContainer className="text-start text-primary gap-y-8">
        <FadeIn direction='down' duration={1} delay={0.2} className='col-span-full'>
          <h3 className="text-2xl">Clientes que usam as soluções da PayBrokers</h3>
        </FadeIn>
        <FadeIn direction='left' duration={2} delay={0.4} className='col-span-full'>
          <GridContainer className="col-span-full flex flex-col md:flex-row justify-center lg:justify-between items-center flex-wrap lg:space-x-8">
            <Image src="/assets/customers/superbet.svg" alt="Superbet" width={150} height={50} />
            <Image src="/assets/customers/esportes-da-sorte.svg" alt="Esportes da sorte" width={335} height={50} />
            <Image src="/assets/customers/blaze.svg" alt="Blaze" width={150} height={50} />
            <Image src="/assets/customers/nuvei.svg" alt="Nuvei" width={150} height={50} />
          </GridContainer>
        </FadeIn>
      </GridContainer>
    </section>
  );
};

