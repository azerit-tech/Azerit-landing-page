// A post's two pictures, from one square illustration on white (or already cut
// out; how to draw one: src/blog/art.ts):
//   src/blog/art/<slug>.webp     the scene alone, for the lists (kept if there)
//   public/blog/art/<slug>.jpg   the scene on the site's sky and sage, 1200x675,
//                                for the article, share previews and Google
// Run: node scripts/post-picture.mjs <slug>=<picture.png> [<slug>=<picture>...]
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const jobs = process.argv.slice(2).map((a) => a.split("="));

async function draw(names) {
  const canvas = (width, height) => Object.assign(document.createElement("canvas"), { width, height });
  const blob = (c, type, q) => new Promise((r) => c.toBlob(r, type, q));
  for (const name of names) {
    const img = new Image();
    img.src = `/in/${name}`;
    await img.decode();
    const [w, h] = [img.naturalWidth, img.naturalHeight];
    const cut = canvas(w, h);
    const ctx = cut.getContext("2d");
    ctx.drawImage(img, 0, 0);
    const data = ctx.getImageData(0, 0, w, h);
    const p = data.data;
    const white = (k, min, spread) => {
      const rgb = [p[4 * k], p[4 * k + 1], p[4 * k + 2]];
      return p[4 * k + 3] < 8 || (Math.min(...rgb) >= min && Math.max(...rgb) - Math.min(...rgb) < spread);
    };
    const around = (k) => [k % w && k - 1, k % w < w - 1 && k + 1, k - w, k + w].filter((n) => n > 0 && n < w * h);
    const seen = new Uint8Array(w * h);
    const fill = (from, ok) => {
      const todo = [...from];
      const filled = [];
      while (todo.length) {
        const k = todo.pop();
        if (seen[k] || !ok(k)) continue;
        seen[k] = 1;
        filled.push(k);
        todo.push(...around(k));
      }
      return filled;
    };
    // the white (or nothing) around the scene goes, then the pockets of plain
    // background it encloses; a white robot or a sheet of paper, shaded, stays
    const edge = [];
    for (let x = 0; x < w; x++) edge.push(x, (h - 1) * w + x);
    for (let y = 0; y < h; y++) edge.push(y * w, y * w + w - 1);
    fill(edge, (k) => white(k, 236, 14));
    const kept = [];
    for (let k = 0; k < w * h; k++) {
      if (seen[k] || !white(k, 246, 6)) continue;
      const pocket = fill([k], (n) => white(n, 238, 10));
      if (pocket.length < 250) kept.push(...pocket);
    }
    for (const k of kept) seen[k] = 0;
    // and two pixels of outline, half white
    for (let i = 0; i < 2; i++) {
      const rim = [];
      for (let k = 0; k < w * h; k++) if (!seen[k] && around(k).some((n) => seen[n])) rim.push(k);
      for (const k of rim) seen[k] = 1;
    }
    let [x0, y0, x1, y1] = [w, h, 0, 0];
    for (let k = 0; k < w * h; k++) {
      if (seen[k]) {
        p[4 * k + 3] = 0;
        continue;
      }
      const [x, y] = [k % w, Math.floor(k / w)];
      [x0, y0, x1, y1] = [Math.min(x0, x), Math.min(y0, y), Math.max(x1, x), Math.max(y1, y)];
    }
    ctx.putImageData(data, 0, 0);
    const [sw, sh] = [x1 - x0 + 1, y1 - y0 + 1];
    const put = (c, width, height) => {
      const z = Math.min(width / sw, height / sh);
      const to = c.getContext("2d");
      to.imageSmoothingQuality = "high";
      to.drawImage(cut, x0, y0, sw, sh, (c.width - sw * z) / 2, (c.height - sh * z) / 2, sw * z, sh * z);
    };

    const square = canvas(480, 480);
    put(square, 472, 472);

    // the flat stage's colours (styles.css: --sky-rgb at half, --hero-tint) and
    // the figures' drop shadow
    const wide = canvas(1200, 675);
    const on = wide.getContext("2d");
    const sky = on.createLinearGradient(0, 0, 0, 675);
    sky.addColorStop(0, "rgb(242, 229, 229)");
    sky.addColorStop(1, "rgb(212, 224, 192)");
    on.fillStyle = sky;
    on.fillRect(0, 0, 1200, 675);
    Object.assign(on, { shadowColor: "rgba(31, 35, 40, 0.16)", shadowBlur: 30, shadowOffsetY: 22 });
    put(wide, 1000, 585);

    await fetch(`/out/${name}.webp`, { method: "POST", body: await blob(square, "image/webp", 0.9) });
    await fetch(`/out/${name}.jpg`, { method: "POST", body: await blob(wide, "image/jpeg", 0.86) });
  }
  await fetch("/done", { method: "POST" });
}

let chrome;
const server = createServer(async (req, res) => {
  const [, dir, name] = req.url.split("/");
  if (dir === "in") return res.end(readFileSync(jobs.find(([slug]) => slug === name)[1]));
  if (dir === "out") {
    const body = Buffer.concat(await Array.fromAsync(req));
    const file = name.endsWith(".jpg") ? `public/blog/art/${name}` : `src/blog/art/${name}`;
    if (name.endsWith(".jpg") || !existsSync(file)) writeFileSync(file, body);
    return res.end();
  }
  if (dir === "done") {
    res.end();
    chrome.kill();
    return server.close();
  }
  res.setHeader("content-type", "text/html");
  res.end(`<script type="module">(${draw})(${JSON.stringify(jobs.map(([slug]) => slug))})</script>`);
});
server.listen(0, "127.0.0.1", () => {
  const profile = mkdtempSync(join(tmpdir(), "post-picture-"));
  const url = `http://127.0.0.1:${server.address().port}/`;
  chrome = spawn(CHROME, ["--headless=new", `--user-data-dir=${profile}`, url], { stdio: "ignore" });
});
