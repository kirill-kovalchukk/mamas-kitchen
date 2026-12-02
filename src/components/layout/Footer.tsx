import Link from "next/link";
import { siteConfig } from "@/config/site";
import type { CategoryItem } from "@/lib/data/categories";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

const headingClass =
  "mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand";

export function Footer({ categories }: { categories: CategoryItem[] }) {
  const { phone, phoneHref, address, workingHours, instagram, telegram } =
    siteConfig.contacts;
  const socials = [
    { label: "Instagram", href: instagram },
    { label: "Telegram", href: telegram },
  ].filter((s) => s.href);

  return (
    <footer className="mt-8 border-t border-line bg-cream-soft">
      <Container className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 sm:py-12 lg:grid-cols-4">
        <div className="col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
            {siteConfig.description}
          </p>
        </div>

        <nav aria-label="Меню в подвале">
          <h2 className={headingClass}>Меню</h2>
          <ul className="space-y-1 text-sm">
            <li>
              <Link href="/menu" className="inline-block py-1.5 font-medium hover:text-brand">
                Всё меню
              </Link>
            </li>
            {categories.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/menu?category=${c.slug}`}
                  className="inline-block py-1.5 font-medium hover:text-brand"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Информация">
          <h2 className={headingClass}>Информация</h2>
          <ul className="space-y-1 text-sm">
            {siteConfig.infoLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-1.5 font-medium hover:text-brand">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/cart" className="inline-block py-1.5 font-medium hover:text-brand">
                Корзина
              </Link>
            </li>
          </ul>
        </nav>

        <div className="col-span-2 lg:col-span-1">
          <h2 className={headingClass}>Контакты</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={phoneHref} className="font-semibold hover:text-brand">
                {phone}
              </a>
            </li>
            {address && <li>{address}</li>}
            {workingHours && <li>{workingHours}</li>}
          </ul>
          {socials.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
                >
                  {s.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </Container>

      <div className="border-t border-line pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 text-center text-xs text-ink-muted">
        © {new Date().getFullYear()} {siteConfig.name} · {siteConfig.owner}
      </div>
    </footer>
  );
}