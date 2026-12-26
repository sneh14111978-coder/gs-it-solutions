import { list, put } from "@vercel/blob";
import type { ShopData } from "@/lib/shopData";

// Vercel cannot write to project files, so the live site saves to Vercel Blob.
// Without a Blob store (local development) data/data.json is used instead.
export function blobEnabled() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
}

const PREFIX = "catalog/";

export async function readCatalog(): Promise<ShopData | null> {
  const { blobs } = await list({ prefix: PREFIX });
  // File names start with a timestamp, so the last one is the newest.
  const latest = blobs.sort((a, b) => a.pathname.localeCompare(b.pathname)).at(-1);
  if (!latest) return null;
  const res = await fetch(latest.url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Catalog read failed: ${res.status}`);
  return (await res.json()) as ShopData;
}

// Each save is a new file, which avoids stale cached copies and keeps a history.
export async function writeCatalog(data: ShopData): Promise<void> {
  await put(`${PREFIX}${Date.now()}.json`, JSON.stringify(data), {
    access: "public",
    contentType: "application/json",
  });
}

export async function saveImage(name: string, body: Buffer, contentType: string): Promise<string> {
  const { url } = await put(`uploads/${name}`, body, { access: "public", contentType: contentType || undefined });
  return url;
}
