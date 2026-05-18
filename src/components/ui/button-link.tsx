import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric";
  const variants = {
    primary:
      "bg-gradient-to-r from-electric to-electric-bright text-white shadow-lg shadow-electric/25 hover:shadow-electric/40 hover:-translate-y-0.5",
    secondary:
      "glass text-foreground hover:border-electric/40 hover:bg-white/[0.06]",
    ghost: "text-foreground hover:text-electric",
  };

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
