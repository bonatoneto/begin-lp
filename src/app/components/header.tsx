'use client';

import Image from 'next/image';

import GridContainer from "./grid";
import { usePathname, useRouter } from 'next/navigation';
import Button from './button';
import { useState } from 'react';
import { MobileMenu } from './mobileMenu';

export default function Header() {
  const [isOpenMobileMenu, setIsOpenMobileMenu] = useState(false)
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
    <header id="bg" className="bg-primary col-span-12 sticky top-0 w-full z-[100]">
      {!isOpenMobileMenu ? (
        <GridContainer>
          <div className="col-span-full flex items-center justify-between py-4">
            <Image src="/assets/header/logo.svg" alt="logo Begin" width={87.324} height={56.06} onClick={() => smoothScroll('home')} />
            <nav>
              <ul className="hidden font-poppins text-secondary lg:flex gap-10 items-center">
                <li><button onClick={() => smoothScroll('hero')} className="hover:font-black">INÍCIO</button></li>
                <li><button onClick={() => smoothScroll('products')} className="hover:font-black">PRODUTOS</button></li>
                <li><button onClick={() => smoothScroll('depositions')} className="hover:font-black">DEPOIMENTOS</button></li>
                <li><button onClick={() => smoothScroll('contact')} className="hover:font-black">CONTATO</button></li>
              </ul>
            </nav>
            <div className="hidden lg:block">
              <Button href='#contact' text="COMPRAR AGORA"  />
            </div>
            <button className="block lg:hidden" onClick={() => setIsOpenMobileMenu(!isOpenMobileMenu)}>
              <Image src="assets/header/menu-hamburger.svg" width={24} height={16} alt="ícone mobile menu" />
            </button>
          </div>
        </GridContainer>
      ) : (
        <MobileMenu
          isOpenMenu={() => setIsOpenMobileMenu(!isOpenMobileMenu)}
        />
      )}
    </header>
  );
}
