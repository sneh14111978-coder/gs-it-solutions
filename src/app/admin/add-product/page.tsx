"use client";

import * as React from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/Container";
import { shopData, type Product, type Spec } from "@/lib/shopData";
import {
  Upload,
  Plus,
  Trash2,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  Clock,
  Shield,
  MessageCircle,
  Eye,
  Loader2,
  AlertCircle,
  Lock,
  Unlock,
  KeyRound,
  Edit3,
  X,
  Search,
  Check,
} from "lucide-react";

export default function AdminProductManagerPage() {
  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean>(false);
  const [authRole, setAuthRole] = React.useState<"owner" | "employee" | null>(null);
  const [passcode, setPasscode] = React.useState("");
  const [activeToken, setActiveToken] = React.useState<string>("");
  const [authError, setAuthError] = React.useState("");
  const [authLoading, setAuthLoading] = React.useState(false);
  const [showPasscode, setShowPasscode] = React.useState(false);

  // Mode: "add" | "edit"
  const [mode, setMode] = React.useState<"add" | "edit">("add");
  const [editingProductId, setEditingProductId] = React.useState<string | null>(null);

  // Form states
  const [categories, setCategories] = React.useState<string[]>(shopData.categories);
  const [isNewCategory, setIsNewCategory] = React.useState(false);
  const [customCategory, setCustomCategory] = React.useState("");

  const [name, setName] = React.useState("");
  const [category, setCategory] = React.useState(shopData.categories[1] || "Laptops & MacBooks");
  const [price, setPrice] = React.useState("");
  const [originalPrice, setOriginalPrice] = React.useState("");
  const [priceUnit, setPriceUnit] = React.useState("");
  const [badge, setBadge] = React.useState("New Arrival");
  const [shortDescription, setShortDescription] = React.useState("");
  const [fullDescription, setFullDescription] = React.useState("");
  const [turnaround, setTurnaround] = React.useState("Ready in Stock (Same-Day in Ahmedabad)");
  const [warranty, setWarranty] = React.useState("6 Months Shop Warranty");
  const [whatsappMessage, setWhatsappMessage] = React.useState("");

  // Features list
  const [features, setFeatures] = React.useState<string[]>([
    "Intel Core i5 / Core i7 high-speed processor",
    "16GB High-Speed RAM & Fast NVMe SSD",
    "Includes Genuine Windows 11 & Original Charger",
  ]);
  const [newFeatureText, setNewFeatureText] = React.useState("");

  // Specs list
  const [specs, setSpecs] = React.useState<Spec[]>([
    { label: "Condition", value: "Grade-A Certified" },
    { label: "Warranty", value: "6 Months Shop Warranty" },
    { label: "Delivery", value: "Same-Day in Ahmedabad" },
  ]);
  const [newSpecLabel, setNewSpecLabel] = React.useState("");
  const [newSpecValue, setNewSpecValue] = React.useState("");

  // Image handling
  const [imageFile, setImageFile] = React.useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = React.useState<string>("");
  const [imageUrlInput, setImageUrlInput] = React.useState("");
  const [existingImagePath, setExistingImagePath] = React.useState("");

  // Submission & Catalog state
  const [submitting, setSubmitting] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState("");
  const [successMsg, setSuccessMsg] = React.useState("");
  const [catalogProducts, setCatalogProducts] = React.useState<Product[]>([]);
  const [searchCatalogQuery, setSearchCatalogQuery] = React.useState("");

  // Check saved session on mount
  React.useEffect(() => {
    const savedToken = localStorage.getItem("gs_admin_passcode");
    if (savedToken) {
      setAuthLoading(true);
      fetch("/api/admin/auth", {
        headers: { "x-admin-passcode": savedToken },
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.ok) {
            setIsAuthenticated(true);
            setAuthRole(data.role);
            setActiveToken(savedToken);
          } else {
            localStorage.removeItem("gs_admin_passcode");
          }
        })
        .catch(() => {})
        .finally(() => setAuthLoading(false));
    }

    loadProducts();
  }, []);

  // Check URL query param ?edit=[id]
  React.useEffect(() => {
    if (typeof window !== "undefined" && catalogProducts.length > 0) {
      const editId = new URLSearchParams(window.location.search).get("edit");
      if (editId) {
        const found = catalogProducts.find((p) => p.id === editId);
        if (found) {
          startEditProduct(found);
        }
      }
    }
  }, [catalogProducts]);

  const loadProducts = () => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (data.ok && Array.isArray(data.products)) {
          setCatalogProducts(data.products);
          if (Array.isArray(data.categories)) {
            setCategories(data.categories);
          }
        }
      })
      .catch(() => {});
  };

  // Login handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Invalid passcode.");
      }

      setIsAuthenticated(true);
      setAuthRole(data.role);
      setActiveToken(passcode);
      localStorage.setItem("gs_admin_passcode", passcode);
      setPasscode("");
    } catch (err: any) {
      setAuthError(err.message || "Authentication failed. Check your passcode.");
    } finally {
      setAuthLoading(false);
    }
  };

  // Logout handler
  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
    } catch {}
    localStorage.removeItem("gs_admin_passcode");
    setIsAuthenticated(false);
    setAuthRole(null);
    setActiveToken("");
    resetForm();
  };

  // Switch to Edit Mode for a product
  const startEditProduct = (product: Product) => {
    setMode("edit");
    setEditingProductId(product.id);
    setErrorMsg("");
    setSuccessMsg("");

    setName(product.name);
    setCategory(product.category);
    setIsNewCategory(false);
    setCustomCategory("");
    setPrice(product.price);
    setOriginalPrice(product.originalPrice || "");
    setPriceUnit(product.priceUnit || "");
    setBadge(product.badge || "");
    setShortDescription(product.shortDescription);
    setFullDescription(product.fullDescription || product.shortDescription);
    setTurnaround(product.turnaround || "Ready in Stock (Same-Day in Ahmedabad)");
    setWarranty(product.warranty || "6 Months Shop Warranty");
    setWhatsappMessage(product.whatsappMessage || "");

    setFeatures(product.features && product.features.length > 0 ? product.features : []);
    setSpecs(product.specs && product.specs.length > 0 ? product.specs : []);

    setImageFile(null);
    setImagePreviewUrl("");
    setImageUrlInput("");
    setExistingImagePath(product.image);

    // Scroll smoothly to form
    const formElement = document.getElementById("product-form-card");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const cancelEdit = () => {
    setMode("add");
    setEditingProductId(null);
    resetForm();
  };

  const resetForm = () => {
    setName("");
    setPrice("");
    setOriginalPrice("");
    setPriceUnit("");
    setBadge("New Arrival");
    setShortDescription("");
    setFullDescription("");
    setImageFile(null);
    setImagePreviewUrl("");
    setImageUrlInput("");
    setExistingImagePath("");
    setFeatures([
      "Intel Core i5 / Core i7 high-speed processor",
      "16GB High-Speed RAM & Fast NVMe SSD",
      "Includes Genuine Windows 11 & Original Charger",
    ]);
    setSpecs([
      { label: "Condition", value: "Grade-A Certified" },
      { label: "Warranty", value: "6 Months Shop Warranty" },
      { label: "Delivery", value: "Same-Day in Ahmedabad" },
    ]);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const objectUrl = URL.createObjectURL(file);
      setImagePreviewUrl(objectUrl);
    }
  };

  const handleAddFeature = () => {
    if (newFeatureText.trim()) {
      setFeatures([...features, newFeatureText.trim()]);
      setNewFeatureText("");
    }
  };

  const handleRemoveFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  const handleAddSpec = () => {
    if (newSpecLabel.trim() && newSpecValue.trim()) {
      setSpecs([...specs, { label: newSpecLabel.trim(), value: newSpecValue.trim() }]);
      setNewSpecLabel("");
      setNewSpecValue("");
    }
  };

  const handleRemoveSpec = (index: number) => {
    setSpecs(specs.filter((_, i) => i !== index));
  };

  // Submit Handler: Supports both CREATE (POST) and UPDATE (PUT)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    const resolvedCategory = isNewCategory ? customCategory.trim() : category;

    if (!name.trim()) {
      setErrorMsg("Please enter the product name.");
      return;
    }
    if (!resolvedCategory) {
      setErrorMsg("Please select or enter a category.");
      return;
    }
    if (!price.trim()) {
      setErrorMsg("Please enter the product price.");
      return;
    }
    if (!shortDescription.trim()) {
      setErrorMsg("Please enter a short description.");
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();
      if (mode === "edit" && editingProductId) {
        formData.append("id", editingProductId);
      }
      formData.append("name", name.trim());
      formData.append("category", resolvedCategory);
      formData.append("price", price.trim());
      if (originalPrice.trim()) formData.append("originalPrice", originalPrice.trim());
      if (priceUnit.trim()) formData.append("priceUnit", priceUnit.trim());
      if (badge.trim()) formData.append("badge", badge.trim());
      formData.append("shortDescription", shortDescription.trim());
      formData.append("fullDescription", fullDescription.trim() || shortDescription.trim());
      formData.append("turnaround", turnaround.trim());
      formData.append("warranty", warranty.trim());
      if (whatsappMessage.trim()) formData.append("whatsappMessage", whatsappMessage.trim());

      formData.append("features", JSON.stringify(features));
      formData.append("specs", JSON.stringify(specs));

      if (imageFile) {
        formData.append("imageFile", imageFile);
      } else if (imageUrlInput.trim()) {
        formData.append("imageUrl", imageUrlInput.trim());
      } else if (mode === "edit" && existingImagePath) {
        formData.append("imageUrl", existingImagePath);
      } else {
        formData.append("imageUrl", "/assets/laptop-business.svg");
      }

      const method = mode === "edit" ? "PUT" : "POST";
      const res = await fetch("/api/products", {
        method,
        headers: {
          "x-admin-passcode": activeToken,
        },
        body: formData,
      });

      const result = await res.json();

      if (!res.ok || !result.ok) {
        throw new Error(result.error || "Failed to save changes.");
      }

      setSuccessMsg(
        mode === "edit"
          ? `Product "${result.product.name}" was successfully updated with new details and image!`
          : `"${name}" was successfully added to your catalog!`
      );

      // Refresh catalog list
      loadProducts();

      // If we were editing, return to add mode
      if (mode === "edit") {
        setMode("add");
        setEditingProductId(null);
      }

      resetForm();
      window.scrollTo({ top: 120, behavior: "smooth" });
    } catch (err: any) {
      setErrorMsg(err.message || "Something went wrong while saving.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProduct = async (id: string, prodName: string) => {
    if (!window.confirm(`Are you sure you want to permanently delete "${prodName}"?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/products?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: {
          "x-admin-passcode": activeToken,
        },
      });
      const data = await res.json();
      if (data.ok) {
        setCatalogProducts((prev) => prev.filter((p) => p.id !== id));
        if (editingProductId === id) {
          cancelEdit();
        }
      } else {
        alert(data.error || "Failed to delete product");
      }
    } catch (err) {
      alert("Error deleting product");
    }
  };

  // Preview computation
  const previewImage =
    imagePreviewUrl ||
    imageUrlInput ||
    existingImagePath ||
    "/assets/laptop-business.svg";
  const previewCategory = isNewCategory ? customCategory || "Custom Category" : category;
  const previewPrice = price.trim()
    ? price.trim().startsWith("₹")
      ? price.trim()
      : `₹${price.trim()}`
    : "₹19,500";
  const previewOriginalPrice = originalPrice.trim()
    ? originalPrice.trim().startsWith("₹")
      ? originalPrice.trim()
      : `₹${originalPrice.trim()}`
    : "";

  const filteredCatalog = React.useMemo(() => {
    const q = searchCatalogQuery.trim().toLowerCase();
    if (!q) return catalogProducts;
    return catalogProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    );
  }, [catalogProducts, searchCatalogQuery]);

  return (
    <>
      <Header />
      <main id="main" className="min-h-screen bg-paper pb-24 pt-[calc(var(--header-h)+2rem)]">
        <Container>
          {/* Top Bar Navigation */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-bold text-ink transition hover:border-primary hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Live Website</span>
            </Link>

            {isAuthenticated && (
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3.5 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  <Shield className="h-3.5 w-3.5 text-emerald-500" />
                  {authRole === "owner" ? "👑 Owner Privileges" : "🛡️ Approved Staff Access"}
                </span>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-bold text-muted hover:text-danger hover:border-danger/40 transition"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>Lock / Logout</span>
                </button>
              </div>
            )}
          </div>

          {/* ACCESS GATE: If NOT authenticated, show the Authorization Form */}
          {!isAuthenticated ? (
            <div className="mx-auto max-w-md py-12">
              <div className="rounded-3xl border border-border bg-surface p-8 shadow-xl text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-primary/10 text-primary mb-5 border border-primary/20">
                  <KeyRound className="h-8 w-8" />
                </div>

                <h1 className="font-display text-2xl sm:text-3xl font-black text-ink">
                  Staff & Owner Portal
                </h1>
                <p className="mt-2 text-xs sm:text-sm text-muted">
                  Product upload and update privileges are restricted to the store owner and approved employees.
                </p>

                {authError && (
                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-danger/30 bg-danger/10 p-3 text-xs font-bold text-danger text-left">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{authError}</span>
                  </div>
                )}

                <form onSubmit={handleLogin} className="mt-6 space-y-4 text-left">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                      Enter Authorization Passcode
                    </label>
                    <div className="relative">
                      <input
                        type={showPasscode ? "text" : "password"}
                        value={passcode}
                        onChange={(e) => setPasscode(e.target.value)}
                        placeholder="Owner or Employee Passcode"
                        required
                        className="w-full rounded-xl border border-border bg-paper px-4 py-3 pr-12 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPasscode(!showPasscode)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted hover:text-ink font-semibold"
                      >
                        {showPasscode ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={authLoading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md shadow-sky-500/20 transition hover:bg-sky-500 disabled:opacity-60"
                  >
                    {authLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Verifying Authorization...</span>
                      </>
                    ) : (
                      <>
                        <Unlock className="h-4 w-4" />
                        <span>Unlock Manager</span>
                      </>
                    )}
                  </button>

                </form>
              </div>
            </div>
          ) : (
            /* AUTHENTICATED: Full Product Management Dashboard */
            <>
              {/* Header */}
              <div className="mb-8">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-ink">
                    {mode === "edit" ? "Edit Product Details" : "Add New Product"}
                  </h1>
                  {mode === "edit" && (
                    <span className="rounded-full bg-amber-500/20 border border-amber-500/30 px-3 py-1 text-xs font-bold text-amber-600 dark:text-amber-400">
                      ✏️ Edit Mode Active
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm sm:text-base text-muted max-w-2xl">
                  {mode === "edit"
                    ? "Update product details, adjust prices, edit specifications, or replace photos. Changes update your live website immediately."
                    : "Upload photos and define specifications, pricing, and warranties. Once saved, your item immediately appears in your live store catalog."}
                </p>
              </div>

              {/* Notification Alerts */}
              {successMsg && (
                <div className="mb-8 flex items-center justify-between gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm font-bold text-emerald-700 dark:text-emerald-400">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    <span>{successMsg}</span>
                  </div>
                  <Link
                    href="/#products"
                    className="shrink-0 underline underline-offset-4 hover:opacity-80"
                  >
                    View in Live Catalog →
                  </Link>
                </div>
              )}

              {errorMsg && (
                <div className="mb-8 flex items-center gap-2 rounded-2xl border border-danger/30 bg-danger/10 p-4 text-sm font-bold text-danger">
                  <AlertCircle className="h-5 w-5 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Mode indicator banner when editing */}
              {mode === "edit" && (
                <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4">
                  <div className="flex items-center gap-2.5">
                    <Edit3 className="h-5 w-5 text-amber-500 shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-ink">
                        Currently Editing: <span className="text-primary">{name || "Selected Product"}</span>
                      </p>
                      <p className="text-xs text-muted">Product ID: {editingProductId}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="flex items-center gap-1 rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-bold text-ink hover:text-danger hover:border-danger transition"
                  >
                    <X className="h-4 w-4" />
                    <span>Cancel Edit</span>
                  </button>
                </div>
              )}

              {/* Grid: Form (Left) & Live Preview (Right) */}
              <div className="grid gap-10 lg:grid-cols-12 items-start">
                {/* Form Column */}
                <div className="lg:col-span-7">
                  <form
                    id="product-form-card"
                    onSubmit={handleSubmit}
                    className="rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-soft space-y-6"
                  >
                    {/* 1. Basic Info */}
                    <div>
                      <h2 className="text-xs font-bold uppercase tracking-wider text-primary mb-3">
                        1. Product Information
                      </h2>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold uppercase text-muted mb-1.5">
                            Product Name *
                          </label>
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Dell Latitude 5420 Core i7 (16GB RAM / 512GB NVMe SSD)"
                            required
                            className="w-full rounded-xl border border-border bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                          />
                        </div>

                        {/* Category Selection */}
                        <div>
                          <label className="block text-xs font-bold uppercase text-muted mb-1.5">
                            Category *
                          </label>
                          <div className="grid grid-cols-2 gap-2 mb-2">
                            <button
                              type="button"
                              onClick={() => setIsNewCategory(false)}
                              className={`rounded-xl border p-2 text-xs font-bold transition ${
                                !isNewCategory
                                  ? "border-primary bg-primary/10 text-primary"
                                  : "border-border bg-paper text-muted"
                              }`}
                            >
                              Select Existing Category
                            </button>
                            <button
                              type="button"
                              onClick={() => setIsNewCategory(true)}
                              className={`rounded-xl border p-2 text-xs font-bold transition ${
                                isNewCategory
                                  ? "border-primary bg-primary/10 text-primary"
                                  : "border-border bg-paper text-muted"
                              }`}
                            >
                              + Create New Category
                            </button>
                          </div>

                          {!isNewCategory ? (
                            <select
                              value={category}
                              onChange={(e) => setCategory(e.target.value)}
                              className="w-full rounded-xl border border-border bg-paper px-4 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
                            >
                              {categories
                                .filter((c) => c !== "All")
                                .map((cat) => (
                                  <option key={cat} value={cat}>
                                    {cat}
                                  </option>
                                ))}
                            </select>
                          ) : (
                            <input
                              type="text"
                              value={customCategory}
                              onChange={(e) => setCustomCategory(e.target.value)}
                              placeholder="e.g. Networking & Routers / Apple MacBooks"
                              className="w-full rounded-xl border border-border bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                            />
                          )}
                        </div>

                        {/* Pricing Grid */}
                        <div className="grid gap-3 sm:grid-cols-3">
                          <div>
                            <label className="block text-xs font-bold uppercase text-muted mb-1.5">
                              Sale Price *
                            </label>
                            <input
                              type="text"
                              value={price}
                              onChange={(e) => setPrice(e.target.value)}
                              placeholder="e.g. ₹21,999"
                              required
                              className="w-full rounded-xl border border-border bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold uppercase text-muted mb-1.5">
                              Original Price (Strike)
                            </label>
                            <input
                              type="text"
                              value={originalPrice}
                              onChange={(e) => setOriginalPrice(e.target.value)}
                              placeholder="e.g. ₹55,000"
                              className="w-full rounded-xl border border-border bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold uppercase text-muted mb-1.5">
                              Price Unit (Optional)
                            </label>
                            <input
                              type="text"
                              value={priceUnit}
                              onChange={(e) => setPriceUnit(e.target.value)}
                              placeholder="e.g. starting / per set"
                              className="w-full rounded-xl border border-border bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                            />
                          </div>
                        </div>

                        {/* Promotional Badge & Turnaround */}
                        <div className="grid gap-3 sm:grid-cols-3">
                          <div>
                            <label className="block text-xs font-bold uppercase text-muted mb-1.5">
                              Badge Label
                            </label>
                            <input
                              type="text"
                              value={badge}
                              onChange={(e) => setBadge(e.target.value)}
                              placeholder="e.g. Best Seller / Popular / New Arrival"
                              className="w-full rounded-xl border border-border bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold uppercase text-muted mb-1.5">
                              Turnaround Time
                            </label>
                            <input
                              type="text"
                              value={turnaround}
                              onChange={(e) => setTurnaround(e.target.value)}
                              placeholder="e.g. Ready in Stock / Done in 1 hr"
                              className="w-full rounded-xl border border-border bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold uppercase text-muted mb-1.5">
                              Warranty Period
                            </label>
                            <input
                              type="text"
                              value={warranty}
                              onChange={(e) => setWarranty(e.target.value)}
                              placeholder="e.g. 6 Months Warranty"
                              className="w-full rounded-xl border border-border bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 2. Image Upload / Change */}
                    <div className="pt-4 border-t border-border">
                      <div className="flex items-center justify-between mb-3">
                        <h2 className="text-xs font-bold uppercase tracking-wider text-primary">
                          2. Product Photo
                        </h2>
                        {mode === "edit" && existingImagePath && !imageFile && (
                          <span className="text-[0.72rem] text-muted">
                            Current image will be kept unless replaced
                          </span>
                        )}
                      </div>

                      <div className="space-y-3">
                        {/* Drag-drop file zone */}
                        <div className="relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border bg-paper p-6 text-center transition hover:border-primary/50">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="absolute inset-0 cursor-pointer opacity-0"
                          />
                          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary mb-2">
                            <Upload className="h-6 w-6" />
                          </div>
                          <p className="text-sm font-bold text-ink">
                            {imageFile
                              ? `New File Selected: ${imageFile.name}`
                              : mode === "edit"
                              ? "Click to upload a new replacement photo"
                              : "Click to browse or drop product photo"}
                          </p>
                          <p className="text-xs text-muted mt-1">
                            PNG, JPG, WEBP up to 10MB (Saved in /public/uploads/)
                          </p>
                        </div>

                        {/* Image URL fallback */}
                        <div className="pt-2">
                          <label className="block text-xs font-bold uppercase text-muted mb-1.5">
                            Or enter existing image path / URL
                          </label>
                          <input
                            type="text"
                            value={imageUrlInput}
                            onChange={(e) => {
                              setImageUrlInput(e.target.value);
                              if (e.target.value) setImageFile(null);
                            }}
                            placeholder={
                              existingImagePath
                                ? `Current: ${existingImagePath}`
                                : "e.g. /assets/laptop-business.svg"
                            }
                            className="w-full rounded-xl border border-border bg-paper px-4 py-2 text-xs text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* 3. Descriptions */}
                    <div className="pt-4 border-t border-border">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-primary mb-3">
                        3. Descriptions
                      </h2>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold uppercase text-muted mb-1.5">
                            Short Description (Card view) *
                          </label>
                          <textarea
                            rows={2}
                            value={shortDescription}
                            onChange={(e) => setShortDescription(e.target.value)}
                            placeholder="Quick 1-2 sentence overview shown directly on the card."
                            required
                            className="w-full rounded-xl border border-border bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none resize-y"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase text-muted mb-1.5">
                            Full Description (Details modal)
                          </label>
                          <textarea
                            rows={3}
                            value={fullDescription}
                            onChange={(e) => setFullDescription(e.target.value)}
                            placeholder="In-depth details, inclusions, testing procedures, or package contents."
                            className="w-full rounded-xl border border-border bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none resize-y"
                          />
                        </div>
                      </div>
                    </div>

                    {/* 4. Key Features */}
                    <div className="pt-4 border-t border-border">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-primary mb-3">
                        4. Key Features Bullet Points
                      </h2>

                      <div className="space-y-2 mb-3">
                        {features.map((feat, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-2 rounded-xl border border-border bg-paper px-3 py-2 text-xs text-ink"
                          >
                            <span className="truncate">• {feat}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveFeature(idx)}
                              className="text-muted hover:text-danger p-1"
                              aria-label="Remove feature"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newFeatureText}
                          onChange={(e) => setNewFeatureText(e.target.value)}
                          placeholder="e.g. 14-inch Full HD Anti-Glare Display"
                          className="flex-1 rounded-xl border border-border bg-paper px-3 py-2 text-xs text-ink focus:border-primary focus:outline-none"
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              handleAddFeature();
                            }
                          }}
                        />
                        <button
                          type="button"
                          onClick={handleAddFeature}
                          className="rounded-xl border border-border bg-paper px-3 py-2 text-xs font-bold text-ink transition hover:border-primary hover:text-primary"
                        >
                          + Add
                        </button>
                      </div>
                    </div>

                    {/* 5. Specifications Table */}
                    <div className="pt-4 border-t border-border">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-primary mb-3">
                        5. Specifications (Label & Value)
                      </h2>

                      <div className="space-y-2 mb-3">
                        {specs.map((spec, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-2 rounded-xl border border-border bg-paper px-3 py-2 text-xs"
                          >
                            <span className="font-bold text-muted">{spec.label}:</span>
                            <span className="font-semibold text-ink flex-1 truncate">{spec.value}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveSpec(idx)}
                              className="text-muted hover:text-danger p-1"
                              aria-label="Remove spec"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="grid gap-2 sm:grid-cols-5">
                        <input
                          type="text"
                          value={newSpecLabel}
                          onChange={(e) => setNewSpecLabel(e.target.value)}
                          placeholder="Label (e.g. Brand)"
                          className="sm:col-span-2 rounded-xl border border-border bg-paper px-3 py-2 text-xs text-ink focus:border-primary focus:outline-none"
                        />
                        <input
                          type="text"
                          value={newSpecValue}
                          onChange={(e) => setNewSpecValue(e.target.value)}
                          placeholder="Value (e.g. Lenovo ThinkPad)"
                          className="sm:col-span-2 rounded-xl border border-border bg-paper px-3 py-2 text-xs text-ink focus:border-primary focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleAddSpec}
                          className="rounded-xl border border-border bg-paper px-3 py-2 text-xs font-bold text-ink transition hover:border-primary hover:text-primary"
                        >
                          + Add
                        </button>
                      </div>
                    </div>

                    {/* Submit Action */}
                    <div className="pt-6 border-t border-border flex flex-col sm:flex-row gap-3">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary py-4 text-base font-bold text-primary-foreground shadow-lg shadow-sky-500/20 transition hover:bg-sky-500 disabled:opacity-60"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-5 w-5 animate-spin" />
                            <span>
                              {mode === "edit"
                                ? "Updating Product Details..."
                                : "Uploading & Publishing Product..."}
                            </span>
                          </>
                        ) : mode === "edit" ? (
                          <>
                            <Check className="h-5 w-5" />
                            <span>Update Product Details & Image</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-5 w-5" />
                            <span>Save & Publish Product to Store</span>
                          </>
                        )}
                      </button>

                      {mode === "edit" && (
                        <button
                          type="button"
                          onClick={cancelEdit}
                          className="rounded-2xl border border-border bg-paper px-6 py-4 text-sm font-bold text-ink hover:text-danger hover:border-danger transition"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                {/* Live Preview Column */}
                <div className="lg:col-span-5 sticky top-28 space-y-4">
                  <div className="flex items-center justify-between px-1">
                    <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted">
                      <Eye className="h-3.5 w-3.5 text-primary" /> Live Card Preview
                    </span>
                    <span className="text-[0.7rem] rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold px-2.5 py-0.5">
                      {mode === "edit" ? "Previewing Updates" : "Real-time"}
                    </span>
                  </div>

                  {/* Mock Product Card */}
                  <article className="overflow-hidden rounded-2xl border border-border bg-surface shadow-lift">
                    <div className="relative h-52 overflow-hidden bg-slate-950">
                      <img
                        src={previewImage}
                        alt={name || "Product preview"}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "/assets/laptop-business.svg";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                      <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                        <span className="rounded-full bg-slate-900/80 backdrop-blur-md px-2.5 py-0.5 text-[0.7rem] font-bold text-white border border-white/10">
                          {previewCategory}
                        </span>
                        {badge && (
                          <span className="rounded-full bg-primary px-2.5 py-0.5 text-[0.7rem] font-bold text-primary-foreground shadow-sm">
                            {badge}
                          </span>
                        )}
                      </div>

                      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[0.72rem] text-white">
                        <span className="flex items-center gap-1 rounded-md bg-black/60 backdrop-blur-md px-2 py-0.5">
                          <Clock className="h-3 w-3 text-sky-400" />
                          {turnaround.split("(")[0].trim() || "Ready in Stock"}
                        </span>
                        <span className="flex items-center gap-1 rounded-md bg-black/60 backdrop-blur-md px-2 py-0.5">
                          <Shield className="h-3 w-3 text-emerald-400" />
                          {warranty || "Shop Warranty"}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 flex flex-col gap-2">
                      <h3 className="font-display text-lg font-bold text-ink leading-snug line-clamp-2">
                        {name || "Your Product Name"}
                      </h3>

                      <p className="text-xs sm:text-sm text-muted line-clamp-2">
                        {shortDescription ||
                          "Short product description will appear here as you type."}
                      </p>

                      <div className="mt-2 space-y-1">
                        {features.slice(0, 2).map((feat, idx) => (
                          <p key={idx} className="text-[0.75rem] text-muted truncate">
                            • {feat}
                          </p>
                        ))}
                      </div>

                      <div className="mt-3 pt-3 border-t border-border flex items-end justify-between gap-3">
                        <div>
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-display text-xl font-extrabold text-primary">
                              {previewPrice}
                            </span>
                            {previewOriginalPrice && (
                              <span className="text-xs text-muted line-through">
                                {previewOriginalPrice}
                              </span>
                            )}
                          </div>
                          {priceUnit && (
                            <span className="text-[0.7rem] text-muted block">{priceUnit}</span>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5">
                          <span className="rounded-xl border border-border bg-paper px-3 py-1.5 text-xs font-bold text-ink">
                            Details
                          </span>
                          <span className="flex items-center gap-1 rounded-xl bg-[#25D366] px-3 py-1.5 text-xs font-bold text-white shadow-sm">
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>WhatsApp</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>

              {/* Catalog Management: Edit & Delete Items */}
              <div className="mt-16 pt-12 border-t border-border">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className="font-display text-2xl font-black text-ink">
                      Manage Catalog Products ({catalogProducts.length})
                    </h2>
                    <p className="text-xs sm:text-sm text-muted">
                      Click &ldquo;Edit&rdquo; on any product to update its photo, pricing, or specifications.
                    </p>
                  </div>

                  {/* Catalog search filter */}
                  <div className="relative w-full sm:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                    <input
                      type="text"
                      value={searchCatalogQuery}
                      onChange={(e) => setSearchCatalogQuery(e.target.value)}
                      placeholder="Find in catalog..."
                      className="w-full rounded-full border border-border bg-surface pl-9 pr-4 py-1.5 text-xs text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredCatalog.map((p) => {
                    const isCurrentlyEditing = editingProductId === p.id;
                    return (
                      <div
                        key={p.id}
                        className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 transition ${
                          isCurrentlyEditing
                            ? "border-amber-500 bg-amber-500/5 ring-2 ring-amber-500/20"
                            : "border-border bg-surface hover:shadow-soft"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-slate-900 border border-border">
                            <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h4 className="font-bold text-xs sm:text-sm text-ink truncate">
                              {p.name}
                            </h4>
                            <p className="text-[0.7rem] text-muted">
                              {p.category} ·{" "}
                              <span className="font-bold text-primary">{p.price}</span>
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => startEditProduct(p)}
                            className="flex items-center gap-1 rounded-lg border border-border bg-paper px-2.5 py-1.5 text-xs font-bold text-ink hover:border-primary hover:text-primary transition"
                            title="Edit this product"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(p.id, p.name)}
                            className="grid h-8 w-8 place-items-center rounded-lg border border-border text-muted hover:border-danger hover:text-danger hover:bg-danger/10 transition"
                            title="Delete this product"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </Container>
      </main>
      <Footer />
    </>
  );
}
