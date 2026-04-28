import {
  ChevronRight,
  ClipboardList,
  Heart,
  Home,
  Info,
  LogIn,
  LogOut,
  Menu,
  Phone,
  Search,
  Settings,
  ShoppingCart,
  Star,
  User,
  UserCircle2,
  UserPlus,
  X,
  XCircle,
} from "lucide-react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { getCartCount } from "../services/cartService";
import { getWishlistCount } from "../services/wishlistService";

export default function Header() {
  const { t, i18n } = useTranslation();
  const [user, setUser] = useState(null);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileMenuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        setIsProfileOpen(false);
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!user) {
      setWishlistCount(0);
      return;
    }

    const unsubscribe = getWishlistCount(user.uid, (count) => {
      setWishlistCount(count);
    });

    return () => unsubscribe();
  }, [user]);

  useEffect(() => {
    if (!user) {
      setCartCount(0);
      return;
    }

    const unsubscribe = getCartCount(user.uid, (count) => {
      setCartCount(count);
    });

    return () => unsubscribe();
  }, [user]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsProfileOpen(false);
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const handleLogout = async () => {
    await signOut(auth);
    setIsProfileOpen(false);
    setIsMenuOpen(false);
  };

  const userName = user?.displayName || "User";
  const userEmail = user?.email || "";
  const currentLanguage = i18n.resolvedLanguage?.startsWith("ru") ? "ru" : "en";

  const handleLanguageSwitch = (lang) => {
    i18n.changeLanguage(lang);
  };

  const drawerItemClass =
    "flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950/60 px-3 py-3 text-sm font-medium text-zinc-200 transition hover:border-cyan-400 hover:text-cyan-300";
  const drawerSectionTitleClass = "px-1 pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400";

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
      <div className="border-b border-zinc-800 bg-zinc-950 text-xs md:text-sm">
        <div className="mx-auto flex max-w-[1440px] items-center justify-center px-4 py-2">
          <span className="font-medium text-zinc-300">Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</span>
        </div>
      </div>

      <div className="border-b border-zinc-800">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-4 sm:gap-4 md:gap-6 md:py-5">
          <Link to="/" className="text-2xl font-bold tracking-wide text-zinc-50">
            Exclusive
          </Link>

          <nav className="hidden flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium md:flex lg:gap-8">
            <Link className="text-cyan-300" to="/">
              {t("header.home")}
            </Link>
            <Link className="text-zinc-300 hover:text-cyan-300" to="/contact">
              {t("header.contact")}
            </Link>
            <Link className="text-zinc-300 hover:text-cyan-300" to="/about">
              {t("header.about")}
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            <div className="hidden items-center gap-2 rounded-xl border border-zinc-800 bg-[#111111] px-3 py-2 text-sm text-zinc-400 lg:flex">
              <span>What are you looking for?</span>
              <Search size={16} className="text-cyan-300" />
            </div>
            <div className="hidden items-center rounded-full border border-zinc-800 bg-[#111111] p-1 text-xs font-semibold sm:flex">
              <button
                type="button"
                onClick={() => handleLanguageSwitch("en")}
                className={`rounded-full px-2 py-1 transition ${currentLanguage === "en" ? "bg-cyan-400 text-zinc-950" : "text-zinc-300 hover:text-cyan-300"}`}
              >
                EN
              </button>
              <span className="px-1 text-zinc-600">|</span>
              <button
                type="button"
                onClick={() => handleLanguageSwitch("ru")}
                className={`rounded-full px-2 py-1 transition ${currentLanguage === "ru" ? "bg-cyan-400 text-zinc-950" : "text-zinc-300 hover:text-cyan-300"}`}
              >
                RU
              </button>
            </div>

            <button
              onClick={() => navigate("/wishlist")}
              className="relative rounded-md p-2.5 text-cyan-300 hover:bg-zinc-900"
              aria-label="Wishlist"
              type="button"
            >
              <Heart size={20} />
              <span className="pointer-events-none absolute -right-2 -top-2 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-cyan-400 px-1.5 text-[11px] font-semibold text-zinc-950">
                {wishlistCount}
              </span>
            </button>
            <button
              onClick={() => navigate("/cart")}
              className="relative rounded-md p-2.5 text-cyan-300 hover:bg-zinc-900"
              aria-label="Cart"
              type="button"
            >
              <ShoppingCart size={20} />
              <span className="pointer-events-none absolute -right-2 -top-2 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-cyan-400 px-1.5 text-[11px] font-semibold text-zinc-950">
                {cartCount}
              </span>
            </button>

            {user ? (
              <div className="relative" ref={profileMenuRef}>
                <button
                  type="button"
                  onClick={() => setIsProfileOpen((prev) => !prev)}
                  className="rounded-full border border-zinc-700 bg-[#111111] p-2 text-cyan-300 transition hover:border-cyan-400"
                  aria-label="Open profile menu"
                >
                  <User size={18} />
                </button>

                {isProfileOpen ? (
                  <div className="absolute right-0 top-full z-[60] mt-2 w-72 max-w-[calc(100vw-1rem)] overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-glow">
                    <div className="border-b border-zinc-800 px-4 py-3">
                      <p className="text-sm font-semibold text-zinc-100">{userName}</p>
                      <p className="truncate text-xs text-zinc-400">{userEmail}</p>
                    </div>

                    <div className="py-2 text-sm">
                      <Link
                        to="/profile"
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-2 text-zinc-200 transition hover:bg-zinc-900 hover:text-cyan-300"
                      >
                        <UserCircle2 size={16} />
                        <span>Manage My Account</span>
                      </Link>
                      <Link
                        to="/admin"
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-2 text-zinc-200 transition hover:bg-zinc-900 hover:text-cyan-300"
                      >
                        <Settings size={16} />
                        <span>Admin Panel</span>
                      </Link>
                      <button
                        type="button"
                        className="flex w-full items-center gap-3 px-4 py-2 text-left text-zinc-200 transition hover:bg-zinc-900 hover:text-cyan-300"
                      >
                        <ClipboardList size={16} />
                        <span>My Order</span>
                      </button>
                      <button
                        type="button"
                        className="flex w-full items-center gap-3 px-4 py-2 text-left text-zinc-200 transition hover:bg-zinc-900 hover:text-cyan-300"
                      >
                        <XCircle size={16} />
                        <span>My Cancellations</span>
                      </button>
                      <button
                        type="button"
                        className="flex w-full items-center gap-3 px-4 py-2 text-left text-zinc-200 transition hover:bg-zinc-900 hover:text-cyan-300"
                      >
                        <Star size={16} className="text-cyan-300" />
                        <span>My Reviews</span>
                      </button>
                      <button
                        onClick={handleLogout}
                        type="button"
                        className="flex w-full items-center gap-3 px-4 py-2 text-left text-zinc-200 transition hover:bg-zinc-900 hover:text-cyan-300"
                      >
                        <LogOut size={16} />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="hidden items-center gap-3 text-sm font-medium md:flex">
                <Link to="/login" className="text-zinc-300 hover:text-cyan-300">
                  Login
                </Link>
                <span className="text-zinc-600">/</span>
                <Link to="/signup" className="text-zinc-300 hover:text-cyan-300">
                  {t("header.sign_up")}
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="rounded-md p-2.5 text-zinc-100 hover:bg-zinc-900 md:hidden"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm transition-opacity duration-300 ease-in-out md:hidden ${
          isMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`fixed right-0 top-0 z-[70] h-screen w-[78%] max-w-sm border-l border-zinc-800 bg-zinc-950 shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobile side drawer"
      >
        <div className="flex h-full flex-col">
          <div className="bg-zinc-950 px-5 py-4 text-zinc-100">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-zinc-100">Menu</h2>
                <p className="mt-1 text-xs text-zinc-400">Quick navigation and account access</p>
              </div>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className="rounded-md p-2 text-zinc-400 hover:bg-zinc-900 hover:text-cyan-300"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>
          </div>

          <div className="border-b border-zinc-800 bg-zinc-950 px-5 py-4">
            <div className="mb-3 flex items-center justify-end rounded-full border border-zinc-800 bg-[#111111] p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => handleLanguageSwitch("en")}
                className={`rounded-full px-2 py-1 transition ${currentLanguage === "en" ? "bg-cyan-400 text-zinc-950" : "text-zinc-300 hover:text-cyan-300"}`}
              >
                EN
              </button>
              <span className="px-1 text-zinc-600">|</span>
              <button
                type="button"
                onClick={() => handleLanguageSwitch("ru")}
                className={`rounded-full px-2 py-1 transition ${currentLanguage === "ru" ? "bg-cyan-400 text-zinc-950" : "text-zinc-300 hover:text-cyan-300"}`}
              >
                RU
              </button>
            </div>
            <p className={drawerSectionTitleClass}>Search</p>
            <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#111111] px-3 py-3 text-sm text-zinc-400">
              <Search size={16} className="text-cyan-300" />
              <input
                type="text"
                placeholder="Search products"
                className="w-full min-h-0 border-none bg-transparent p-0 text-zinc-100 outline-none placeholder:text-zinc-500"
              />
            </div>
          </div>

          <div className="border-b border-zinc-800 px-5 py-4">
            <p className={drawerSectionTitleClass}>Profile</p>
            {user ? (
              <div className="rounded-xl border border-zinc-800 bg-[#111111] p-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-cyan-400 p-2 text-zinc-950">
                    <User size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-100">{userName}</p>
                    <p className="max-w-[180px] truncate text-xs text-zinc-400">{userEmail}</p>
                  </div>
                </div>
                <Link
                  to="/profile"
                  onClick={() => setIsMenuOpen(false)}
                  className="mt-3 inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-3 py-2 text-xs font-semibold tracking-wide text-zinc-950"
                >
                  <UserCircle2 size={14} />
                  Manage Account
                </Link>
              </div>
            ) : (
              <div className="rounded-xl border border-zinc-800 bg-[#111111] p-3 text-sm font-medium">
                <div className="flex items-center gap-2">
                  <LogIn size={14} className="text-cyan-300" />
                  <Link to="/login" onClick={() => setIsMenuOpen(false)} className="text-zinc-300 hover:text-cyan-300">
                    Login
                  </Link>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <UserPlus size={14} className="text-cyan-300" />
                  <Link to="/signup" onClick={() => setIsMenuOpen(false)} className="text-zinc-300 hover:text-cyan-300">
                    {t("header.sign_up")}
                  </Link>
                </div>
              </div>
            )}
          </div>

          <nav className="flex-1 overflow-y-auto px-5 py-4">
            <div className="space-y-5">
              <div>
                <p className={drawerSectionTitleClass}>Navigation</p>
                <div className="space-y-1">
                  <Link to="/" onClick={() => setIsMenuOpen(false)} className={drawerItemClass}>
                    <span className="flex items-center gap-2">
                      <Home size={16} className="text-cyan-300" />
                      {t("header.home")}
                    </span>
                    <ChevronRight size={16} className="text-zinc-500" />
                  </Link>
                  <Link to="/about" onClick={() => setIsMenuOpen(false)} className={drawerItemClass}>
                    <span className="flex items-center gap-2">
                      <Info size={16} className="text-cyan-300" />
                      {t("header.about")}
                    </span>
                    <ChevronRight size={16} className="text-zinc-500" />
                  </Link>
                  <Link to="/contact" className={drawerItemClass}>
                    <span className="flex items-center gap-2">
                      <Phone size={16} className="text-cyan-300" />
                      {t("header.contact")}
                    </span>
                    <ChevronRight size={16} className="text-zinc-500" />
                  </Link>
                </div>
              </div>

              {user ? (
                <div>
                  <p className={drawerSectionTitleClass}>Orders & Actions</p>
                  <div className="space-y-1">
                    <Link to="/admin" onClick={() => setIsMenuOpen(false)} className={drawerItemClass}>
                      <span className="flex items-center gap-2">
                        <Settings size={16} className="text-cyan-300" />
                        Admin Panel
                      </span>
                      <ChevronRight size={16} className="text-zinc-500" />
                    </Link>
                    <button type="button" className={`${drawerItemClass} w-full`}>
                      <span className="flex items-center gap-2">
                        <ClipboardList size={16} className="text-cyan-300" />
                        My Order
                      </span>
                      <ChevronRight size={16} className="text-zinc-500" />
                    </button>
                    <button type="button" className={`${drawerItemClass} w-full`}>
                      <span className="flex items-center gap-2">
                        <XCircle size={16} className="text-cyan-300" />
                        My Cancellations
                      </span>
                      <ChevronRight size={16} className="text-zinc-500" />
                    </button>
                    <button type="button" className={`${drawerItemClass} w-full`}>
                      <span className="flex items-center gap-2">
                        <Star size={16} className="text-cyan-300" />
                        My Reviews
                      </span>
                      <ChevronRight size={16} className="text-zinc-500" />
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <p className={drawerSectionTitleClass}>Account</p>
                  <Link to="/signup" onClick={() => setIsMenuOpen(false)} className={drawerItemClass}>
                    <span className="flex items-center gap-2">
                      <UserPlus size={16} className="text-cyan-300" />
                      {t("header.sign_up")}
                    </span>
                    <ChevronRight size={16} className="text-zinc-500" />
                  </Link>
                </div>
              )}

              {user ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-400 px-4 py-3 text-sm font-semibold tracking-wide text-zinc-950 transition hover:shadow-glow"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              ) : null}
            </div>
          </nav>
        </div>
      </aside>
    </header>
  );
}
