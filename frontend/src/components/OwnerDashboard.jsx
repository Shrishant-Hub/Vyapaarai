
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import "./OwnerDashboard.css";

const dashboardTranslations = {
  "en-IN": {
    overview: "BUSINESS OVERVIEW",
    welcome: "Welcome",
    subtitle: "Here's what's happening with your business.",
    askAI: "✦ Ask VyapaarAI",
    logout: "Logout",
    storeAddress: "Your store address",
    copyLink: "Copy link",
    copied: "Copied!",
    totalProducts: "Total products",
    catalogue: "Products in your catalogue",
    totalStock: "Total stock",
    unitsAvailable: "Units currently available",
    lowStock: "Low stock",
    lowStockDescription: "Products with 5 or fewer units",
    yourProducts: "Your products",
    manageProducts: "Manage the products listed in your business.",
    addProduct: "Add product",
    loading: "Loading your products...",
    noProducts: "No products added yet",
    noProductsDescription: "Add your first product to start building your online catalogue.",
    addFirstProduct: "Add your first product",
    units: "Units",
    inStock: "In stock",
    wait: "Please wait...",
  },

  "kn-IN": {
    overview: "ವ್ಯಾಪಾರದ ಅವಲೋಕನ",
    welcome: "ಸ್ವಾಗತ",
    subtitle: "ನಿಮ್ಮ ವ್ಯಾಪಾರದಲ್ಲಿ ನಡೆಯುತ್ತಿರುವ ವಿವರಗಳು ಇಲ್ಲಿವೆ.",
    askAI: "✦ VyapaarAI ಅನ್ನು ಕೇಳಿ",
    logout: "ಲಾಗ್ ಔಟ್",
    storeAddress: "ನಿಮ್ಮ ಅಂಗಡಿಯ ವಿಳಾಸ",
    copyLink: "ಲಿಂಕ್ ನಕಲಿಸಿ",
    copied: "ನಕಲಿಸಲಾಗಿದೆ!",
    totalProducts: "ಒಟ್ಟು ಉತ್ಪನ್ನಗಳು",
    catalogue: "ನಿಮ್ಮ ಪಟ್ಟಿಯಲ್ಲಿರುವ ಉತ್ಪನ್ನಗಳು",
    totalStock: "ಒಟ್ಟು ದಾಸ್ತಾನು",
    unitsAvailable: "ಪ್ರಸ್ತುತ ಲಭ್ಯವಿರುವ ಘಟಕಗಳು",
    lowStock: "ಕಡಿಮೆ ದಾಸ್ತಾನು",
    lowStockDescription: "5 ಅಥವಾ ಅದಕ್ಕಿಂತ ಕಡಿಮೆ ಘಟಕಗಳಿರುವ ಉತ್ಪನ್ನಗಳು",
    yourProducts: "ನಿಮ್ಮ ಉತ್ಪನ್ನಗಳು",
    manageProducts: "ನಿಮ್ಮ ವ್ಯಾಪಾರದಲ್ಲಿ ಪಟ್ಟಿ ಮಾಡಿರುವ ಉತ್ಪನ್ನಗಳನ್ನು ನಿರ್ವಹಿಸಿ.",
    addProduct: "ಉತ್ಪನ್ನ ಸೇರಿಸಿ",
    loading: "ನಿಮ್ಮ ಉತ್ಪನ್ನಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
    noProducts: "ಇನ್ನೂ ಯಾವುದೇ ಉತ್ಪನ್ನಗಳನ್ನು ಸೇರಿಸಿಲ್ಲ",
    noProductsDescription: "ನಿಮ್ಮ ಆನ್‌ಲೈನ್ ಉತ್ಪನ್ನ ಪಟ್ಟಿಯನ್ನು ಪ್ರಾರಂಭಿಸಲು ಮೊದಲ ಉತ್ಪನ್ನವನ್ನು ಸೇರಿಸಿ.",
    addFirstProduct: "ಮೊದಲ ಉತ್ಪನ್ನವನ್ನು ಸೇರಿಸಿ",
    units: "ಘಟಕಗಳು",
    inStock: "ದಾಸ್ತಾನಿನಲ್ಲಿ ಲಭ್ಯವಿದೆ",
    wait: "ದಯವಿಟ್ಟು ಕಾಯಿರಿ...",
  },

  "hi-IN": {
    overview: "व्यवसाय का अवलोकन",
    welcome: "स्वागत है",
    subtitle: "आपके व्यवसाय की जानकारी यहाँ है।",
    askAI: "✦ VyapaarAI से पूछें",
    logout: "लॉगआउट",
    storeAddress: "आपकी दुकान का पता",
    copyLink: "लिंक कॉपी करें",
    copied: "कॉपी हो गया!",
    totalProducts: "कुल उत्पाद",
    catalogue: "आपकी सूची में उत्पाद",
    totalStock: "कुल स्टॉक",
    unitsAvailable: "वर्तमान में उपलब्ध यूनिट",
    lowStock: "कम स्टॉक",
    lowStockDescription: "5 या उससे कम यूनिट वाले उत्पाद",
    yourProducts: "आपके उत्पाद",
    manageProducts: "अपने व्यवसाय में सूचीबद्ध उत्पादों को प्रबंधित करें।",
    addProduct: "उत्पाद जोड़ें",
    loading: "आपके उत्पाद लोड हो रहे हैं...",
    noProducts: "अभी तक कोई उत्पाद नहीं जोड़ा गया",
    noProductsDescription: "अपनी ऑनलाइन सूची शुरू करने के लिए पहला उत्पाद जोड़ें।",
    addFirstProduct: "अपना पहला उत्पाद जोड़ें",
    units: "यूनिट",
    inStock: "स्टॉक में उपलब्ध",
    wait: "कृपया प्रतीक्षा करें...",
  },
};

export default function OwnerDashboard({
  business,
  language = "en-IN",
  onAddProducts,
  onOpenAssistant,
  onLogout,
}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const t =
    dashboardTranslations[language] || dashboardTranslations["en-IN"];

  async function loadProducts() {
    if (!business?.id) return;

    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("products")
      .select("id, name, price, stock_quantity, is_available")
      .eq("business_id", business.id)
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setProducts(data || []);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadProducts();
  }, [business?.id]);

  const totalStock = products.reduce(
    (total, product) => total + Number(product.stock_quantity || 0),
    0
  );

  const lowStock = products.filter(
    (product) => Number(product.stock_quantity) <= 5
  ).length;

  const storeUrl = `${window.location.origin}/shop/${business?.slug}`;

  async function copyStoreLink() {
    try {
      await navigator.clipboard.writeText(storeUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Could not copy the store link.");
    }
  }

  return (
    <section className="owner-dashboard">
      <div className="dashboard-welcome">
        <div>
          <p className="dashboard-eyebrow">{t.overview}</p>
          <h1>
            {t.welcome}, {business?.name}!
          </h1>
          <p>{t.subtitle}</p>
        </div>

        <button className="dashboard-ai-button" onClick={onOpenAssistant}>
          {t.askAI}
        </button>

        <button
          className="dashboard-store-link-button"
          onClick={onLogout}
        >
          {t.logout}
        </button>
      </div>

      <div className="dashboard-store-link">
        <div>
          <strong>{t.storeAddress}</strong>
          <p>{storeUrl}</p>
        </div>

        <button type="button" onClick={copyStoreLink}>
          {copied ? t.copied : t.copyLink}
        </button>
      </div>

      <div className="dashboard-stats">
        <article className="dashboard-stat">
          <span>{t.totalProducts}</span>
          <strong>{products.length}</strong>
          <small>{t.catalogue}</small>
        </article>

        <article className="dashboard-stat">
          <span>{t.totalStock}</span>
          <strong>{totalStock}</strong>
          <small>{t.unitsAvailable}</small>
        </article>

        <article className="dashboard-stat">
          <span>{t.lowStock}</span>
          <strong>{lowStock}</strong>
          <small>{t.lowStockDescription}</small>
        </article>
      </div>

      <div className="dashboard-products-heading">
        <div>
          <h2>{t.yourProducts}</h2>
          <p>{t.manageProducts}</p>
        </div>

        <button className="dashboard-add-button" onClick={onAddProducts}>
          + {t.addProduct}
        </button>
      </div>

      {error && <p className="notice">{error}</p>}

      {loading ? (
        <p className="dashboard-empty">{t.loading}</p>
      ) : products.length === 0 ? (
        <div className="dashboard-empty">
          <h3>{t.noProducts}</h3>
          <p>{t.noProductsDescription}</p>
          <button className="dashboard-add-button" onClick={onAddProducts}>
            {t.addFirstProduct}
          </button>
        </div>
      ) : (
        <div className="dashboard-product-list">
          {products.map((product) => (
            <article className="dashboard-product-row" key={product.id}>
              <div className="dashboard-product-symbol">✦</div>

              <div className="dashboard-product-info">
                <strong>{product.name}</strong>
                <span>₹{Number(product.price).toFixed(2)}</span>
              </div>

              <div className="dashboard-product-stock">
                <strong>{product.stock_quantity}</strong>
                <small>{t.units}</small>
              </div>

              <span
                className={
                  Number(product.stock_quantity) <= 5
                    ? "stock-status low"
                    : "stock-status available"
                }
              >
                {Number(product.stock_quantity) <= 5
                  ? t.lowStock
                  : t.inStock}
              </span>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
