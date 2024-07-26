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
    <section className="flex flex-col items-center justify-center relative">
      <Image
        src="/assets/depositions/fruit-left.svg"
        alt="Frutas Laranjas"
        width={307.338}
        height={628.746}
        className="absolute top-[6rem] left-0 z-10"
      />
      <Image
        src="/assets/depositions/fruir-right.svg"
        alt="Frutas Vermelhas"
        width={307}
        height={400}
        className="absolute top-[-10rem] right-0 z-20"
      />
      <div className="max-w-[1440px] w-full mx-auto bg-[#E9EAEF] relative">
        <Image
          src="/assets/depositions/background-t.png"
          alt="Depositions background"
          width={1440}
          height={700}
          className="absolute -top-24 mx-auto right-0 left-0 z-0"
        />
        <GridContainer className="flex justify-center flex-col items-center pt-[8rem] pb-[4rem] z-20">
          <div className="col-span-full max-w-[55rem] z-20 mx-auto">
            <p
              className="text-[2rem] leading-[2.8rem] text-secondary font-normal min-h-[270px]"
            >
              {selectedMessage?.message}
            </p>
            <p
              className="mt-[1.5rem] text-[1rem] leading-[1.5rem] text-secondary font-extrabold text-center"
            >
              {selectedMessage?.name}
            </p>
            <p
              className="text-[1rem] leading-[1.5rem] text-secondary font-normal text-center"
            >
              {selectedMessage?.pub}
            </p>
            <div className="flex gap-[0.5rem] justify-center mt-[2.12rem] h-[2rem]">
              {messages.map((message, index) => message.selected ? (
                <div
                  key={index}
                  className="w-[0.75rem] h-[0.75rem] rounded-full cursor-pointer bg-black"
                  onClick={() => select(index)}
                ></div>
              ) : (
                <div
                  key={index}
                  className="w-[0.75rem] h-[0.75rem] rounded-full cursor-pointer bg-slate-400"
                  onClick={() => select(index)}
                ></div>
              ))}
            </div>
          </div>
          <p
            className="text-center text-violet-light text-[10rem] font-black italic leading-[13.2rem] uppercase leading-trim text-cap z-20"
          >
            Depoimentos
          </p>
        </GridContainer>
        <Image
          src="/assets/depositions/background-b.png"
          alt="Depositions background"
          width={1440}
          height={700}
          className="absolute -bottom-24 mx-auto right-0 left-0 max-w-[1440px]"
        />
      </div>
    </section>
  )
}
