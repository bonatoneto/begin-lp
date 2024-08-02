import Image from "next/image";
import Button from "./button";

type CardProps = {
  title: string;
  description: string;
  image: string;
  index: number
  bgColor: string;
  productBgColor: string
};

export const FeatureCardMobile = ({
  title,
  description,
  image,
  index,
  bgColor,
  productBgColor
}: CardProps) => {
  return (
    <div className={`flex flex-col justify-between w-full h-full min-w-[354px] py-6 px-4 rounded-lg ${bgColor} text-reg-light`}>
      <div className="flex justify-between gap-11">
        <div className="min-h-72">
          <h2 className="max-w-[75%] mb-2 text-2xl leading-7 font-light">{title}</h2>
          <p className="mb-7">{description}</p>
        </div>
        <span>0{index + 1}</span>
      </div>
      <div className={`relative flex justify-center h-[150px] rounded-[22px] mb-4 ${productBgColor} z-20`}>
        <Image
          className='absolute bottom-0 max-h-[168px]'
          src={image}
          width={664}
          height={664}
          alt='imagem do produto'
        />
      </div>
      <div className="flex justify-center">
        <Button href='#contact' text="COMPRAR AGORA" />
      </div>
    </div>
  );
};
