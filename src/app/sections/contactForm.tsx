import Image from "next/image";
import GridContainer from "../components/grid";
import { InputText } from "../components/inputText";
import { TextArea } from "../components/textArea";

const ContactForm = () => {
  return (
    <section className="mb-20">
      <GridContainer>
        <div className="flex col-span-full bg-blue-darker rounded-b-[3rem] p-16 gap-12">
          <h2
            className="text-5xl font-bold text-reg-light leading-[139%] max-w-[37rem] tracking-[-0.00119rem]"
          >
            Vamos conversar?
            <br />
            Como podemos te ajudar a criar experiências únicas com os produtos Begin<span
              className="font-normal"
            >®</span>
          </h2>
          <form action="/" className="flex flex-col w-full gap-4">
            <InputText placeholder="Seu nome" />
            <InputText placeholder="Nome da empresa" />
            <InputText placeholder="Você prefere contato por qual meio?" />
            <InputText placeholder="Seu telefone" />
            <InputText placeholder="Seu e-mail" />
            <TextArea placeholder="Mensagem" />
            <button
              type="submit"
              className="w-full h-8 rounded-2xl pl-5 text-[1.1875rem] font-black text-blue-darker	bg-reg-normal"
            >Enviar</button>
          </form>
        </div>
      </GridContainer>
    </section>
  );
}

export default ContactForm;
