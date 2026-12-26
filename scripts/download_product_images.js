/**
 * Download product images for GS IT SOLUTIONS website
 * Uses Unsplash Source (free, no API key needed)
 */

const https = require("https");
const http = require("http");
const fs = require("fs");
const path = require("path");

const outDir = path.join(__dirname, "../public/assets/products");
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// Curated Unsplash image IDs for each product category
const images = [
  {
    name: "laptop-refurbished.jpg",
    url: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&q=80&auto=format",
    desc: "Refurbished Business Laptops"
  },
  {
    name: "gaming-pc.jpg",
    url: "https://images.unsplash.com/photo-1603732551658-5fabbafa84eb?w=800&q=80&auto=format",
    desc: "Custom Gaming PC"
  },
  {
    name: "motherboard-repair.jpg",
    url: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80&auto=format",
    desc: "Motherboard Chip-Level Repair"
  },
  {
    name: "laptop-screen.jpg",
    url: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80&auto=format",
    desc: "Laptop Screen Replacement"
  },
  {
    name: "ssd-ram.jpg",
    url: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800&q=80&auto=format",
    desc: "SSD & RAM Upgrade"
  },
  {
    name: "cctv-camera.jpg",
    url: "https://images.unsplash.com/photo-1557597774-9d475d5a933e?w=800&q=80&auto=format",
    desc: "CCTV Surveillance System"
  },
  {
    name: "laptop-battery.jpg",
    url: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&q=80&auto=format",
    desc: "Battery & Adapter Replacement"
  },
  {
    name: "data-recovery.jpg",
    url: "https://images.unsplash.com/photo-1562408590-e32931084e23?w=800&q=80&auto=format",
    desc: "Data Recovery Service"
  },
  {
    name: "amc-service.jpg",
    url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80&auto=format",
    desc: "IT AMC Service"
  },
  {
    name: "accessories.jpg",
    url: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80&auto=format",
    desc: "PC Accessories & Peripherals"
  },
  {
    name: "shop-front.jpg",
    url: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&q=80&auto=format",
    desc: "Shop Front / About"
  },
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    const proto = url.startsWith("https") ? https : http;

    function get(u, redirects = 0) {
      if (redirects > 5) return reject(new Error("Too many redirects"));
      proto.get(u, (res) => {
        if (res.statusCode === 301 || res.statusCode === 302) {
          return get(res.headers.location, redirects + 1);
        }
        if (res.statusCode !== 200) {
          file.close();
          return reject(new Error(`HTTP ${res.statusCode} for ${u}`));
        }
        res.pipe(file);
        file.on("finish", () => { file.close(); resolve(); });
      }).on("error", (err) => { fs.unlink(dest, () => {}); reject(err); });
    }
    get(url);
  });
}

async function main() {
  console.log("📸 Downloading product images...\n");
  for (const img of images) {
    const dest = path.join(outDir, img.name);
    try {
      process.stdout.write(`  ↓ ${img.desc}... `);
      await download(img.url, dest);
      console.log("✓");
    } catch (e) {
      console.log(`✗ ${e.message}`);
    }
  }
  console.log("\n✅ Done! Images saved to public/assets/products/");
}

main();
