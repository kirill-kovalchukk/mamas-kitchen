"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronRight, Menu, Phone, X } from "lucide-react";
import { siteConfig } from "@/config/site";

function DrawerLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center justify-between rounded-xl px-3 py-3 text-base font-semibold transition-colors hover:bg-cream-deep/60"
    >
      {children}
      <ChevronRight className="h-4 w-4 text-ink-muted" />
    </Link>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-2 px-3 text-xs font-bold uppercase tracking-[0.2em] text-brand">
      {children}
    </h2>
  );
}

export function SiteMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const { phone, phoneHref, instagram, telegram } = siteConfig.contacts;
  const socials = [
    { label: "Instagram", href: instagram },
    { label: "Telegram", href: telegram },
  ].filter((s) => s.href);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label="Открыть меню"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-cream-deep/60"
      >
        <Menu className="h-5 w-5" />
      </button>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-[100]">
            <button
              type="button"
              aria-label="Закрыть меню"
              onClick={close}
              className="animate-fade-in absolute inset-0 bg-ink/40 backdrop-blur-sm"
            />
            <aside
              role="dialog"
              aria-modal="true"
              aria-label="Меню сайта"
              className="animate-slide-in absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-cream shadow-warm"
            >
              <div className="flex h-16 items-center justify-between border-b border-line px-5">
                <span className="font-display text-lg font-bold">Меню</span>
                <button
                  type="button"
                  aria-label="Закрыть меню"
                  onClick={close}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-cream-deep/60"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
                <nav aria-label="Меню">
                  <SectionTitle>Меню</SectionTitle>
                  <DrawerLink href="/menu" onClick={close}>
                    Всё меню
                  </DrawerLink>
                </nav>
                <nav aria-label="Информация">
                  <SectionTitle>Информация</SectionTitle>
                  {siteConfig.infoLinks.map((l) => (
                    <DrawerLink key={l.href} href={l.href} onClick={close}>
                      {l.label}
                    </DrawerLink>
                  ))}
                  <DrawerLink href="/cart" onClick={close}>
                    Корзина
                  </DrawerLink>
                </nav>
              </div>

              <div className="space-y-3 border-t border-line p-4">
                <a
                  href={phoneHref}
                  className="bg-brand-gradient shadow-warm inline-flex h-12 w-full items-center justify-center gap-2 rounded-full font-semibold text-white"
                >
                  <Phone className="h-4 w-4" /> {phone}
                </a>
                {socials.length > 0 && (
                  <div className="flex gap-2">
                    {socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 rounded-full border border-line bg-white py-2 text-center text-sm font-semibold hover:border-brand hover:text-brand"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </aside>
          </div>,
          document.body,
        )}
    </>
  );
}
