"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChefHat } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Logo() {
  const pathname = usePathname();

  const onClick = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      window.history.replaceState(null, "", "/"); // убираем #menu из адреса
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${siteConfig.name}: в начало`}
      className="group inline-flex items-center gap-2.5"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-gradient text-white shadow-warm transition-transform duration-300 group-hover:rotate-6">
        <ChefHat className="h-5 w-5" strokeWidth={1.75} />
      </span>
      <span className="font-display text-xl font-bold tracking-tight">
        Mama&apos;s <span className="text-brand">Kitchen</span>
      </span>
    </Link>
  );
}