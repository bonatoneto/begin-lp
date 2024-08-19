import { PrismicRichText } from "@prismicio/react";
import GridContainer from "./grid";
import { PrismicNextImage } from "@prismicio/next";
import { SecaoProdutosSliceDefaultPrimarySyrupsItem, Simplify } from "../../../prismicio-types";

type ProductListProps = {
  products: Simplify<SecaoProdutosSliceDefaultPrimarySyrupsItem>[]
}

export const ProductList = ({ products }: ProductListProps) => {
  return (
    <ul>
      <GridContainer className="col-span-full mt-20 gap-x-4 xl:gap-x-8 gap-y-16">
        {products.map((item, index) => (
          <li
            key={index}
            className="col-span-2 md:cols-span-4 lg:col-span-3 flex flex-col items-center justify-center gap-4"
          >
            <div
              className="rounded-[3rem] relative h-[18rem] lg:h-[15rem] xl:h-[18rem] max-w-[18rem] w-full"
              style={{
                backgroundColor: `${item.productBackgroundColor}`,
              }}
            >
              <PrismicNextImage
                field={item.image}
                width={683.39}
                height={512.543}
                className="absolute bottom-0 rounded-[3rem]"
              />
            </div>
            <div className="flex flex-col gap-2 text-center">
              <PrismicRichText field={item.productName} />
              <PrismicRichText field={item.productDescription} />
            </div>
          </li>
        ))}
      </GridContainer>
    </ul>
  );
};
