'use client'

import Image from 'next/image';
import GridContainer from "../components/grid";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AnimatedInput } from '../components/input';
import { AnimatedSelect } from '../components/select';
import { FadeIn } from '../components/fadeIn';

const sectorOptions = [
  { value: 'technology', label: 'Technology' },
  { value: 'finance', label: 'Finance' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'education', label: 'Education' },
  { value: 'manufacturing', label: 'Manufacturing' },
];

export const formSchema = z.object({
  name: z.string().min(1, { message: 'Nome é obrigatório' }),
  email: z.string().email({ message: "Email inválido" }),
  phone: z.string().min(1, { message: 'Celular é obrigatório' }).min(15, { message: 'Telefone não é válido.' })
    .refine(
      (value) => {
        const regex = /^\(\d{2}\) \d{5}-\d{4}$/;
        return regex.test(value);
      },
      { message: 'Número de celular inválido' }
    ),
  sector: z.string(),
  acceptEmail: z.boolean(),
});

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<z.infer<typeof formSchema>>({
    mode: 'onBlur',
    resolver: zodResolver(formSchema),
  });

  const nameValue = watch("name");
  const emailValue = watch("email");
  const phoneValue = watch("phone");
  const sectorValue = watch("sector");
  const acceptEmailValue = watch("acceptEmail");

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      const response = await fetch('/api/submitForm', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Falha ao enviar os dados do formulário.');
      }

      const responseData = await response.json();
      console.log('Resposta do servidor:', responseData);
      alert('Formulário enviado com sucesso!');
    } catch (error) {
      console.error('Erro ao enviar o formulário:', error);
      alert('Erro ao enviar o formulário. Tente novamente mais tarde.');
    }
  };


  console.log('NAME: ', nameValue)
  console.log('Error: ', errors)

  return (
    <section id="contactForm" className="relative bg-black lg:pt-28 pb-16">
      <div className="absolute bottom-0 left-0 right-0 h-[55rem]">
        <Image
          src="/assets/contact-form/background.png"
          alt="Form background"
          layout="fill"
          objectFit="cover"
          objectPosition='center top'
          className="z-0"
        />
      </div>
      <GridContainer className='relative z-10 pb-16 lg:pb-28 gap-x-4 text-primary border-t-primary border-t-[1px] pt-16 md:pt-32'>
        <div className="col-span-full flex items-center justify-center md:justify-start  mb-16">
          <Image
            src="/assets/hero/logo.png"
            alt="PayBrokers"
            width={213}
            height={50}
            quality={100}
          />
        </div>
        <FadeIn direction='right' duration={1} delay={0.4} className='col-span-full md:col-span-7 '>
          <h3 className="text-5xl lg:text-6xl lg:leading-[146.667%]">Vamos conversar <br /> sobre a sua operação?</h3>
        </FadeIn>
        <FadeIn direction='left' duration={1} delay={0.4} className='col-span-full md:col-span-5'>
          <div className='flex items-center md:max-w-[70%] mt-6 l:mt-0'>
            <p>Acreditamos que os dois ativos mais importantes para um operador são uma marca forte e confiável e usuários engajados com uma experiência de jogo única.</p>
          </div>
        </FadeIn>
      </GridContainer>
      <form onSubmit={handleSubmit(onSubmit)} className="w-full">
        <GridContainer className='gap-x-8 gap-y-8 text-primary border-b-primary border-b-[1px] z-10'>
          <div className='col-span-full md:col-span-4 lg:col-span-6 flex flex-col gap-8 md:max-w-[80%]'>
              <AnimatedInput
                label="Seu nome"
                name="name"
                register={register}
                error={errors.name}
                isValid={!errors.name}
                isFilled={!!nameValue}
              />
              <AnimatedSelect
                label="Qual setor da sua empresa?"
                name="sector"
                register={register}
                options={sectorOptions}
                error={errors.sector}
                isValid={!errors.sector}
                isFilled={!!sectorValue}
              />
            </div>

            <div className='col-span-full md:col-span-4 lg:col-span-6 flex flex-col gap-8 text-primary mb- lg:mb-20 md:max-w-[80%]'>
              <AnimatedInput
                label="Seu Telefone *"
                name="phone"
                register={register}
                error={errors.phone}
                isValid={!errors.phone}
                isFilled={!!phoneValue}
                mask='(99) 99999-9999'
              />

              <AnimatedInput
                label="Seu e-mail"
                name="email"
                register={register}
                error={errors.email}
                isValid={!errors.email}
                isFilled={!!emailValue}
              />
            </div>

            <div className='col-span-full z-10 flex flex-col sm:flex-row items-center justify-center md:justify-between mb-32 md:mb-52 gap-8'>
              <div className='flex items-center'>
                <input
                  id="acceptEmail"
                  type="checkbox"
                  {...register("acceptEmail")}
                  className="hidden"
                />
                <label htmlFor="acceptEmail" className="flex items-center cursor-pointer">
                    <div className="w-4 h-4 flex items-center justify-center bg-transparent border-[1px] border-primary">
                    <svg
                      className={`w-4 h-4 text-primary ${acceptEmailValue ? '' : 'hidden'}`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span className="ml-2">Aceito receber informações via e-mail</span>
                </label>
                {errors.acceptEmail && (
                  <span className="text-red-500 text-sm ml-2">{errors.acceptEmail.message}</span>
                )}
              </div>
              <button className='bg-transparent border-[1px] border-primary text-primary rounded-[3rem] px-8 py-4 flex justify-center gap-9 hover:bg-primary hover:text-[#003652] min-w-56'>
                ENVIAR
              </button>
          </div>
        </GridContainer>
      </form>
      <GridContainer>
        <div className='col-span-full flex flex-col md:flex-row gap-2 items-center justify-center md:justify-between text-primary pt-10 pb-12 z-10 text-center md:text-start'>
          <div className='flex flex-col'>
            <span>PayBrokers</span>
            <span>  Cnpj 1111.1111.111/0001-63</span>
          </div>

          <div>
            <span>Copyright © Paybrokers 2024 All Rights Reserved</span>
          </div>
        </div>
      </GridContainer>
    </section>
  );
}

export default ContactForm;
