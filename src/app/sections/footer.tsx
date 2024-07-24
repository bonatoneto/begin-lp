import Image from 'next/image';
import GridContainer from "../components/grid";

export default function Footer() {
  return (
    <footer className="pt-10">
      <GridContainer>
        <div className="flex col-span-full justify-between items-center pt-10 pb-32 border-t border-secondary">
          <p className="text-sm text-primary" title="© 2024 Begin. Todos os direitos reservados.">
            © 2024 Begin. Todos os direitos reservados.
          </p>
          <div className="flex gap-3 items-center">
            <a href="/">
              <Image
                src="/assets/footer/facebook.svg"
                alt="Facebook"
                title="Facebook"
                width={24}
                height={24}
              />
            </a>
            <a href="/">
              <Image
                src="/assets/footer/instagram.svg"
                alt="Instagram"
                title="Instagram"
                width={24}
                height={24}
              />
            </a>
            <a href="/">
              <Image
                src="/assets/footer/youtube.svg"
                alt="Youtube"
                title="Youtube"
                width={24}
                height={24}
              />
            </a>
          </div>
        </div>
      </GridContainer>
    </footer>
  );
}
