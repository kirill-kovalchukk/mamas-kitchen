import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { CartButton } from "./CartButton";
import { SiteMenu } from "./SiteMenu";

export function Header() {
  const { phone, phoneHref } = siteConfig.contacts;

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-cream/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-2 sm:h-20">
        <Logo />
        <div className="flex shrink-0 items-center">
          <a
            href={phoneHref}
            aria-label={`Позвонить ${phone}`}
            className="hidden h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold transition-colors hover:bg-cream-deep/60 min-[420px]:inline-flex"
          >
            <Phone className="h-5 w-5 text-brand" />
            <span className="hidden lg:inline">{phone}</span>
          </a>
          <CartButton />
          <SiteMenu />
        </div>
      </Container>
    </header>
  );
}