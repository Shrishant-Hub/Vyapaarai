import { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";
import "./CustomerStorefront.css";

const translations = {
  "en-IN": {
    loading: "Loading store...",
    notFound: "Store not found or not published.",
    products: "Shop products",
    search: "Search products...",
    all: "All products",
    cart: "Your cart",
    add: "Add to cart",
    empty: "No products available.",
    emptyCart: "Your cart is empty.",
    total: "Total",
    checkout: "Proceed to checkout",
    name: "Your name",
    phone: "Mobile number",
    address: "Delivery address",
    city: "City",
    notes: "Order notes (optional)",
    place: "Place COD order",
    placing: "Placing order...",
    cod: "Cash on Delivery",
    success: "Your order has been placed!",
    orderId: "Your order ID",
    continue: "Continue shopping",
    stock: "Available",
    unavailable: "Out of stock",
    language: "Language",
    items: "items",
    error: "Could not load this store.",
    close: "Close",
    back: "Back to store",
    required: "Please complete all required fields.",
    categories: "Categories",
  },
  "kn-IN": {
    loading: "ಅಂಗಡಿ ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
    notFound: "ಅಂಗಡಿ ಕಂಡುಬಂದಿಲ್ಲ.",
    products: "ಉತ್ಪನ್ನಗಳನ್ನು ಖರೀದಿಸಿ",
    search: "ಉತ್ಪನ್ನಗಳನ್ನು ಹುಡುಕಿ...",
    all: "ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು",
    cart: "ನಿಮ್ಮ ಕಾರ್ಟ್",
    add: "ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ",
    empty: "ಉತ್ಪನ್ನಗಳು ಲಭ್ಯವಿಲ್ಲ.",
    emptyCart: "ನಿಮ್ಮ ಕಾರ್ಟ್ ಖಾಲಿಯಾಗಿದೆ.",
    total: "ಒಟ್ಟು",
    checkout: "ಮುಂದುವರಿಯಿರಿ",
    name: "ನಿಮ್ಮ ಹೆಸರು",
    phone: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
    address: "ವಿತರಣಾ ವಿಳಾಸ",
    city: "ನಗರ",
    notes: "ಟಿಪ್ಪಣಿಗಳು (ಐಚ್ಛಿಕ)",
    place: "ಆರ್ಡರ್ ಮಾಡಿ (COD)",
    placing: "ಆರ್ಡರ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
    cod: "ವಸ್ತು ಬಂದಾಗ ಹಣ ಪಾವತಿಸಿ",
    success: "ನಿಮ್ಮ ಆರ್ಡರ್ ಯಶಸ್ವಿಯಾಗಿದೆ!",
    orderId: "ಆರ್ಡರ್ ಸಂಖ್ಯೆ",
    continue: "ಮುಂದುವರಿಸಿ",
    stock: "ಲಭ್ಯವಿದೆ",
    unavailable: "ಸ್ಟಾಕ್ ಇಲ್ಲ",
    language: "ಭಾಷೆ",
    items: "ವಸ್ತುಗಳು",
    error: "ಅಂಗಡಿಯನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    close: "ಮುಚ್ಚಿ",
    back: "ಅಂಗಡಿಗೆ ಹಿಂತಿರುಗಿ",
    required: "ದಯವಿಟ್ಟು ಅಗತ್ಯ ಮಾಹಿತಿಯನ್ನು ಭರ್ತಿ ಮಾಡಿ.",
    categories: "ವರ್ಗಗಳು",
  },
  "hi-IN": {
    loading: "दुकान लोड हो रही है...",
    notFound: "दुकान नहीं मिली।",
    products: "उत्पाद खरीदें",
    search: "उत्पाद खोजें...",
    all: "सभी उत्पाद",
    cart: "आपकी कार्ट",
    add: "कार्ट में जोड़ें",
    empty: "कोई उत्पाद उपलब्ध नहीं है।",
    emptyCart: "आपकी कार्ट खाली है।",
    total: "कुल",
    checkout: "आगे बढ़ें",
    name: "आपका नाम",
    phone: "मोबाइल नंबर",
    address: "डिलीवरी का पता",
    city: "शहर",
    notes: "ऑर्डर नोट (वैकल्पिक)",
    place: "COD ऑर्डर करें",
    placing: "ऑर्डर हो रहा है...",
    cod: "कैश ऑन डिलीवरी",
    success: "आपका ऑर्डर सफलतापूर्वक हो गया!",
    orderId: "ऑर्डर नंबर",
    continue: "खरीदारी जारी रखें",
    stock: "उपलब्ध",
    unavailable: "स्टॉक खत्म",
    language: "भाषा",
    items: "आइटम",
    error: "दुकान लोड नहीं हो सकी।",
    close: "बंद करें",
    back: "दुकान पर वापस जाएँ",
    required: "कृपया सभी जरूरी जानकारी भरें।",
    categories: "श्रेणियाँ",
  },
};

export default function CustomerStorefront({
  language = "en-IN",
  onLanguageChange,
}) {
  const [business, setBusiness] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [showCheckout, setShowCheckout] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [formError, setFormError] = useState("");

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    notes: "",
  });

  const t = translations[language] || translations["en-IN"];

  useEffect(() => {
    let active = true;

    async function loadStore() {
      setLoading(true);
      setError("");

      try {
        const slug = window.location.pathname
          .split("/")
          .filter(Boolean)[1];

        if (!slug) throw new Error(t.notFound);

        const { data: store, error: storeError } = await supabase
          .from("businesses")
          .select("id, name, description, phone, city, state")
          .eq("slug", slug)
          .eq("is_published", true)
          .maybeSingle();

        if (storeError) throw storeError;
        if (!store) throw new Error(t.notFound);

        const { data: productData, error: productError } = await supabase
          .from("products")
          .select(
            "id, name, description, price, stock_quantity, image_url, is_available, category_id"
          )
          .eq("business_id", store.id)
          .eq("is_available", true)
          .order("created_at", { ascending: false });

        if (productError) throw productError;

        const { data: categoryData } = await supabase
          .from("categories")
          .select("id, name")
          .eq("business_id", store.id)
          .order("name");

        const loadedProducts = await Promise.all(
          (productData || []).map(async (product) => {
            let image = "";

            if (product.image_url) {
              const { data } = await supabase.storage
                .from("product-images")
                .createSignedUrl(product.image_url, 3600);

              image = data?.signedUrl || "";
            }

            return { ...product, image };
          })
        );

        if (!active) return;

        setBusiness(store);
        setProducts(loadedProducts);
        setCategories(categoryData || []);
      } catch (err) {
        console.error("Store loading error:", err);
        if (active) setError(err.message || t.error);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadStore();

    return () => {
      active = false;
    };
  }, [language, t.error, t.notFound]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        (product.description || "")
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "all" ||
        product.category_id === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, activeCategory]);

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  const itemCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  function addToCart(product) {
    if (product.stock_quantity <= 0) return;

    setCart((previous) => {
      const existing = previous.find((item) => item.id === product.id);

      if (existing) {
        if (existing.quantity >= product.stock_quantity) return previous;

        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });
  }

  function changeQuantity(productId, change) {
    setCart((previous) =>
      previous
        .map((item) => {
          if (item.id !== productId) return item;

          const quantity = item.quantity + change;

          if (quantity <= 0) return null;
          if (quantity > item.stock_quantity) return item;

          return { ...item, quantity };
        })
        .filter(Boolean)
    );
  }

  async function placeOrder(event) {
    event.preventDefault();
    setFormError("");

    if (
      !customer.name.trim() ||
      !customer.phone.trim() ||
      !customer.address.trim()
    ) {
      setFormError(t.required);
      return;
    }

    if (cart.length === 0 || placing) return;

    setPlacing(true);

    try {
      const { data, error: orderError } = await supabase.rpc(
        "place_customer_order",
        {
          p_business_id: business.id,
          p_customer_name: customer.name.trim(),
          p_customer_phone: customer.phone.trim(),
          p_delivery_address: customer.address.trim(),
          p_city: customer.city.trim(),
          p_notes: customer.notes.trim(),
          p_items: cart.map((item) => ({
            product_id: item.id,
            quantity: item.quantity,
          })),
        }
      );

      if (orderError) throw orderError;

      setOrderId(data);
      setCart([]);
      setShowCheckout(false);
    } catch (err) {
      console.error("Order placement error:", err);
      setFormError(
        err.message || "Could not place your order. Please try again."
      );
    } finally {
      setPlacing(false);
    }
  }

  if (loading) {
    return <div className="store-message">{t.loading}</div>;
  }

  if (error || !business) {
    return <div className="store-message">{error || t.notFound}</div>;
  }

  if (orderId) {
    return (
      <main className="customer-store store-success-page">
        <div className="store-success-card">
          <div className="store-success-icon">✓</div>
          <h1>{t.success}</h1>
          <p>{business.name}</p>
          <span>{t.orderId}</span>
          <strong className="store-order-id">{orderId}</strong>
          <p>{t.cod}</p>
          <button
            type="button"
            onClick={() => setOrderId("")}
          >
            {t.continue}
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="customer-store">
      <header className="store-header">
        <div className="store-brand">
          <div className="store-brand-icon">✦</div>
          <div>
            <h1>{business.name}</h1>
            <p>{business.description || "Welcome to our store!"}</p>
            {(business.city || business.state) && (
              <small>
                {[business.city, business.state].filter(Boolean).join(", ")}
              </small>
            )}
          </div>
        </div>

        {onLanguageChange && (
          <label className="store-language">
            <span>{t.language}</span>
            <select
              value={language}
              onChange={(event) => onLanguageChange(event.target.value)}
            >
              <option value="en-IN">English</option>
              <option value="kn-IN">ಕನ್ನಡ</option>
              <option value="hi-IN">हिन्दी</option>
            </select>
          </label>
        )}
      </header>

      <section className="store-hero">
        <div>
          <span className="store-eyebrow">WELCOME</span>
          <h2>{t.products}</h2>
          <p>{business.description || "Discover products from your local store."}</p>
        </div>
        <div className="store-hero-symbol">✦</div>
      </section>

      <div className="store-main-layout">
        <section className="store-catalog">
          <div className="store-catalog-heading">
            <div>
              <h2>{t.products}</h2>
              <p>{products.length} products</p>
            </div>

            <input
              className="store-search"
              type="search"
              placeholder={t.search}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          {categories.length > 0 && (
            <div className="store-categories">
              <button
                className={activeCategory === "all" ? "active" : ""}
                onClick={() => setActiveCategory("all")}
                type="button"
              >
                {t.all}
              </button>

              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className={
                    activeCategory === category.id ? "active" : ""
                  }
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className="store-empty">{t.empty}</div>
          ) : (
            <div className="store-product-grid">
              {filteredProducts.map((product) => (
                <article className="store-product-card" key={product.id}>
                  <div className="store-product-image">
                    {product.image ? (
                      <img src={product.image} alt={product.name} />
                    ) : (
                      <div className="store-product-placeholder">📦</div>
                    )}

                    {product.stock_quantity <= 0 && (
                      <span className="store-stock-badge">
                        {t.unavailable}
                      </span>
                    )}
                  </div>

                  <div className="store-product-info">
                    <h3>{product.name}</h3>
                    {product.description && (
                      <p>{product.description}</p>
                    )}

                    <div className="store-product-bottom">
                      <strong>
                        ₹{Number(product.price).toFixed(2)}
                      </strong>
                      <small>
                        {product.stock_quantity > 0
                          ? `${t.stock}: ${product.stock_quantity}`
                          : t.unavailable}
                      </small>
                    </div>

                    <button
                      className="store-add-button"
                      type="button"
                      disabled={product.stock_quantity <= 0}
                      onClick={() => addToCart(product)}
                    >
                      {product.stock_quantity > 0 ? t.add : t.unavailable}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <aside className="store-cart">
          <div className="store-cart-heading">
            <h2>{t.cart}</h2>
            <span>{itemCount}</span>
          </div>

          {cart.length === 0 ? (
            <div className="store-cart-empty">
              <span>🛒</span>
              <p>{t.emptyCart}</p>
            </div>
          ) : (
            <>
              <div className="store-cart-items">
                {cart.map((item) => (
                  <div className="store-cart-item" key={item.id}>
                    <div className="store-cart-item-info">
                      <strong>{item.name}</strong>
                      <small>
                        ₹{Number(item.price).toFixed(2)} each
                      </small>
                    </div>

                    <div className="store-quantity">
                      <button
                        type="button"
                        onClick={() => changeQuantity(item.id, -1)}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        disabled={item.quantity >= item.stock_quantity}
                        onClick={() => changeQuantity(item.id, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="store-cart-total">
                <span>{t.total}</span>
                <strong>₹{total.toFixed(2)}</strong>
              </div>

              <button
                type="button"
                className="store-checkout-button"
                onClick={() => {
                  setFormError("");
                  setShowCheckout(true);
                }}
              >
                {t.checkout}
              </button>
            </>
          )}

          <small className="store-cart-count">
            {itemCount} {t.items}
          </small>
        </aside>
      </div>

      {showCheckout && (
        <div className="store-modal-backdrop">
          <section
            className="store-checkout-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="store-checkout-title"
          >
            <div className="store-checkout-heading">
              <div>
                <span className="store-eyebrow">YOUR ORDER</span>
                <h2 id="store-checkout-title">{t.checkout}</h2>
              </div>
              <button
                type="button"
                className="store-modal-close"
                onClick={() => setShowCheckout(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={placeOrder}>
              <label>
                {t.name}
                <input
                  required
                  value={customer.name}
                  onChange={(event) =>
                    setCustomer({ ...customer, name: event.target.value })
                  }
                />
              </label>

              <label>
                {t.phone}
                <input
                  required
                  type="tel"
                  maxLength={20}
                  value={customer.phone}
                  onChange={(event) =>
                    setCustomer({ ...customer, phone: event.target.value })
                  }
                />
              </label>

              <label>
                {t.address}
                <textarea
                  required
                  rows={3}
                  value={customer.address}
                  onChange={(event) =>
                    setCustomer({ ...customer, address: event.target.value })
                  }
                />
              </label>

              <label>
                {t.city}
                <input
                  value={customer.city}
                  onChange={(event) =>
                    setCustomer({ ...customer, city: event.target.value })
                  }
                />
              </label>

              <label>
                {t.notes}
                <textarea
                  rows={2}
                  value={customer.notes}
                  onChange={(event) =>
                    setCustomer({ ...customer, notes: event.target.value })
                  }
                />
              </label>

              <div className="store-payment-choice">
                <span>💵</span>
                <div>
                  <strong>{t.cod}</strong>
                  <small>Pay when your order arrives.</small>
                </div>
              </div>

              <div className="store-checkout-total">
                <span>{t.total}</span>
                <strong>₹{total.toFixed(2)}</strong>
              </div>

              {formError && (
                <p className="store-form-error">{formError}</p>
              )}

              <button
                type="submit"
                className="store-checkout-button"
                disabled={placing}
              >
                {placing ? t.placing : t.place}
              </button>

              <button
                type="button"
                className="store-back-button"
                onClick={() => setShowCheckout(false)}
              >
                {t.back}
              </button>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}