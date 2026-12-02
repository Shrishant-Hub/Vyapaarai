
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import "./ProductSetup.css";

const BUCKET = "product-images";
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

const translations = {
  "en-IN": {
    title: "Manage your products",
    description: "Add and manage products for",
    later: "You can edit or remove products whenever you need.",
    name: "Product name",
    category: "Product category",
    productDescription: "Product description",
    price: "Price (₹)",
    stock: "Stock quantity",
    photo: "Product photograph",
    photoHelp: "JPEG, PNG or WebP. Maximum size: 5 MB.",
    namePlaceholder: "e.g. Basmati Rice 1 kg",
    categoryPlaceholder: "e.g. Rice, Groceries, Clothing",
    descriptionPlaceholder: "Describe your product",
    removePhoto: "Remove selected photo",
    add: "Add product",
    save: "Save changes",
    adding: "Saving...",
    added: "Product added successfully!",
    updated: "Product updated successfully!",
    deleted: "Product deleted successfully.",
    addedProducts: "Your products",
    empty: "Your products will appear here.",
    finish: "Finish and go to dashboard →",
    units: "Stock",
    missingBusiness: "Business information is missing. Please reload.",
    required: "Enter the product name and category.",
    invalidPrice: "Enter a valid non-negative price.",
    invalidStock: "Enter a valid whole-number stock quantity.",
    invalidImage: "Choose a JPEG, PNG or WebP image.",
    imageSize: "Image must be smaller than 5 MB.",
    saveError: "Could not save this product. Please try again.",
    loadError: "Could not load your products.",
    edit: "Edit",
    delete: "Delete",
    cancel: "Cancel editing",
    confirmDelete: "Delete this product permanently?",
    available: "Available in storefront",
    unavailable: "Hidden from storefront",
    removeExistingPhoto: "Remove current product photo",
  },
  "kn-IN": {
    title: "ನಿಮ್ಮ ಉತ್ಪನ್ನಗಳನ್ನು ನಿರ್ವಹಿಸಿ",
    description: "ಇದಕ್ಕಾಗಿ ಉತ್ಪನ್ನಗಳನ್ನು ಸೇರಿಸಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ:",
    later: "ಯಾವಾಗ ಬೇಕಾದರೂ ಉತ್ಪನ್ನಗಳನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಬಹುದು ಅಥವಾ ತೆಗೆದುಹಾಕಬಹುದು.",
    name: "ಉತ್ಪನ್ನದ ಹೆಸರು",
    category: "ಉತ್ಪನ್ನದ ವರ್ಗ",
    productDescription: "ಉತ್ಪನ್ನದ ವಿವರಣೆ",
    price: "ಬೆಲೆ (₹)",
    stock: "ದಾಸ್ತಾನು ಪ್ರಮಾಣ",
    photo: "ಉತ್ಪನ್ನದ ಫೋಟೋ",
    photoHelp: "JPEG, PNG ಅಥವಾ WebP. ಗರಿಷ್ಠ 5 MB.",
    namePlaceholder: "ಉದಾ: ಬಾಸ್ಮತಿ ಅಕ್ಕಿ 1 ಕೆಜಿ",
    categoryPlaceholder: "ಉದಾ: ಅಕ್ಕಿ, ದಿನಸಿ, ಬಟ್ಟೆ",
    descriptionPlaceholder: "ಉತ್ಪನ್ನದ ಬಗ್ಗೆ ವಿವರಿಸಿ",
    removePhoto: "ಆಯ್ಕೆ ಮಾಡಿದ ಫೋಟೋ ತೆಗೆದುಹಾಕಿ",
    add: "ಉತ್ಪನ್ನ ಸೇರಿಸಿ",
    save: "ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ",
    adding: "ಉಳಿಸಲಾಗುತ್ತಿದೆ...",
    added: "ಉತ್ಪನ್ನ ಯಶಸ್ವಿಯಾಗಿ ಸೇರಿಸಲಾಗಿದೆ!",
    updated: "ಉತ್ಪನ್ನ ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ!",
    deleted: "ಉತ್ಪನ್ನವನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ.",
    addedProducts: "ನಿಮ್ಮ ಉತ್ಪನ್ನಗಳು",
    empty: "ನಿಮ್ಮ ಉತ್ಪನ್ನಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
    finish: "ಮುಗಿಸಿ ಮತ್ತು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹೋಗಿ →",
    units: "ದಾಸ್ತಾನು",
    missingBusiness: "ವ್ಯಾಪಾರದ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ. ಪುಟವನ್ನು ಮರುಲೋಡ್ ಮಾಡಿ.",
    required: "ಉತ್ಪನ್ನದ ಹೆಸರು ಮತ್ತು ವರ್ಗವನ್ನು ನಮೂದಿಸಿ.",
    invalidPrice: "ಸರಿಯಾದ ಬೆಲೆಯನ್ನು ನಮೂದಿಸಿ.",
    invalidStock: "ಸರಿಯಾದ ಪೂರ್ಣ ಸಂಖ್ಯೆಯ ದಾಸ್ತಾನು ನಮೂದಿಸಿ.",
    invalidImage: "JPEG, PNG ಅಥವಾ WebP ಚಿತ್ರ ಆಯ್ಕೆಮಾಡಿ.",
    imageSize: "ಚಿತ್ರದ ಗಾತ್ರ 5 MB ಗಿಂತ ಕಡಿಮೆ ಇರಬೇಕು.",
    saveError: "ಉತ್ಪನ್ನವನ್ನು ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    loadError: "ಉತ್ಪನ್ನಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    edit: "ತಿದ್ದುಪಡಿ",
    delete: "ಅಳಿಸಿ",
    cancel: "ತಿದ್ದುಪಡಿ ರದ್ದುಮಾಡಿ",
    confirmDelete: "ಈ ಉತ್ಪನ್ನವನ್ನು ಶಾಶ್ವತವಾಗಿ ಅಳಿಸಬೇಕೇ?",
    available: "ಅಂಗಡಿಯಲ್ಲಿ ಲಭ್ಯವಿದೆ",
    unavailable: "ಅಂಗಡಿಯಲ್ಲಿ ಮರೆಮಾಡಲಾಗಿದೆ",
    removeExistingPhoto: "ಪ್ರಸ್ತುತ ಉತ್ಪನ್ನದ ಫೋಟೋ ತೆಗೆದುಹಾಕಿ",
  },
  "hi-IN": {
    title: "अपने उत्पाद प्रबंधित करें",
    description: "इसके लिए उत्पाद जोड़ें और प्रबंधित करें:",
    later: "आप जब चाहें उत्पादों को बदल या हटा सकते हैं।",
    name: "उत्पाद का नाम",
    category: "उत्पाद की श्रेणी",
    productDescription: "उत्पाद का विवरण",
    price: "कीमत (₹)",
    stock: "स्टॉक की मात्रा",
    photo: "उत्पाद की तस्वीर",
    photoHelp: "JPEG, PNG या WebP. अधिकतम 5 MB।",
    namePlaceholder: "जैसे: बासमती चावल 1 किलो",
    categoryPlaceholder: "जैसे: चावल, किराना, कपड़े",
    descriptionPlaceholder: "उत्पाद का विवरण लिखें",
    removePhoto: "चुनी गई तस्वीर हटाएँ",
    add: "उत्पाद जोड़ें",
    save: "बदलाव सेव करें",
    adding: "सेव हो रहा है...",
    added: "उत्पाद सफलतापूर्वक जोड़ दिया गया!",
    updated: "उत्पाद सफलतापूर्वक अपडेट हो गया!",
    deleted: "उत्पाद हटा दिया गया।",
    addedProducts: "आपके उत्पाद",
    empty: "आपके उत्पाद यहाँ दिखाई देंगे।",
    finish: "पूरा करें और डैशबोर्ड पर जाएँ →",
    units: "स्टॉक",
    missingBusiness: "व्यवसाय की जानकारी उपलब्ध नहीं है। कृपया पेज रीलोड करें।",
    required: "उत्पाद का नाम और श्रेणी दर्ज करें।",
    invalidPrice: "सही कीमत दर्ज करें।",
    invalidStock: "सही पूर्ण संख्या में स्टॉक दर्ज करें।",
    invalidImage: "JPEG, PNG या WebP तस्वीर चुनें।",
    imageSize: "तस्वीर का आकार 5 MB से कम होना चाहिए।",
    saveError: "उत्पाद सेव नहीं हो सका।",
    loadError: "उत्पाद लोड नहीं हो सके।",
    edit: "बदलें",
    delete: "हटाएँ",
    cancel: "बदलाव रद्द करें",
    confirmDelete: "क्या आप इस उत्पाद को स्थायी रूप से हटाना चाहते हैं?",
    available: "दुकान पर उपलब्ध",
    unavailable: "दुकान पर छिपा हुआ",
    removeExistingPhoto: "मौजूदा उत्पाद की तस्वीर हटाएँ",
  },
};

const emptyForm = {
  name: "",
  description: "",
  category: "",
  price: "",
  stock: "",
  is_available: true,
};

export default function ProductSetup({
  business,
  language = "en-IN",
  onComplete,
}) {
  const t = translations[language] || translations["en-IN"];

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [removeExistingPhoto, setRemoveExistingPhoto] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!photo) {
      setPreview("");
      return;
    }

    const url = URL.createObjectURL(photo);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [photo]);

  async function getPhotoUrl(path) {
    if (!path) return "";

    const { data, error } = await supabase.storage
      .from(BUCKET)
      .createSignedUrl(path, 3600);

    if (error) {
      console.error("Image URL error:", error);
      return "";
    }

    return data?.signedUrl || "";
  }

  async function loadProducts() {
    if (!business?.id) {
      setPageLoading(false);
      setError(t.missingBusiness);
      return;
    }

    setPageLoading(true);

    const { data, error } = await supabase
      .from("products")
      .select(
        "id, business_id, category_id, name, description, price, stock_quantity, image_url, is_available"
      )
      .eq("business_id", business.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Product loading error:", error);
      setError(t.loadError);
      setPageLoading(false);
      return;
    }

    const withImages = await Promise.all(
      (data || []).map(async (product) => ({
        ...product,
        photoUrl: await getPhotoUrl(product.image_url),
      }))
    );

    setProducts(withImages);
    setPageLoading(false);
  }

  useEffect(() => {
    loadProducts();
  }, [business?.id]);

  function updateField(event) {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setPhoto(null);
    setRemoveExistingPhoto(false);
    setError("");
  }

  async function findOrCreateCategory(categoryName) {
    const { data: existing, error: findError } = await supabase
      .from("categories")
      .select("id")
      .eq("business_id", business.id)
      .eq("name", categoryName)
      .maybeSingle();

    if (findError) throw findError;
    if (existing) return existing.id;

    const { data: created, error: createError } = await supabase
      .from("categories")
      .insert({
        business_id: business.id,
        name: categoryName,
      })
      .select("id")
      .single();

    if (createError) throw createError;
    return created.id;
  }

  async function saveProduct(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!business?.id) {
      setError(t.missingBusiness);
      return;
    }

    if (!form.name.trim() || !form.category.trim()) {
      setError(t.required);
      return;
    }

    const numericPrice = Number(form.price);
    const numericStock = Number(form.stock);

    if (
      form.price === "" ||
      !Number.isFinite(numericPrice) ||
      numericPrice < 0
    ) {
      setError(t.invalidPrice);
      return;
    }

    if (
      form.stock === "" ||
      !Number.isInteger(numericStock) ||
      numericStock < 0
    ) {
      setError(t.invalidStock);
      return;
    }

    if (photo && !ALLOWED_TYPES.includes(photo.type)) {
      setError(t.invalidImage);
      return;
    }

    if (photo && photo.size > MAX_IMAGE_SIZE) {
      setError(t.imageSize);
      return;
    }

    setLoading(true);
    let newUploadedPath = null;

    try {
      const categoryId = await findOrCreateCategory(
        form.category.trim()
      );

      const currentProduct = products.find(
        (item) => item.id === editingId
      );

      let imagePath = currentProduct?.image_url || null;

      if (photo) {
        const extension = photo.type === "image/jpeg"
          ? "jpg"
          : photo.type.split("/")[1];

        newUploadedPath =
          `${business.id}/${Date.now()}-${crypto.randomUUID()}.${extension}`;

        const { error: uploadError } = await supabase.storage
          .from(BUCKET)
          .upload(newUploadedPath, photo, {
            contentType: photo.type,
            upsert: false,
          });

        if (uploadError) throw uploadError;

        imagePath = newUploadedPath;
      } else if (removeExistingPhoto) {
        imagePath = null;
      }

      const productData = {
        business_id: business.id,
        category_id: categoryId,
        name: form.name.trim(),
        description: form.description.trim() || null,
        price: numericPrice,
        stock_quantity: numericStock,
        image_url: imagePath,
        is_available: form.is_available,
      };

      let savedProduct;

      if (editingId) {
        const { data, error: updateError } = await supabase
          .from("products")
          .update(productData)
          .eq("id", editingId)
          .eq("business_id", business.id)
          .select()
          .single();

        if (updateError) throw updateError;
        savedProduct = data;
      } else {
        const { data, error: insertError } = await supabase
          .from("products")
          .insert(productData)
          .select()
          .single();

        if (insertError) throw insertError;
        savedProduct = data;
      }

      const photoUrl = await getPhotoUrl(savedProduct.image_url);

      setProducts((previous) => {
        const next = {
          ...savedProduct,
          photoUrl,
        };

        if (editingId) {
          return previous.map((item) =>
            item.id === editingId ? next : item
          );
        }

        return [next, ...previous];
      });

      // Remove the old image only after the database update succeeds.
      if (
        editingId &&
        currentProduct?.image_url &&
        currentProduct.image_url !== imagePath
      ) {
        const { error: removeError } = await supabase.storage
          .from(BUCKET)
          .remove([currentProduct.image_url]);

        if (removeError) {
          console.error("Old image cleanup error:", removeError);
        }
      }

      setSuccess(editingId ? t.updated : t.added);
      resetForm();
    } catch (err) {
      console.error("Product save error:", err);

      if (newUploadedPath) {
        const { error: cleanupError } = await supabase.storage
          .from(BUCKET)
          .remove([newUploadedPath]);

        if (cleanupError) {
          console.error("Image cleanup error:", cleanupError);
        }
      }

      setError(err?.message || t.saveError);
    } finally {
      setLoading(false);
    }
  }

  function startEditing(product) {
    setEditingId(product.id);
    setForm({
      name: product.name || "",
      description: product.description || "",
      category: product.category_id
        ? ""
        : "",
      price: String(product.price ?? ""),
      stock: String(product.stock_quantity ?? 0),
      is_available: product.is_available ?? true,
    });
    setPhoto(null);
    setRemoveExistingPhoto(false);
    setError("");
    setSuccess("");

    // Load the category name for this product, if it has one.
    if (product.category_id) {
      supabase
        .from("categories")
        .select("name")
        .eq("id", product.category_id)
        .maybeSingle()
        .then(({ data }) => {
          if (data?.name) {
            setForm((previous) => ({
              ...previous,
              category: data.name,
            }));
          }
        });
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteProduct(product) {
    const confirmed = window.confirm(
      `${t.confirmDelete}\n\n${product.name}`
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const { error: deleteError } = await supabase
        .from("products")
        .delete()
        .eq("id", product.id)
        .eq("business_id", business.id);

      if (deleteError) throw deleteError;

      setProducts((previous) =>
        previous.filter((item) => item.id !== product.id)
      );

      if (editingId === product.id) resetForm();

      if (product.image_url) {
        const { error: imageError } = await supabase.storage
          .from(BUCKET)
          .remove([product.image_url]);

        if (imageError) {
          console.error("Deleted product image cleanup error:", imageError);
        }
      }

      setSuccess(t.deleted);
    } catch (err) {
      console.error("Product delete error:", err);
      setError(err?.message || t.saveError);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="product-setup-screen">
      <div className="product-setup-card">
        <div className="account-logo">✦</div>

        <h2>{t.title}</h2>

        <p className="product-setup-description">
          {t.description} {business?.name}. {t.later}
        </p>

        <form className="product-form" onSubmit={saveProduct}>
          <label>
            {t.name} *
            <input
              name="name"
              value={form.name}
              onChange={updateField}
              placeholder={t.namePlaceholder}
              maxLength={120}
              required
            />
          </label>

          <label>
            {t.category} *
            <input
              name="category"
              value={form.category}
              onChange={updateField}
              placeholder={t.categoryPlaceholder}
              maxLength={80}
              required
            />
          </label>

          <label>
            {t.productDescription}
            <textarea
              name="description"
              value={form.description}
              onChange={updateField}
              placeholder={t.descriptionPlaceholder}
              rows={3}
              maxLength={1000}
            />
          </label>

          <div className="product-form-columns">
            <label>
              {t.price} *
              <input
                name="price"
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={updateField}
                required
              />
            </label>

            <label>
              {t.stock} *
              <input
                name="stock"
                type="number"
                min="0"
                step="1"
                value={form.stock}
                onChange={updateField}
                required
              />
            </label>
          </div>

          <label className="product-availability">
            <input
              name="is_available"
              type="checkbox"
              checked={form.is_available}
              onChange={updateField}
            />
            {t.available}
          </label>

          <label>
            {t.photo}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(event) =>
                setPhoto(event.target.files?.[0] || null)
              }
            />
            <small>{t.photoHelp}</small>
          </label>

          {editingId && (
            <label className="product-availability">
              <input
                type="checkbox"
                checked={removeExistingPhoto}
                onChange={(event) =>
                  setRemoveExistingPhoto(event.target.checked)
                }
              />
              {t.removeExistingPhoto}
            </label>
          )}

          {(preview ||
            (editingId &&
              products.find((item) => item.id === editingId)?.photoUrl &&
              !removeExistingPhoto &&
              !photo)) && (
            <div className="product-photo-preview">
              <img
                src={
                  preview ||
                  products.find((item) => item.id === editingId)?.photoUrl
                }
                alt="Product preview"
              />

              {photo && (
                <button
                  type="button"
                  className="remove-photo-button"
                  onClick={() => setPhoto(null)}
                >
                  {t.removePhoto}
                </button>
              )}
            </div>
          )}

          {error && <p className="notice">{error}</p>}
          {success && <p className="product-success">{success}</p>}

          <button
            type="submit"
            className="primary-button"
            disabled={loading}
          >
            {loading
              ? t.adding
              : editingId
                ? t.save
                : `+ ${t.add}`}
          </button>

          {editingId && (
            <button
              type="button"
              className="product-finish-button"
              onClick={resetForm}
              disabled={loading}
            >
              {t.cancel}
            </button>
          )}
        </form>

        <div className="added-products">
          <h3>
            {t.addedProducts} ({products.length})
          </h3>

          {pageLoading ? (
            <p className="product-empty">Loading...</p>
          ) : products.length === 0 ? (
            <p className="product-empty">{t.empty}</p>
          ) : (
            products.map((product) => (
              <article className="added-product" key={product.id}>
                {product.photoUrl ? (
                  <img src={product.photoUrl} alt={product.name} />
                ) : (
                  <div className="product-image-placeholder">✦</div>
                )}

                <div className="added-product-info">
                  <strong>{product.name}</strong>
                  <span>₹{Number(product.price).toFixed(2)}</span>
                  <small>
                    {t.units}: {product.stock_quantity}
                  </small>
                  <small>
                    {product.is_available ? t.available : t.unavailable}
                  </small>
                </div>

                <div className="added-product-actions">
                  <button
                    type="button"
                    className="product-edit-button"
                    onClick={() => startEditing(product)}
                    disabled={loading}
                  >
                    {t.edit}
                  </button>

                  <button
                    type="button"
                    className="product-delete-button"
                    onClick={() => deleteProduct(product)}
                    disabled={loading}
                  >
                    {t.delete}
                  </button>
                </div>
              </article>
            ))
          )}
        </div>

        <button
          type="button"
          className="product-finish-button"
          onClick={onComplete}
          disabled={loading}
        >
          {t.finish}
        </button>
      </div>
    </section>
  );
}
