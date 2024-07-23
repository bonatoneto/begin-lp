'use client';

import Image from 'next/image';

import { useState } from "react";
import HamburgerMenu from "./hamburguerMenu";
import GridContainer from "./grid";
import { usePathname, useRouter } from 'next/navigation';

export default function Header() {
  // const [srcMenuIcon, setSrcMenuIcon] = useState("/assets/hamburgerMenu.svg");
  const { push } = useRouter();
  const pathname = usePathname();

  const smoothScroll = (id: string) => {
    if (pathname !== '/') {
      push(`/#${id}`, undefined);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  };

  return (
    <header id="bg" className="bg-primary col-span-12 sticky top-0 left-0 w-full z-30">
      <GridContainer>
        <div className="col-span-full flex items-center justify-between py-4">
          <Image src="/assets/header/logo.svg" alt="logo Cássia Zonato" width={87.324} height={56.06} onClick={() => smoothScroll('home')} />
          <nav>
            <ul className="hidden font-poppins text-secondary lg:flex gap-10 items-center">
              <li><button onClick={() => smoothScroll('home')} className="link">INÍCIO</button></li>
              <li><button onClick={() => smoothScroll('products')} className="link">PRODUTOS</button></li>
              <li><button onClick={() => smoothScroll('feedbacks')} className="link">DEPOIMENTOS</button></li>
              <li><button onClick={() => smoothScroll('contact')} className="link">CONTATO</button></li>
            </ul>
          </nav>
            <a className='rounded-[62rem] bg-[#C0C971] py-2 px-6'>
              <span className='text-[#252A61]'>COMPRAR AGORA</span>
            </a>
          {/* <HamburgerMenu src={srcMenuIcon} /> */}
        </div>
      </GridContainer>
    </header>
  );
}
