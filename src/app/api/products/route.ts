import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { blobEnabled, readCatalog, writeCatalog, saveImage } from "@/lib/storage";
import type { Product, ShopData } from "@/lib/shopData";
import { checkRequestAuth } from "@/lib/adminAuth";

export const runtime = "nodejs";

const DATA_FILE_PATH = path.join(process.cwd(), "data", "data.json");
const UPLOAD_DIR_PATH = path.join(process.cwd(), "public", "uploads");

// Helper to read data.json
async function readData(): Promise<ShopData> {
  if (blobEnabled()) {
    const saved = await readCatalog();
    if (saved) return saved;
  }
  const fileContent = await fs.readFile(DATA_FILE_PATH, "utf-8");
  return JSON.parse(fileContent) as ShopData;
}

// Helper to write data.json
async function writeData(data: ShopData): Promise<void> {
  if (blobEnabled()) return writeCatalog(data);
  await fs.writeFile(DATA_FILE_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await readData();
    return NextResponse.json({
      ok: true,
      products: data.products,
      categories: data.categories,
    });
  } catch (error) {
    console.error("Failed to read products:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to read products" },
      { status: 500 }
    );
  }
}

// CREATE new product (Protected: Owner & Approved Staff)
export async function POST(req: Request) {
  // Authorization Check
  const auth = checkRequestAuth(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { ok: false, error: "Access denied. Only the owner or approved employees can add products." },
      { status: 401 }
    );
  }

  try {
    const contentType = req.headers.get("content-type") || "";
    let productData: Partial<Product> = {};
    let imagePath = "";

    // Handle Multipart Form Data (file upload)
    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();

      const imageFile = formData.get("imageFile") as File | null;
      const imageUrl = formData.get("imageUrl") as string | null;

      // Handle Image File Upload
      if (imageFile && imageFile.size > 0 && typeof imageFile.arrayBuffer === "function") {
        const bytes = await imageFile.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const ext = path.extname(imageFile.name) || ".jpg";
        const cleanName = path
          .basename(imageFile.name, ext)
          .replace(/[^a-zA-Z0-9_-]/g, "_")
          .toLowerCase();
        const fileName = `prod_${Date.now()}_${cleanName}${ext}`;

        if (blobEnabled()) {
          imagePath = await saveImage(fileName, buffer, imageFile.type);
        } else {
          await fs.mkdir(UPLOAD_DIR_PATH, { recursive: true });
          await fs.writeFile(path.join(UPLOAD_DIR_PATH, fileName), buffer);
          imagePath = `/uploads/${fileName}`;
        }
      } else if (imageUrl && imageUrl.trim()) {
        imagePath = imageUrl.trim();
      }

      const name = formData.get("name") as string;
      const category = formData.get("category") as string;
      const price = formData.get("price") as string;
      const originalPrice = formData.get("originalPrice") as string | null;
      const priceUnit = formData.get("priceUnit") as string | null;
      const badge = formData.get("badge") as string | null;
      const shortDescription = formData.get("shortDescription") as string;
      const fullDescription = formData.get("fullDescription") as string;
      const turnaround = formData.get("turnaround") as string;
      const warranty = formData.get("warranty") as string;
      const whatsappMessage = formData.get("whatsappMessage") as string | null;

      let features: string[] = [];
      const featuresRaw = formData.get("features") as string | null;
      if (featuresRaw) {
        try {
          features = JSON.parse(featuresRaw);
        } catch {
          features = featuresRaw.split("\n").map((f) => f.trim()).filter(Boolean);
        }
      }

      let specs: { label: string; value: string }[] = [];
      const specsRaw = formData.get("specs") as string | null;
      if (specsRaw) {
        try {
          specs = JSON.parse(specsRaw);
        } catch {
          // Ignore parse error
        }
      }

      productData = {
        name,
        category,
        price,
        originalPrice: originalPrice || undefined,
        priceUnit: priceUnit || undefined,
        badge: badge || undefined,
        shortDescription,
        fullDescription,
        turnaround: turnaround || "Ready in Stock",
        warranty: warranty || "Shop Warranty Included",
        whatsappMessage: whatsappMessage || undefined,
        features,
        specs,
        image: imagePath || "/assets/laptop-business.svg",
      };
    } else {
      const json = await req.json();
      productData = json;
    }

    if (!productData.name || !productData.price || !productData.shortDescription) {
      return NextResponse.json(
        { ok: false, error: "Product name, price, and short description are required." },
        { status: 400 }
      );
    }

    const currentData = await readData();

    const slug = productData.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const uniqueId = `${slug}-${Date.now().toString().slice(-4)}`;

    const newProduct: Product = {
      id: uniqueId,
      name: productData.name.trim(),
      category: productData.category?.trim() || "All",
      price: productData.price.trim().startsWith("₹") ? productData.price.trim() : `₹${productData.price.trim()}`,
      originalPrice: productData.originalPrice?.trim()
        ? productData.originalPrice.trim().startsWith("₹")
          ? productData.originalPrice.trim()
          : `₹${productData.originalPrice.trim()}`
        : undefined,
      priceUnit: productData.priceUnit?.trim() || undefined,
      badge: productData.badge?.trim() || undefined,
      image: productData.image?.trim() || "/assets/laptop-business.svg",
      shortDescription: productData.shortDescription.trim(),
      fullDescription: productData.fullDescription?.trim() || productData.shortDescription.trim(),
      features: (productData.features && productData.features.length > 0)
        ? productData.features.map((f) => f.trim()).filter(Boolean)
        : ["Grade-A Quality Inspected", "Full Functional Testing Passed", "Includes Warranty"],
      specs: (productData.specs && productData.specs.length > 0)
        ? productData.specs
        : [
            { label: "Category", value: productData.category?.trim() || "IT Hardware" },
            { label: "Warranty", value: productData.warranty?.trim() || "Shop Warranty" },
          ],
      turnaround: productData.turnaround?.trim() || "Ready in Stock (Same-Day in Ahmedabad)",
      warranty: productData.warranty?.trim() || "Shop Warranty Included",
      whatsappMessage:
        productData.whatsappMessage?.trim() ||
        `Hello GS IT Solutions, I am interested in purchasing: ${productData.name} (${productData.price}). Please share more details and availability.`,
    };

    currentData.products = [newProduct, ...currentData.products];

    if (newProduct.category && !currentData.categories.includes(newProduct.category)) {
      currentData.categories.push(newProduct.category);
    }

    await writeData(currentData);

    return NextResponse.json({
      ok: true,
      message: "Product added successfully!",
      product: newProduct,
    });
  } catch (error) {
    console.error("Failed to add product:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to save product to catalog." },
      { status: 500 }
    );
  }
}

// UPDATE existing product (Protected: Owner & Approved Staff)
export async function PUT(req: Request) {
  // Authorization Check
  const auth = checkRequestAuth(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { ok: false, error: "Access denied. Only the owner or approved employees can update products." },
      { status: 401 }
    );
  }

  try {
    const contentType = req.headers.get("content-type") || "";
    let id = "";
    let productData: Partial<Product> = {};
    let newImagePath = "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      id = (formData.get("id") as string) || "";

      const imageFile = formData.get("imageFile") as File | null;
      const imageUrl = formData.get("imageUrl") as string | null;

      // Handle new image upload if attached
      if (imageFile && imageFile.size > 0 && typeof imageFile.arrayBuffer === "function") {
        const bytes = await imageFile.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const ext = path.extname(imageFile.name) || ".jpg";
        const cleanName = path
          .basename(imageFile.name, ext)
          .replace(/[^a-zA-Z0-9_-]/g, "_")
          .toLowerCase();
        const fileName = `prod_${Date.now()}_${cleanName}${ext}`;

        if (blobEnabled()) {
          newImagePath = await saveImage(fileName, buffer, imageFile.type);
        } else {
          await fs.mkdir(UPLOAD_DIR_PATH, { recursive: true });
          await fs.writeFile(path.join(UPLOAD_DIR_PATH, fileName), buffer);
          newImagePath = `/uploads/${fileName}`;
        }
      } else if (imageUrl && imageUrl.trim()) {
        newImagePath = imageUrl.trim();
      }

      const name = formData.get("name") as string;
      const category = formData.get("category") as string;
      const price = formData.get("price") as string;
      const originalPrice = formData.get("originalPrice") as string | null;
      const priceUnit = formData.get("priceUnit") as string | null;
      const badge = formData.get("badge") as string | null;
      const shortDescription = formData.get("shortDescription") as string;
      const fullDescription = formData.get("fullDescription") as string;
      const turnaround = formData.get("turnaround") as string;
      const warranty = formData.get("warranty") as string;
      const whatsappMessage = formData.get("whatsappMessage") as string | null;

      let features: string[] = [];
      const featuresRaw = formData.get("features") as string | null;
      if (featuresRaw) {
        try {
          features = JSON.parse(featuresRaw);
        } catch {
          features = featuresRaw.split("\n").map((f) => f.trim()).filter(Boolean);
        }
      }

      let specs: { label: string; value: string }[] = [];
      const specsRaw = formData.get("specs") as string | null;
      if (specsRaw) {
        try {
          specs = JSON.parse(specsRaw);
        } catch {}
      }

      productData = {
        name,
        category,
        price,
        originalPrice: originalPrice || undefined,
        priceUnit: priceUnit || undefined,
        badge: badge || undefined,
        shortDescription,
        fullDescription,
        turnaround,
        warranty,
        whatsappMessage: whatsappMessage || undefined,
        features,
        specs,
      };
    } else {
      const json = await req.json();
      id = json.id;
      productData = json;
      if (json.image) newImagePath = json.image;
    }

    if (!id) {
      return NextResponse.json({ ok: false, error: "Product ID is required for editing." }, { status: 400 });
    }

    const currentData = await readData();
    const index = currentData.products.findIndex((p) => p.id === id);

    if (index === -1) {
      return NextResponse.json({ ok: false, error: "Product not found." }, { status: 404 });
    }

    const existing = currentData.products[index];

    // Merge updates, keeping existing image if no new image was uploaded
    const updatedProduct: Product = {
      ...existing,
      name: productData.name ? productData.name.trim() : existing.name,
      category: productData.category ? productData.category.trim() : existing.category,
      price: productData.price
        ? productData.price.trim().startsWith("₹")
          ? productData.price.trim()
          : `₹${productData.price.trim()}`
        : existing.price,
      originalPrice: productData.originalPrice?.trim()
        ? productData.originalPrice.trim().startsWith("₹")
          ? productData.originalPrice.trim()
          : `₹${productData.originalPrice.trim()}`
        : undefined,
      priceUnit: productData.priceUnit?.trim() || undefined,
      badge: productData.badge?.trim() || undefined,
      image: newImagePath || existing.image,
      shortDescription: productData.shortDescription ? productData.shortDescription.trim() : existing.shortDescription,
      fullDescription: productData.fullDescription ? productData.fullDescription.trim() : existing.fullDescription,
      turnaround: productData.turnaround ? productData.turnaround.trim() : existing.turnaround,
      warranty: productData.warranty ? productData.warranty.trim() : existing.warranty,
      whatsappMessage: productData.whatsappMessage ? productData.whatsappMessage.trim() : existing.whatsappMessage,
      features: (productData.features && productData.features.length > 0) ? productData.features : existing.features,
      specs: (productData.specs && productData.specs.length > 0) ? productData.specs : existing.specs,
    };

    currentData.products[index] = updatedProduct;

    // Check if category needs to be registered
    if (updatedProduct.category && !currentData.categories.includes(updatedProduct.category)) {
      currentData.categories.push(updatedProduct.category);
    }

    await writeData(currentData);

    return NextResponse.json({
      ok: true,
      message: `"${updatedProduct.name}" has been updated successfully!`,
      product: updatedProduct,
    });
  } catch (error) {
    console.error("Failed to update product:", error);
    return NextResponse.json({ ok: false, error: "Failed to update product." }, { status: 500 });
  }
}

// DELETE product (Protected: Owner & Approved Staff)
export async function DELETE(req: Request) {
  // Authorization Check
  const auth = checkRequestAuth(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { ok: false, error: "Access denied. Only the owner or approved employees can delete products." },
      { status: 401 }
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ ok: false, error: "Product ID is required." }, { status: 400 });
    }

    const currentData = await readData();
    const initialLength = currentData.products.length;
    currentData.products = currentData.products.filter((p) => p.id !== id);

    if (currentData.products.length === initialLength) {
      return NextResponse.json({ ok: false, error: "Product not found." }, { status: 404 });
    }

    await writeData(currentData);
    return NextResponse.json({ ok: true, message: "Product deleted successfully." });
  } catch (error) {
    console.error("Failed to delete product:", error);
    return NextResponse.json({ ok: false, error: "Failed to delete product." }, { status: 500 });
  }
}
