import Image from "next/image";
import Button from "./button";
import { ImageField, RichTextField } from "@prismicio/client";
import { ColorField } from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

type CardProps = {
  title: RichTextField;
  description: RichTextField;
  image: ImageField;
  index: number;
  bgColor: ColorField;
  productBgColor: ColorField;
};

export const FeatureCardMobile = ({
  title,
  description,
  image,
  index,
  bgColor,
  productBgColor,
}: CardProps) => {
  return (
    <div
      className={`flex flex-col justify-between w-full h-full min-w-[320px] py-6 px-4 rounded-lg text-reg-light`}
      style={{ backgroundColor: `${bgColor}`}}
    >
      <div className="flex justify-between gap-11">
        <div className="min-h-72">
          <div className="max-w-[75%] mb-2 text-2xl leading-7 font-light">
            <PrismicRichText field={title} />
          </div>
          <div className="mb-7">
            <PrismicRichText field={description} />
          </div>
        </div>
        <span>0{index + 1}</span>
      </div>
      <div
        className={`relative flex justify-center h-[150px] rounded-[22px] mb-4 z-20`}
        style={{ backgroundColor: `${productBgColor}`}}
      >
        <PrismicNextImage
          className="absolute bottom-0 max-h-[168px]"
          field={image}
          width={664}
          height={664}
        />
      </div>
      <div className="flex justify-center">
        <Button href="#contact" text="COMPRAR AGORA" />
      </div>
    </div>
  );
};
