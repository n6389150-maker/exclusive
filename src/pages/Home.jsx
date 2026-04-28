import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import Hero from "../components/Hero.jsx";
import Categories from "../components/Categories.jsx";
import BestSelling from "../components/BestSelling.jsx";
import MusicExperienceBanner from "../components/MusicExperienceBanner.jsx";
import ExploreProducts from "../components/ExploreProducts.jsx";
import NewArrival from "../components/NewArrival.jsx";
import ServicesFooter from "../components/ServicesFooter.jsx";
import Footer from "../components/Footer.jsx";

export default function Home() {
  const { t } = useTranslation();
  const [activeCategories, setActiveCategories] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const exploreSectionRef = useRef(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const productsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setAllProducts(productsData);
    });

    return () => unsubscribe();
  }, []);

  const sidebarCategories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(
        allProducts
          .map((product) => (typeof product.category === "string" ? product.category.trim() : ""))
          .filter(Boolean)
      )
    );
    return ["All", ...uniqueCategories];
  }, [allProducts]);

  const categorySections = useMemo(
    () =>
      activeCategories.map((category) => ({
        category,
        products: allProducts.filter((product) => product.category === category),
      })),
    [activeCategories, allProducts]
  );

  const handleCategorySelect = (category) => {
    if (category === "All") {
      setActiveCategories([]);
    } else {
      setActiveCategories((prev) =>
        prev.includes(category)
          ? prev.filter((item) => item !== category)
          : [category, ...prev]
      );
      setTimeout(() => {
        exploreSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    }
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-zinc-950 text-zinc-100 [&>section]:py-12 sm:[&>section]:py-16 lg:[&>section]:py-20">
      <Hero
        activeCategories={activeCategories}
        onCategorySelect={handleCategorySelect}
        categories={sidebarCategories}
      />
      {activeCategories.length > 0 ? (
        <div ref={exploreSectionRef} className="space-y-8 pb-4">
          {categorySections.map((section) => (
            <ExploreProducts
              key={section.category}
              selectedCategory={section.category}
              products={section.products}
              allProductsLabel={t("home.explore_our_products")}
              viewAllLabel={t("home.view_all")}
            />
          ))}
        </div>
      ) : null}
      <ExploreProducts
        selectedCategory="All"
        products={allProducts}
        allProductsLabel={t("home.explore_our_products")}
        viewAllLabel={t("home.view_all")}
      />
      <Categories />
      <BestSelling />
      <MusicExperienceBanner />
      <NewArrival />
      <ServicesFooter />
      <Footer />
    </main>
  );
}
