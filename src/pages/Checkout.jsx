import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CreditCard } from "lucide-react";
import { onAuthStateChanged } from "firebase/auth";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { auth } from "../firebase";
import { clearCart, getCartItems } from "../services/cartService";
import { createOrder } from "../services/orderService";

const REQUIRED_FIELDS = ["firstName", "streetAddress", "townCity", "phoneNumber", "emailAddress"];

const initialFormData = {
  firstName: "",
  companyName: "",
  streetAddress: "",
  apartmentFloor: "",
  townCity: "",
  phoneNumber: "",
  emailAddress: "",
  saveInfo: false,
};

const formatCurrency = (value) => `$${Number(value || 0).toFixed(2)}`;

export default function Checkout() {
  const { t } = useTranslation();
  const [user, setUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState(initialFormData);
  const [fieldErrors, setFieldErrors] = useState({});
  const [paymentMethod, setPaymentMethod] = useState("bank");
  const [coupon, setCoupon] = useState("");
  const [couponNote, setCouponNote] = useState("");
  const [orderNote, setOrderNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        navigate("/login");
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  useEffect(() => {
    if (!user) return;

    setLoading(true);
    setError("");
    try {
      const unsubscribe = getCartItems(user.uid, (items) => {
        setCartItems(items);
        setLoading(false);
      });
      return () => unsubscribe();
    } catch (err) {
      console.error(err);
      setError("Failed to load cart items.");
      setLoading(false);
    }
  }, [user]);

  const subtotal = useMemo(
    () => cartItems.reduce((acc, item) => acc + (item.price ?? 0) * (item.quantity ?? 1), 0),
    [cartItems]
  );

  const validationErrors = useMemo(() => {
    return REQUIRED_FIELDS.reduce((acc, key) => {
      if (!String(formData[key] ?? "").trim()) {
        acc[key] = "This field is required.";
      }
      return acc;
    }, {});
  }, [formData]);

  const isFormValid = Object.keys(validationErrors).length === 0;

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleApplyCoupon = () => {
    if (!coupon.trim()) {
      setCouponNote("Please enter a coupon code.");
      return;
    }
    setCouponNote("Coupon support will be enabled soon.");
  };

  const handlePlaceOrder = async (event) => {
    event.preventDefault();
    setFieldErrors(validationErrors);

    if (cartItems.length === 0) {
      const emptyMessage = "Your cart is empty. Add products before placing an order.";
      setOrderNote(emptyMessage);
      toast.error(emptyMessage);
      return;
    }

    if (Object.keys(validationErrors).length > 0) {
      const validationMessage = "Please fill all required billing fields.";
      setOrderNote(validationMessage);
      toast.error(validationMessage);
      return;
    }

    setIsSubmitting(true);
    setOrderNote("");
    try {
      await createOrder({
        userId: user?.uid || null,
        billingDetails: formData,
        items: cartItems,
        totalAmount: subtotal,
        paymentMethod,
        couponCode: coupon.trim(),
      });

      await clearCart(user?.uid);
      setCartItems([]);
      toast.success("Order placed successfully!");
      navigate("/order-success");
    } catch (err) {
      console.error(err);
      const submitError = "Failed to place order. Please try again.";
      setOrderNote(submitError);
      toast.error(submitError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "h-12 w-full rounded-xl border border-zinc-800 bg-[#111111] px-4 py-3 text-sm text-zinc-100 outline-none transition duration-300 placeholder:text-zinc-500 focus:ring-2 focus:ring-cyan-500/50";

  const labelClass = "mb-2 block text-sm text-zinc-300";

  if (loading) {
    return (
      <div className="flex min-h-[420px] items-center justify-center">
        <p className="text-zinc-400">Loading checkout...</p>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 flex items-center gap-2 text-sm text-zinc-400">
        <Link to="/" className="hover:text-cyan-300">
          {t("header.home")}
        </Link>
        <span>/</span>
        <span className="font-medium text-zinc-100">Checkout</span>
      </div>

      {error ? <p className="mb-4 text-sm text-red-400">{error}</p> : null}

      <form onSubmit={handlePlaceOrder} className="grid gap-12 lg:grid-cols-[1fr_420px]">
        <div>
          <h1 className="mb-8 text-3xl font-bold tracking-tight text-zinc-50">{t("checkout.billing_details")}</h1>

          <div className="grid gap-5">
            <div>
              <label className={labelClass} htmlFor="firstName">
                {t("checkout.first_name")} <span className="text-cyan-300">*</span>
              </label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                className={inputClass}
                value={formData.firstName}
                onChange={handleInputChange}
              />
              {fieldErrors.firstName ? <p className="mt-1 text-xs text-red-400">{fieldErrors.firstName}</p> : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="companyName">
                Company Name
              </label>
              <input
                id="companyName"
                name="companyName"
                type="text"
                className={inputClass}
                value={formData.companyName}
                onChange={handleInputChange}
              />
            </div>

            <div>
              <label className={labelClass} htmlFor="streetAddress">
                {t("checkout.street_address")} <span className="text-cyan-300">*</span>
              </label>
              <input
                id="streetAddress"
                name="streetAddress"
                type="text"
                className={inputClass}
                value={formData.streetAddress}
                onChange={handleInputChange}
              />
              {fieldErrors.streetAddress ? (
                <p className="mt-1 text-xs text-red-400">{fieldErrors.streetAddress}</p>
              ) : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="apartmentFloor">
                Apartment, floor, etc. (optional)
              </label>
              <input
                id="apartmentFloor"
                name="apartmentFloor"
                type="text"
                className={inputClass}
                value={formData.apartmentFloor}
                onChange={handleInputChange}
              />
            </div>

            <div>
              <label className={labelClass} htmlFor="townCity">
                Town/City <span className="text-cyan-300">*</span>
              </label>
              <input
                id="townCity"
                name="townCity"
                type="text"
                className={inputClass}
                value={formData.townCity}
                onChange={handleInputChange}
              />
              {fieldErrors.townCity ? <p className="mt-1 text-xs text-red-400">{fieldErrors.townCity}</p> : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="phoneNumber">
                Phone Number <span className="text-cyan-300">*</span>
              </label>
              <input
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                className={inputClass}
                value={formData.phoneNumber}
                onChange={handleInputChange}
              />
              {fieldErrors.phoneNumber ? (
                <p className="mt-1 text-xs text-red-400">{fieldErrors.phoneNumber}</p>
              ) : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="emailAddress">
                Email Address <span className="text-cyan-300">*</span>
              </label>
              <input
                id="emailAddress"
                name="emailAddress"
                type="email"
                className={inputClass}
                value={formData.emailAddress}
                onChange={handleInputChange}
              />
              {fieldErrors.emailAddress ? (
                <p className="mt-1 text-xs text-red-400">{fieldErrors.emailAddress}</p>
              ) : null}
            </div>

            <label className="mt-1 flex items-center gap-3 text-sm text-zinc-300">
              <input
                type="checkbox"
                name="saveInfo"
                checked={formData.saveInfo}
                onChange={handleInputChange}
                className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 text-cyan-300 focus:ring-cyan-500/50"
              />
              <span>Save this information for faster check-out next time.</span>
            </label>
          </div>
        </div>

        <aside className="h-fit rounded-xl border border-zinc-800 bg-[#111111] p-6">
          <div className="space-y-4">
            {cartItems.length === 0 ? (
              <p className="rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-6 text-sm text-zinc-400">
                Your cart is empty. Add products before checkout.
              </p>
            ) : (
              cartItems.map((item) => (
                <div key={item.productId} className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 p-2">
                      <img
                        src={item.imageUrls?.[0] || item.image || item.imageUrl || item.imgUrl || ""}
                        alt={item.title || item.name || item.productId}
                        className="max-h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-zinc-100">
                        {item.title || item.name || item.productId}
                      </p>
                      <p className="text-xs text-zinc-400">Qty: {item.quantity ?? 1}</p>
                    </div>
                  </div>
                  <p className="shrink-0 text-sm font-medium text-cyan-300">{formatCurrency((item.price ?? 0) * (item.quantity ?? 1))}</p>
                </div>
              ))
            )}
          </div>

          <div className="mt-6 space-y-4 text-sm">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3 text-zinc-300">
              <span>{t("checkout.subtotal")}:</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3 text-zinc-300">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="flex items-center justify-between text-base font-semibold text-zinc-100">
              <span>{t("checkout.total")}:</span>
              <span className="text-cyan-300">{formatCurrency(subtotal)}</span>
            </div>
          </div>

          <div className="mt-7 space-y-4">
            <label className="flex cursor-pointer items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="bank"
                  checked={paymentMethod === "bank"}
                  onChange={(event) => setPaymentMethod(event.target.value)}
                  className="h-4 w-4 text-cyan-300 focus:ring-cyan-500/50"
                />
                <span className="text-sm font-medium text-zinc-100">Bank</span>
              </div>
              <div className="flex items-center gap-1.5 text-zinc-400">
                <CreditCard size={18} />
                <div className="rounded border border-zinc-700 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-300">VISA</div>
                <div className="rounded border border-zinc-700 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-300">MC</div>
                <div className="rounded border border-zinc-700 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-300">AE</div>
              </div>
            </label>

            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="radio"
                name="paymentMethod"
                value="cash"
                checked={paymentMethod === "cash"}
                onChange={(event) => setPaymentMethod(event.target.value)}
                className="h-4 w-4 text-cyan-300 focus:ring-cyan-500/50"
              />
              <span className="text-sm font-medium text-zinc-100">Cash on delivery</span>
            </label>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={coupon}
              onChange={(event) => setCoupon(event.target.value)}
              placeholder="Coupon Code"
              className="h-12 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 text-sm text-zinc-100 outline-none transition duration-300 placeholder:text-zinc-500 focus:ring-2 focus:ring-cyan-500/50"
            />
            <button
              type="button"
              onClick={handleApplyCoupon}
              className="h-12 shrink-0 rounded-lg bg-cyan-400 px-7 text-sm font-bold tracking-wide text-zinc-950 transition duration-300 hover:shadow-glow"
            >
              Apply Coupon
            </button>
          </div>
          {couponNote ? <p className="mt-2 text-xs text-zinc-400">{couponNote}</p> : null}

          <button
            type="submit"
            disabled={!isFormValid || cartItems.length === 0 || isSubmitting}
            className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-lg bg-cyan-400 text-sm font-bold tracking-wide text-zinc-950 transition duration-300 hover:shadow-glow disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-400"
          >
            {isSubmitting ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-700/40 border-t-zinc-950" />
                Processing...
              </>
            ) : (
              t("checkout.place_order")
            )}
          </button>

          {orderNote ? <p className="mt-3 text-sm text-zinc-300">{orderNote}</p> : null}
        </aside>
      </form>
    </section>
  );
}
