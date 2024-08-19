import { InputText } from "@/app/components/inputText";
import { TextArea } from "@/app/components/textArea";
import { Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import Image from "next/image";

export type FormularioContatoProps =
  SliceComponentProps<Content.FormularioContatoSlice>;

const FormularioContato = ({ slice }: FormularioContatoProps): JSX.Element => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
    >
      <div className="mb-6 md:mb-10 lg:mb-20" id="contact">
        <div className="lg:container lg:custom-m-w lg:grid sm:grid-cols-4 md:grid-cols-8 lg:grid-cols-12">
          <div className="flex justify-center col-span-full bg-blue-darker p-16 gap-12 lg:justify-between lg:rounded-b-[3rem] md:pt-[10rem]">
            <Image
              src="/assets/depositions/background-b.png"
              alt="Depositions background"
              width={3000}
              height={700}
              className="absolute -mt-[70px] md:-mt-[176px] md:left-0 3xl:-mt-[200px]"
            />
            <div className="text-4xl lg:text-5xl hidden lg:block font-bold text-reg-light max-w-[37rem]">
              <PrismicRichText field={slice.primary.title} />
            </div>
            <form
              action="/"
              className="flex flex-col w-full max-w-[38rem] min-w-80 gap-4"
            >
              <InputText placeholder="Seu nome" />
              <InputText placeholder="Nome da empresa" />
              <InputText placeholder="Você prefere contato por qual meio?" />
              <InputText placeholder="Seu telefone" />
              <InputText placeholder="Seu e-mail" />
              <TextArea placeholder="Mensagem" />
              <button
                type="submit"
                className="w-full rounded-2xl py-3 text-[1.1875rem] font-black text-blue-darker	bg-reg-normal hover:bg-[#d66791] transition-all ease-in-out"
              >
                Enviar
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FormularioContato;
