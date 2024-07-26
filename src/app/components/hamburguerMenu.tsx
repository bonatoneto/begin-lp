'use client'

import React, { useState, useRef } from 'react';
import { createPortal } from 'react-dom';

type Props = {
  src: string;
};

function HamburguerMenu({ src }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  const onClose = () => setIsOpen(false);
  const onOpen = () => setIsOpen(true);

  const smoothScroll = (id: string) => {
    onClose();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };
  return (
    <>
      <button ref={btnRef} className="p-2 rounded-md lg:hidden" onClick={onOpen}>
        <img src={src} alt="Ícone de menu" />
      </button>
      {isOpen && document && (
        createPortal(
        <div className="fixed inset-0 z-[60]">
          <div className="fixed inset-0 bg-[#050505] opacity-50" onClick={onClose}></div>
          <div className="fixed inset-y-0 right-0 z-[70] flex max-w-full pl-10">
            <div className="w-screen max-w-xs">
              <div className="flex flex-col h-full py-6 overflow-y-auto bg-background shadow-xl">
                <div className="px-4 sm:px-6">
                  <img className='ml-auto cursor-pointer w-4 h-4' onClick={onClose} src='assets/close.svg' alt="icone close" />
                </div>
                <div className="mt-6 px-4 sm:px-6">
                  <nav className="mt-8">
                    <ul className="flex flex-col gap-6 text-2xl">
                    <li><button onClick={() => smoothScroll('home')} className="text-primary-light-gray font-semibold hover:text-primary-dark-gray">Home</button></li>
                      <li><button onClick={() => smoothScroll('about')} className="text-primary-light-gray font-semibold hover:text-primary-dark-gray">Sobre mim</button></li>
                      <li><button onClick={() => smoothScroll('projects')} className="text-primary-light-gray font-semibold hover:text-primary-dark-gray">Projetos</button></li>
                      <li><button onClick={() => smoothScroll('services')} className="text-primary-light-gray font-semibold hover:text-primary-dark-gray">Serviços</button></li>
                      <li><button onClick={() => smoothScroll('feedbacks')} className="text-primary-light-gray font-semibold hover:text-primary-dark-gray">Depoimentos</button></li>
                      <li><button onClick={() => smoothScroll('galery')} className="text-primary-light-gray font-semibold hover:text-primary-dark-gray">Fotos</button></li>
                      <li><button onClick={() => smoothScroll('FAQ')} className="text-primary-light-gray font-semibold hover:text-primary-dark-gray">FAQ</button></li>
                    </ul>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>,
        document.getElementById('root') || document.body)
      )}
    </>
  );
}

export default HamburguerMenu;
