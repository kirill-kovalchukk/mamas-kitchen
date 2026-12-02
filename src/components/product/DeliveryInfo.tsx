
import {
  Car,
  Gift,
  MapPin,
  Package,
  Snowflake,
} from "lucide-react";
import { siteConfig } from "@/config/site";

function Row({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-line bg-white p-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-white">
        <Icon className="h-5 w-5" />
      </span>

      <div className="min-w-0">
        <p className="font-semibold text-ink">{title}</p>
        <div className="mt-1 text-sm leading-relaxed text-ink-muted">
          {children}
        </div>
      </div>
    </div>
  );
}

function joinList(items: readonly string[]) {
  if (items.length < 2) return items.join("");

  return `${items.slice(0, -1).join(", ")} и ${items[items.length - 1]}`;
}

export function DeliveryInfo() {
  const { address, phone, phoneHref } = siteConfig.contacts;
  const { freeFromKg, nationwideExcluded } = siteConfig.delivery;

  const excluded = joinList(nationwideExcluded);

  return (
    <div className="space-y-3">
      <Row
        icon={Gift}
        title={`Бесплатная доставка от ${freeFromKg} кг`}
      >
        <p>
          При заказе общим весом от {freeFromKg} кг доставка бесплатная.
          Детали и время согласуем по телефону после оформления.
        </p>
      </Row>

      <Row
        icon={MapPin}
        title={`Самовывоз (заказы до ${freeFromKg} кг)`}
      >
        <p>
          Заберите готовый заказ по адресу: {address}.
          Мы свяжемся с вами, как только он будет готов.
        </p>
      </Row>

      <Row icon={Car} title="Такси или курьер">
        <p>
          Если приехать лично не получается, закажите такси или курьерскую
          службу к нашему адресу. Стоимость поездки оплачивает покупатель.
        </p>
      </Row>

      <Row icon={Package} title="Доставка по Украине">
        <p>
          Отправляем заказы по всей Украине! Вы можете заказать практически
          любой товар из нашего меню.
        </p>

        <div className="mt-3 rounded-xl border border-line bg-cream-soft p-3">
          <p className="font-semibold text-ink">
            Какие товары не отправляем по Украине:
          </p>

          <p className="mt-1">
            {excluded}.
          </p>

          <div className="mt-3 flex items-start gap-2 text-xs">
            <Snowflake className="mt-0.5 h-4 w-4 shrink-0 text-brand" />

            <p>
              Это замороженная продукция. Её можно приобрести
              с самовывозом или местной доставкой по нашему городу.
            </p>
          </div>
        </div>

        <p className="mt-3">
          Условия отправки и стоимость доставки уточняйте по телефону.
        </p>
      </Row>

      <p className="px-1 text-sm text-ink-muted">
        Вопросы по доставке:{" "}
        <a
          href={phoneHref}
          className="font-semibold text-brand hover:underline"
        >
          {phone}
        </a>
      </p>
    </div>
  );
}
