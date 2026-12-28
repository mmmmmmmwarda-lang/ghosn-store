import Image from "next/image";

type OliveBranchProps = {
  className?: string;
};

const OLIVE_PROPS = {
  src: "/brand/olive.png",
  alt: "",
  sizes: "(max-width: 768px) 180px, 280px",
  width: 1728,
  height: 2304,
};

export function OliveBranch({ className = "w-40 sm:w-64" }: OliveBranchProps) {
  return (
    <div aria-hidden="true" className={`pointer-events-none relative ${className}`}>
      <Image {...OLIVE_PROPS} className="h-auto w-full object-contain" />
    </div>
  );
}
