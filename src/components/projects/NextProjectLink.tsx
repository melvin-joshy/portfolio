import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FONTS } from "./projectStyle";

/* One-line way on to one project. Its homepage image appears above the name on
   hover or keyboard focus. Every case study ends with it. */
export function NextProjectLink({
  href,
  title,
  image,
  label = "Next project",
}: {
  href: string;
  title: string;
  image?: string;
  label?: string;
}) {
  return (
    <nav
      aria-label={label}
      className="mt-16 flex items-center justify-between gap-6 text-[18px] leading-[1.4]"
      style={{ fontFamily: FONTS.text }}
    >
      <span className="text-white/65">{label}</span>
      <Link href={href} className="group relative flex min-h-11 items-center gap-3 font-medium text-white">
        {image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={encodeURI(image)}
            alt=""
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute bottom-full right-0 z-10 mb-2 hidden aspect-video w-72 max-w-none origin-bottom-right scale-95 rounded-sm object-cover opacity-0 transition duration-300 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 md:block"
          />
        )}
        {title}
        <ArrowRight
          aria-hidden
          size={18}
          strokeWidth={1.75}
          className="shrink-0 text-white/65 transition duration-200 group-hover:translate-x-1 group-hover:text-white"
        />
      </Link>
    </nav>
  );
}
