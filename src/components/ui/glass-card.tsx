import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  id?: string;
};

export function GlassCard({
  children,
  className = "",
  hover = true,
  id,
}: Props) {
  return (
    <div
      id={id}
      className={`glass rounded-2xl p-6 sm:p-8 ${
        hover ? "transition hover:border-electric/30 hover:shadow-[0_0_40px_-12px_rgba(245,132,31,0.35)]" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
