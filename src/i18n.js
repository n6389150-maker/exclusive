import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      header: {
        home: "Home",
        contact: "Contact",
        about: "About",
        sign_up: "Sign Up",
      },
      checkout: {
        billing_details: "Billing Details",
        first_name: "First Name",
        street_address: "Street Address",
        place_order: "Place Order",
        subtotal: "Subtotal",
        total: "Total",
      },
      home: {
        explore_our_products: "Explore Our Products",
        flash_sales: "Flash Sales",
        view_all: "View All",
      },
    },
  },
  ru: {
    translation: {
      header: {
        home: "Главная",
        contact: "Контакты",
        about: "О нас",
        sign_up: "Регистрация",
      },
      checkout: {
        billing_details: "Платежные данные",
        first_name: "Имя",
        street_address: "Адрес",
        place_order: "Оформить заказ",
        subtotal: "Промежуточный итог",
        total: "Итого",
      },
      home: {
        explore_our_products: "Изучите наши товары",
        flash_sales: "Горящие скидки",
        view_all: "Смотреть все",
      },
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    supportedLngs: ["en", "ru"],
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ["localStorage", "navigator", "htmlTag"],
      caches: ["localStorage"],
    },
  });

export default i18n;