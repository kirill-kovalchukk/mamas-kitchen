import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DeliveryInfo } from "@/components/product/DeliveryInfo";

export const metadata: Metadata = {
  title: "Контакты",
  description: `Контакты ${siteConfig.name}: телефон, адрес и условия получения заказа.`,
};

function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-card border border-line bg-white p-6 shadow-soft">
      <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-brand-gradient text-white">
        <Icon className="h-5 w-5" />
      </span>
      <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-brand">{title}</h2>
      <div className="mt-2 text-lg font-semibold">{children}</div>
    </div>
  );
}

export default function ContactsPage() {
  const { phone, phoneHref, address, workingHours, instagram, telegram } = siteConfig.contacts;
  const socials = [
    { label: "Instagram", href: instagram },
    { label: "Telegram", href: telegram },
  ].filter((s) => s.href);

  return (
    <Container className="py-10 sm:py-14">
      <SectionHeading
        eyebrow="Контакты"
        title="Свяжитесь с нами"
        description="Позвоните, чтобы уточнить заказ, договориться о доставке или забрать готовые блюда."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <InfoCard icon={Phone} title="Телефон">
          <a href={phoneHref} className="hover:text-brand">
            {phone}
          </a>
        </InfoCard>

        {address && (
          <InfoCard icon={MapPin} title="Адрес">
            {address}
          </InfoCard>
        )}

        {workingHours && (
          <InfoCard icon={Clock} title="Часы работы">
            {workingHours}
          </InfoCard>
        )}
      </div>

      {socials.length > 0 && (
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line bg-white px-5 py-2 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
            >
              {s.label}
            </a>
          ))}
        </div>
      )}

      <div className="mx-auto mt-14 max-w-2xl">
        <h2 className="mb-5 text-center font-display text-2xl font-bold">Как получить заказ</h2>
        <DeliveryInfo />
      </div>

      <div className="mt-10 text-center">
        <a
          href={phoneHref}
          className="bg-brand-gradient shadow-warm inline-flex h-13 items-center justify-center gap-2 rounded-full px-8 font-semibold text-white transition-all hover:-translate-y-0.5"
        >
          <Phone className="h-4 w-4" /> Позвонить
        </a>
      </div>
    </Container>
  );
}