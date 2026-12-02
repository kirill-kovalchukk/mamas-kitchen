const phone = "+380 93 648 66 61";

export const siteConfig = {
     catalog: {
    // Целые килограммы
    quantity: { min: 1, step: 1, max: 50, initial: 1 },
  },
   delivery: {
    freeFromKg: 10,
    // Не отправляем по Украине (замороженная продукция)
    nationwideExcluded: ["пельмени", "вареники", "фрикадельки"],
  },
  name: "Mama's Kitchen",
  description:
    "Вкусные домашние блюда из качественных ингредиентов, приготовленные с заботой для вас и вашей семьи.",
  owner: "Ковальчук Наталия Володимировна",
  contacts: {
    phone,
    phoneHref: `tel:${phone.replace(/[^\d+]/g, "")}`,
    address: "ул. Фруктовая, 41",
    workingHours: "", // пусто = не показывается нигде на сайте
    instagram: "", // полная ссылка; пусто = не показывается
    telegram: "",
  },
  // Когда будет настоящее фото: положите файл в /public и укажите "/hero.jpg"
  // (оно появится на первом слайде карусели)
  heroImage: null as string | null,
  // Добавляйте сюда страницы только когда они реально созданы
  infoLinks: [
    { href: "/", label: "Главная" },
    { href: "/about", label: "О нас" },
    { href: "/contacts", label: "Контакты" },
  ],
};