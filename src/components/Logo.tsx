"use client";

import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/i18n/client";

type Props = {
  className?: string;
  variant?: "horizontal" | "stacked";
  flush?: boolean;
};

const ALT = "Thai Prakhop Herbal Massage Studio";

export default function Logo({
  className = "",
  variant = "horizontal",
  flush = false,
}: Props) {
  const { href } = useI18n();
  return (
    <Link
      href={href("/")}
      aria-label={`${ALT} — home`}
      className={`inline-flex shrink-0 items-center ${className}`}
    >
      {variant === "stacked" ? (
        <Image
          src="/images/logo-stack-v3.png"
          alt={ALT}
          width={915}
          height={829}
          className="h-28 w-auto object-contain sm:h-36"
        />
      ) : (
        <Image
          src="/images/logo-wordmark-v3.png"
          alt={ALT}
          width={921}
          height={244}
          priority
          data-nav-logo
          className={
            flush
              ? "h-16 w-auto object-contain sm:h-20"
              : "h-14 w-auto object-contain sm:h-16 lg:h-[4.25rem]"
          }
        />
      )}
    </Link>
  );
}
