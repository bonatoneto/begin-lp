import { KeyTextField } from '@prismicio/client';
import Image from 'next/image';

type ButtonProps = {
  href: string;
  text: KeyTextField;
  primaryIcon?: string;
}

const Button = ({ href, text }: ButtonProps) => {
  return (
    <a
      href={href}
      className='rounded-[62rem] bg-[#C0C971] py-2 px-6 max-w-max flex items-center gap-4 hover:bg-[#A0A75E] transition-all ease-in-out'
    >
      <span className='text-[#252A61] font-black'>{text}</span> 
      <Image
        src="/assets/hero/arrow-right.png"
        alt="ícone seta"
        width={20}
        height={20}
      />
    </a>
  );
};

export default Button;
