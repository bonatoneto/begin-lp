/* eslint-disable @next/next/no-img-element */
'use client'
import { useRouter } from "next/navigation";

type MobileMenuProps = {
  isOpenMenu: () => void;
};

export const MobileMenu = ({ isOpenMenu }: MobileMenuProps) => {
  const { push } = useRouter();

  function redirect(path: string) {
    isOpenMenu()
    push(`#${path}`)
  }

  return (
    <div className="h-screen w-full bg-blue-normal">
      <div className="flex justify-end w-full">
        <img
          className="mr-8 mt-8 cursor-pointer"
          src="/assets/header/close.svg"
          alt="ícone de fechar"
          onClick={isOpenMenu}
        />
      </div>
      <section className="w-full px-12 mt-8">
        <h2 className="mb-6 text-5xl font-black leading-[72px] text-white">
          MENU
        </h2>
        <nav className="relative z-40">
          <ul className="flex flex-col max-w-[80%] gap-8 ">
            <li className="pb-4 border-b border-bg-white">
              <a
                className="text-[32px] font-light hover:font-black leading-6 text-white cursor-pointer"
                title="inicio"
                onClick={isOpenMenu}
              >
                inicio
              </a>
            </li>
            <li className="pb-4 border-b border-bg-white">
              <a
                className="text-[32px] font-light hover:font-black leading-6 text-white cursor-pointer"
                title="produtos"
                onClick={() => redirect('products')}
              >
                produtos
              </a>
            </li>
            <li className="pb-4 border-b border-bg-white">
              <a
                className="text-[32px] font-light hover:font-black leading-6 text-white cursor-pointer"
                title="depoimentos"
                onClick={() => redirect('depositions')}
              >
                depoimentos
              </a>
            </li>
            <li className="pb-4">
              <a
                className="text-[32px] font-light hover:font-black leading-6 text-white cursor-pointer"
                title="contato"
                onClick={() => redirect('contact')}
              >
                contato
              </a>
            </li>
          </ul>
          <ul className="flex justify-end items-center gap-4">
            <li>
              <a href="#">
                <img
                  src="/assets/social-media/facebook.svg"
                  alt="ícone facebook"
                />
              </a>
            </li>
            <li>
              <a href="#">
                <img
                  src="/assets/social-media/instagram.svg"
                  alt="ícone instagram"
                />
              </a>
            </li>
            <li>
              <a href="#">
                <img
                  src="/assets/social-media/youtube.svg"
                  alt="ícone youtube"
                />
              </a>
            </li>
          </ul>
        </nav>
      </section>
      <img
        className="absolute -bottom-6 z-10 animate-float will-change-transform"
        src="/assets/mobile-menu/ilustra_frutas_vermelhas.png"
        alt="ilustração frutas vermelhas"
      />
      <img
        className="absolute -bottom-6 mx-auto left-[3%] sm:left-1/4 animate-float will-change-transform z-10"
        src="/assets/mobile-menu/ilustra_kiwi.png"
        alt="ilustração kiwis"
      />
      <img
        className="absolute -bottom-6 right-0 animate-float will-change-transform z-10"
        src="/assets/mobile-menu/ilustra_abacaxi.png"
        alt="ilustração abacaxis"
      />
    </div>
  );
};
