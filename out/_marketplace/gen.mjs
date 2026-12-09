import path from 'path';import { pathToFileURL } from 'url';
import { writeFileSync } from 'fs';
import { execFileSync } from 'child_process';
const chrome = process.argv[2];
const items = [
 {id:'water-tank-5250', bg:'#0b2a3a', ac:'#35d0c0', brand:'SA Water Solutions', t:'5250L Vertical Water Tank', s:['JoJo 5250 litre, UV-stabilised','Brand new','Delivery across Gauteng','Installation available'], icon:'<rect x="150" y="60" width="200" height="300" rx="28" fill="none" stroke="AC" stroke-width="14"/><path d="M150 130h200M150 210h200M150 290h200" stroke="AC" stroke-width="8" opacity=".5"/><rect x="215" y="30" width="70" height="34" rx="8" fill="AC"/>'},
 {id:'pool-pump-075', bg:'#06283d', ac:'#3ec5ff', brand:'SA Pool Pros', t:'0.75kW Swimming Pool Pump', s:['Quality Swimflo 2, 0.75kW','For home swimming pools','Brand new, boxed','Fitting available in Gauteng'], icon:'<circle cx="210" cy="210" r="120" fill="none" stroke="AC" stroke-width="14"/><circle cx="210" cy="210" r="40" fill="AC"/><rect x="320" y="170" width="130" height="80" rx="12" fill="none" stroke="AC" stroke-width="14"/><path d="M210 90V30h90" fill="none" stroke="AC" stroke-width="14"/>'},
 {id:'alu-window-1212', bg:'#1c2430', ac:'#f2b84b', brand:'SA Aluminium & Glass', t:'Aluminium Top-Hung Window 1200 x 1200', s:['PT1212, 1200mm x 1200mm','Powder-coated frame, clear glass','Brand new','Fitting available in Gauteng'], icon:'<rect x="90" y="50" width="320" height="320" fill="none" stroke="AC" stroke-width="14"/><path d="M250 50v320M90 210h320" stroke="AC" stroke-width="10"/><path d="M120 180l60-90M290 340l80-110" stroke="AC" stroke-width="6" opacity=".5"/>'},
];
for (const it of items) {
 const html = `<html><body style="margin:0;width:1200px;height:1200px;background:${it.bg};font-family:Segoe UI,Arial,sans-serif;color:#fff;overflow:hidden">
 <div style="padding:70px 80px">
 <div style="font-size:34px;letter-spacing:4px;color:${it.ac};font-weight:700;text-transform:uppercase">${it.brand}</div>
 <svg width="500" height="400" viewBox="0 0 500 400" style="display:block;margin:50px auto 30px">${it.icon.replaceAll('AC', it.ac)}</svg>
 <div style="font-size:72px;font-weight:800;line-height:1.08">${it.t}</div>
 <ul style="font-size:38px;line-height:1.5;padding-left:44px;margin:34px 0 0;color:#dfe9ee">${it.s.map(x=>`<li>${x}</li>`).join('')}</ul>
 </div>
 <div style="position:absolute;left:0;right:0;bottom:0;background:${it.ac};color:#0b1a22;font-size:44px;font-weight:800;padding:34px 80px">Call or WhatsApp +27 81 285 7634</div>
 </body></html>`;
 writeFileSync(it.id + '.html', html);
 execFileSync(chrome, ['--headless=new','--disable-gpu','--hide-scrollbars','--window-size=1200,1200','--screenshot='+path.join(process.cwd(), it.id+'.png'), pathToFileURL(path.join(process.cwd(), it.id+'.html')).href], {stdio:'ignore'});
 console.log('ok', it.id);
}
