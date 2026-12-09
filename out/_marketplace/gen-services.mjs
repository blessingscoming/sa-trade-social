import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url'; import { execFileSync } from 'child_process';
const chrome = process.argv[2];
const S = 'C:/Users/acewu/Desktop/SRARTER';
const brands = Object.fromEntries(JSON.parse(fs.readFileSync(S + '/_BRAND/brands.json', 'utf8')).brands.map(b => [b.domain, b]));
const svc = JSON.parse(fs.readFileSync('services.json', 'utf8'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const root = path.join(S, '_SOCIAL', 'out', '_services'); let n = 0;
for (const [d, list] of Object.entries(svc)) {
  const b = brands[d]; if (!b || !list.length) continue;
  const dir = path.join(root, d); fs.mkdirSync(dir, { recursive: true });
  for (const s of list) {
    const slug = (s.slug || s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
    const png = path.join(dir, slug + '.png'); if (fs.existsSync(png)) { n++; continue; }
    const fs1 = s.name.length > 34 ? 76 : s.name.length > 22 ? 92 : 112;
    const html = `<html><body style="margin:0;width:1200px;height:1200px;background:${b.ink};font-family:Segoe UI,Arial,sans-serif;color:#fff;overflow:hidden;position:relative">
<div style="position:absolute;right:-180px;top:-180px;width:620px;height:620px;border-radius:50%;background:${b.accent};opacity:.16"></div>
<div style="position:absolute;right:60px;top:300px;width:220px;height:220px;border-radius:50%;border:16px solid ${b.signal};opacity:.5"></div>
<div style="padding:80px 84px">
<div style="font-size:36px;letter-spacing:5px;color:${b.signal};font-weight:700;text-transform:uppercase">${esc(b.brand)}</div>
<div style="font-size:30px;color:#c9d6dc;margin-top:10px">${esc(s.group || b.trade)}</div>
<div style="font-size:${fs1}px;font-weight:800;line-height:1.05;margin-top:150px;max-width:980px">${esc(s.name)}</div>
<div style="width:140px;height:12px;background:${b.accent};margin:44px 0"></div>
<div style="font-size:36px;line-height:1.35;color:#e6eef1;max-width:1000px;max-height:200px;overflow:hidden">${esc(s.priceBand || '')}</div>
<div style="font-size:40px;font-weight:700;color:${b.signal};margin-top:36px">Gauteng &amp; Western Cape</div>
</div>
<div style="position:absolute;left:0;right:0;bottom:0;background:${b.accent};color:${b.ink};padding:32px 84px;font-weight:800"><div style="font-size:44px">Call or WhatsApp +27 81 285 7634</div><div style="font-size:30px;font-weight:600;margin-top:4px">${d}</div></div>
</body></html>`;
    const h = path.join(dir, slug + '.html'); fs.writeFileSync(h, html);
    try { execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1200,1200', '--screenshot=' + png, pathToFileURL(h).href], { stdio: 'ignore', timeout: 60000 }); n++; } catch (e) { console.log('FAIL', d, slug); }
    fs.unlinkSync(h);
  }
  console.log(d, list.length);
}
console.log('done', n);
