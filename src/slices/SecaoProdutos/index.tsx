"use client";

import Button from "@/app/components/button";
import GridContainer from "@/app/components/grid";
import { ProductList } from "@/app/components/productList";
import { ProductMarquee } from "@/app/components/productMarquee";
import { Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { Fragment, useState } from "react";

export type SecaoProdutosProps =
  SliceComponentProps<Content.SecaoProdutosSlice>;

const SecaoProdutos = ({ slice }: SecaoProdutosProps): JSX.Element => {
  const [activeTab, setActiveTab] = useState(
    slice.primary.productsMenu[0]?.productTypeOption,
  );
  const productsMarquee = slice.primary.productsMenu.map(
    (text) => text.marquee,
  ) as string[];

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
    >
      <div className="pt-16 md:pt-32 lg:pt-48" id="products">
        <GridContainer>
          <div className="col-span-full flex justify-center items-center flex-col gap-4">
            <div className="text-secondary text-[2.5rem] md:text-[4rem] leading-[120%] font-bold text-start md:text-center max-w-[90%]">
              <PrismicRichText field={slice.primary.sectionTitle} />
            </div>
            <div className="text-base md:text-2xl text-start md:text-center text-secondary max-w-[90%]">
              <PrismicRichText field={slice.primary.sectionTitle} />
            </div>
          </div>
        </GridContainer>

        <div className="flex flex-col items-center mt-11 mb-11 lg:mt-20 lg:mb-10">
          <div className="rounded-[4rem] bg-[#E9EAEF] p-2 cursor-pointer flex items-center text-xs md:text-base">
            <ul className="flex font-bold">
              {slice.primary.productsMenu.map((item, index) => (
                <Fragment key={`${index}-${item.productTypeOption}`}>
                  <li
                    className={`px-4 md:px-8 py-2 ${activeTab === item.productTypeOption ? "text-white bg-[#252A61] rounded-[4rem]" : "text-gray-500"}`}
                    onClick={() => setActiveTab(`${item.productTypeOption}`)}
                  >
                    {item.productTypeOption}
                  </li>
                  <hr className="bg-[#C0C0C0] mx-4 w-[2px] h-6 self-center last:hidden" />
                </Fragment>
              ))}
            </ul>
          </div>

          <div className={`${activeTab === "XAROPES" ? "block" : "hidden"}`}>
            <ProductList products={slice.primary.syrups.slice(0, 4)} />

            <ProductMarquee marquee={[productsMarquee[0]]} />

            <ProductList products={slice.primary.syrups.slice(4, 8)} />
          </div>

          <div className={`${activeTab === "ESPUMAS" ? "block" : "hidden"}`}>
            <ProductList products={slice.primary.foams.slice(0, 4)} />

            <ProductMarquee marquee={[productsMarquee[1]]} />

            <ProductList products={slice.primary.foams.slice(4, 8)} />
          </div>
          <div className={`${activeTab === "FRUTAS" ? "block" : "hidden"}`}>
            <ProductList products={slice.primary.fruits.slice(0, 4)} />

            <ProductMarquee marquee={[productsMarquee[2]]} />

            <ProductList products={slice.primary.fruits.slice(4, 8)} />
          </div>
  
          <div className="mt-4 lg:mt-10">
            <Button text="COMPRAR AGORA" href="#contact" />
          </div>
  
        </div>
      </div>
    </section>
  );
};

export default SecaoProdutos;
