'use client'

import { useState } from 'react';
import Image from 'next/image';

type ButtonProps = {
  href: string;
  text: string;
  primaryIcon: string;
  hoverIcon: string;
  className?: string;
}

const Button = ({ href, text, primaryIcon, hoverIcon, className }: ButtonProps) => {
  const [hover, setHover] = useState(false);

  return (
    <a
      href={href}
      className={`bg-transparent border-[1px] border-primary text-primary rounded-[3rem] px-8 py-4 flex items-center gap-9 hover:bg-primary hover:text-[#003652] ${className}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <span>{text}</span>
      <Image
        src={hover ? hoverIcon : primaryIcon}
        alt="Arrow Icon"
        width={15}
        height={15}
      />
    </a>
  );
};

export default Button;
