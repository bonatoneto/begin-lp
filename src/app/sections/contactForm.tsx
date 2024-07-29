import Image from "next/image";
import { InputText } from "../components/inputText";
import { TextArea } from "../components/textArea";

const ContactForm = () => {
  return (
    <section className="mb-6 md:mb-10 lg:mb-20" id="contact">
      <div className="lg:container lg:custom-m-w lg:grid sm:grid-cols-4 md:grid-cols-8 lg:grid-cols-12">
        <div className="flex justify-center col-span-full bg-blue-darker p-16 gap-12 lg:justify-between lg:rounded-b-[3rem] md:pt-[10rem]">
          <Image
            src="/assets/depositions/background-b.png"
            alt="Depositions background"
            width={3000}
            height={700}
            className="absolute -mt-[70px] md:-mt-[176px] md:left-0 3xl:-mt-[230px]"
          />
          <h2
            className="text-4xl lg:text-5xl hidden lg:block font-bold text-reg-light leading-[139%] max-w-[37rem] tracking-[-0.00119rem]"
          >
            Vamos conversar?
            <br />
            Como podemos te ajudar a criar experiências únicas com os produtos Begin<span
              className="font-normal"
            >®</span>
          </h2>
          <form action="/" className="flex flex-col w-full max-w-[38rem] min-w-80 gap-4">
            <InputText placeholder="Seu nome" />
            <InputText placeholder="Nome da empresa" />
            <InputText placeholder="Você prefere contato por qual meio?" />
            <InputText placeholder="Seu telefone" />
            <InputText placeholder="Seu e-mail" />
            <TextArea placeholder="Mensagem" />
            <button
              type="submit"
              className="w-full rounded-2xl py-3 text-[1.1875rem] font-black text-blue-darker	bg-reg-normal hover:bg-[#d66791] transition-all ease-in-out"
            >Enviar</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
