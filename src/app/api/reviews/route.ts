import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "data.json");

export async function GET() {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const data = JSON.parse(raw);
    return NextResponse.json({
      testimonials: data.testimonials ?? [],
      rating: data.shop?.rating ?? 4.9,
      reviewCount: data.shop?.reviewCount ?? 0,
    });
  } catch {
    return NextResponse.json({ error: "Failed to load reviews" }, { status: 500 });
  }
}
