type ProductMarqueeProps = {
  marquee: string[]
}

export const ProductMarquee = ({ marquee }: ProductMarqueeProps) => {
  const generateSpans = (count: number, texts: string[]) => {
    const spans = [];
    let lastText = null;
    for (let i = 0; i < count; i++) {
      let nextText = texts[i % texts.length];
      if (nextText === lastText) {
        nextText = texts[(i + 1) % texts.length];
      }
      spans.push(
        <span key={i} className="text-[#E9EAEF] text-xs md:text-base">
          {nextText.toUpperCase()}
        </span>,
      );
      lastText = nextText;
    }
    return spans;
  };

  return (
    <div className="col-span-full bg-[#56BA6F] py-4 overflow-hidden my-14 w-[100vw] ">
      <div className="flex justify-between items-center whitespace-nowrap animate-marquee w-full gap-12 will-change-transform max-w-full">
        <div className="flex justify-between w-full text-xl gap-2">
          {generateSpans(100, marquee)}
        </div>
      </div>
    </div>
  );
};
