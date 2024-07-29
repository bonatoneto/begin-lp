'use client'

import Image from "next/image";
import GridContainer from "../components/grid";
import { useState } from "react";

export default function Depositions() {
  const [messages, setMessages] = useState([
    {
      message: '"A Begin revolucionou nosso negócio. Seus produtos de alta qualidade como xaropes, espumas e frutas não só reduziram desperdícios e custos, como também elevaram a qualidade dos nossos drinks. Com isso, aumentamos nossos lucros e a satisfação dos clientes. Recomendo fortemente a Begin para qualquer bar que busca excelência."',
      name: 'Pedro Gouvêia',
      pub: 'Monza94 - Bar Universitário',
      selected: true,
    },
    {
      message: '"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the."',
      name: 'Pedro Gouvêia 2',
      pub: 'Monza94 - Bar Universitário 2',
      selected: false,
    },
    {
      message: '"Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur."',
      name: 'Pedro Gouvêia 3',
      pub: 'Monza94 - Bar Universitário 3',
      selected: false,
    },
    {
      message: '"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which do not look even slightly believable. If you are going to use a passage of Lorem Ipsum."',
      name: 'Pedro Gouvêia 4',
      pub: 'Monza94 - Bar Universitário 4',
      selected: false,
    },
  ])
  const selectedMessage = messages.find((m) => m.selected)

  function select(index: number) {
    const newMessages = [...messages].map((message, i) => {
      if (index === i) {
        message.selected = true
      } else {
        message.selected = false
      }
      return message
    })
    setMessages(newMessages)
  }

  return (
    <>
      <Image
          src="/assets/depositions/background-t.png"
          alt="Depositions background"
          width={3000}
          height={700}
          className=" -top-12 md:-top-24 2xl:-top-32 z-0"
        />
      <section className="relative flex flex-col items-center justify-center bg-[#E9EAEF]" id="depositions">
        <div className="block lg:hidden">
          <Image
            src="/assets/depositions/left-fruits-mobile.svg"
            alt="Frutas Laranjas"
            width={307.338}
            height={628.746}
            className="absolute -top-24 -left-28 max-h-[151px] z-10 animate-float will-change-transform md:-top-80 md:-left-0 md:max-h-full"
          />
          <Image
            src="/assets/depositions/right-fruits-mobile.svg"
            alt="Frutas Vermelhas"
            width={307}
            height={400}
            className="absolute -right-28 top-24 max-h-[120px] z-20 animate-float will-change-transform md:top-[3.5rem] md:-right-0 md:max-h-full"
          />
        </div>
        <div className="hidden lg:block">
        <Image
            src="/assets/depositions/fruit-left.svg"
            alt="Frutas Laranjas"
            width={307.338}
            height={628.746}
            className="absolute top-5 left-0 max-h-[392px] z-10 animate-float will-change-transform"
          />
          <Image
            src="/assets/depositions/fruir-right.svg"
            alt="Frutas Vermelhas"
            width={307}
            height={400}
            className="absolute -top-[270px] right-0 z-20 animate-float will-change-transform"
          />
        </div>
        <GridContainer className="flex justify-center flex-col items-center z-20">
          <div className="col-span-full max-w-[55rem] z-20 mx-auto">
            <p
              className="text-xs text-secondary font-normal md:min-h-[270px] md:text-[2rem] md:leading-[2.8rem]"
            >
              {selectedMessage?.message}
            </p>
            <p
              className="mt-4 text-[1rem] leading-[1.5rem] text-secondary font-extrabold text-center md:mt-[1.5rem] "
            >
              {selectedMessage?.name}
            </p>
            <p
              className="text-xs leading-[1.125rem] text-secondary font-normal text-center md:text-[1rem] md:leading-[1.5rem]"
            >
              {selectedMessage?.pub}
            </p>
            <div className="flex gap-[0.5rem] justify-center h-[2rem] mt-2 md:mt-[2.12rem]">
              {messages.map((message, index) => message.selected ? (
                <div
                  key={index}
                  className="w-1 h-1 rounded-full cursor-pointer bg-black md:w-[0.75rem] md:h-[0.75rem]"
                  onClick={() => select(index)}
                ></div>
              ) : (
                <div
                  key={index}
                  className="w-1 h-1 rounded-full cursor-pointer bg-slate-400 md:w-[0.75rem] md:h-[0.75rem]"
                  onClick={() => select(index)}
                ></div>
              ))}
            </div>
          </div>
          <p
            className="-ml-2 mb-8 text-center text-violet-light text-[52px] font-black italic leading-[4.2rem] uppercase leading-trim text-cap z-20 md:text-8xl  lg:mb-0 xl:text-[10rem]"
          >
            Depoimentos
          </p>
        </GridContainer>
      </section>
    </>
  )
}
