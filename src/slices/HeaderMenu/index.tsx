"use client";

import Button from "@/app/components/button";
import GridContainer from "@/app/components/grid";
import { MobileMenu } from "@/app/components/mobileMenu";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
export type HeaderMenuProps = SliceComponentProps<Content.HeaderMenuSlice>;

const HeaderMenu = ({ slice }: HeaderMenuProps): JSX.Element => {
  const [isOpenMobileMenu, setIsOpenMobileMenu] = useState(false);
  const { push } = useRouter();
  const pathname = usePathname();

  const smoothScroll = (id: string) => {
    if (pathname !== "/") {
      push(`/#${id}`, undefined);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  };

  const primary = slice.primary

  return (
    <header
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="bg-primary col-span-12 sticky top-0 w-full z-[100]"
    >
      <div id="bg">
        {!isOpenMobileMenu ? (
          <GridContainer>
            <div className="col-span-full flex items-center justify-between py-4">
              <Image
                src="/assets/header/logo.svg"
                alt="logo Begin"
                width={87.324}
                height={56.06}
                onClick={() => smoothScroll("home")}
              />
              <nav>
                <ul className="hidden font-poppins text-secondary lg:flex gap-10 items-center">
                  {primary.menu.map((item, index) => (
                    <li key={`${index}=${item.option}`}>
                      <button
                        onClick={() => smoothScroll(item.link ?? '#')}
                        className="hover:font-black uppercase"
                      >
                        {item.option}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="hidden lg:block">
                <Button href={primary.ctalink ?? "#"} text={primary.cta} />
              </div>
              <button
                className="block lg:hidden"
                onClick={() => setIsOpenMobileMenu(!isOpenMobileMenu)}
              >
                <Image
                  src="assets/header/menu-hamburger.svg"
                  width={24}
                  height={16}
                  alt="ícone mobile menu"
                />
              </button>
            </div>
          </GridContainer>
        ) : (
          <MobileMenu
            isOpenMenu={() => setIsOpenMobileMenu(!isOpenMobileMenu)}
            menuData={primary}
          />
        )}
      </div>
    </header>
  );
};

export default HeaderMenu;
