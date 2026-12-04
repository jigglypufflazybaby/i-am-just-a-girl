import Link from "next/link";
import type { CSSProperties } from "react";

export function Vinyl({
  name,
  image,
  href,
  style,
}: {
  name: string;
  image: string;
  href: string;
  style?: CSSProperties;
}) {
  return (
    <Link
      href={href}
      className="vinyl card-hover group relative mr-24 block aspect-square w-40 sm:mr-28 sm:w-48"
      style={style}
    >
      {/* record, slides out from behind the sleeve */}
      <div
        className="slide-out absolute inset-0 z-0"
        style={{ "--slide": "60%" } as CSSProperties}
      >
        <div className="vinyl-disc spin-on-hover absolute inset-[3%] rounded-full">
          <div
            className="absolute left-1/2 top-1/2 h-[36%] w-[36%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-2"
            style={{ borderColor: "var(--parcel)" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="" className="h-full w-full object-cover" />
          </div>
          <div
            className="absolute left-1/2 top-1/2 h-[5%] w-[5%] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: "var(--parcel)" }}
          />
        </div>
      </div>

      {/* sleeve */}
      <div
        className="relative z-10 h-full w-full overflow-hidden"
        style={{ boxShadow: "0 8px 18px rgba(41,16,12,0.45)" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={name} className="h-full w-full object-cover" />
      </div>

      <p className="script absolute -bottom-9 left-0 z-10 w-full truncate text-center text-2xl leading-none">
        {name}
      </p>
    </Link>
  );
}