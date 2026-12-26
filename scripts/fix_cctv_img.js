const https = require("https");
const fs = require("fs");

const dest = "public/assets/products/cctv-camera.jpg";
// Working Unsplash image of a security camera
const url = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&auto=format";

const file = fs.createWriteStream(dest);
function get(u, redirects) {
  if (redirects > 5) { console.log("Too many redirects"); return; }
  https.get(u, (res) => {
    if (res.statusCode === 301 || res.statusCode === 302) {
      return get(res.headers.location, redirects + 1);
    }
    if (res.statusCode !== 200) { console.log("HTTP " + res.statusCode); return; }
    res.pipe(file);
    file.on("finish", () => { file.close(); console.log("Done: cctv-camera.jpg"); });
  }).on("error", (e) => console.log("Error: " + e.message));
}
get(url, 0);
