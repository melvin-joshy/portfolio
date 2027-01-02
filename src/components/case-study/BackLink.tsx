import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FONTS } from "@/components/projects/projectStyle";

export function BackLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-9 items-center gap-2 text-[13px] text-white/75 transition-colors duration-200 hover:text-white"
      style={{ fontFamily: FONTS.text }}
    >
      <ArrowLeft
        aria-hidden
        size={16}
        strokeWidth={1.75}
        className="transition-transform duration-200 group-hover:-translate-x-0.5"
      />
      {children}
    </Link>
  );
}
