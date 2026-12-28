import Image from "next/image";

/** Top-right in both languages, with a soft cast shadow. Decorative only. */
export function OliveBranch() {
  const props = { src: "/brand/olive.png", alt: "", width: 1728, height: 2304, sizes: "(max-width: 768px) 55vw, 34vw" };
  return (
    <div aria-hidden className="pointer-events-none absolute right-0 top-0 z-10 w-[55%] md:right-[8%] md:w-[34%] md:max-w-[560px]">
      <Image {...props} className="branch absolute left-[14%] top-[8%] h-auto w-full opacity-10 blur-[5px] brightness-0" />
      <Image {...props} className="branch relative h-auto w-full" preload />
    </div>
  );
}
