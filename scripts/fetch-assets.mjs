// Downloads images & videos into public/media/ with clean file names.
// Runs automatically on every Netlify build (see netlify.toml), and can be
// run locally with:  npm run fetch-assets
// Sources tried in order:
//   1. the old site (hashed file names)
//   2. this site's own previous Netlify deploy (/media/<name>) - keeps working
//      after the domain has moved to Netlify.
// Files already present in public/media (e.g. committed to git) are kept.
import { mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';

const BASE = 'https://telugucommunityhamburg.de/assets/';
const OUT = path.resolve('public/media');
// Netlify sets URL (main site address) during builds
const SELF = [...new Set([process.env.URL, process.env.SITE_FALLBACK_URL].filter(Boolean))];

const FILES = {
  // header banner & logo
  'headerbg1.png': 'headerbg1-83e0d561ccbfdcd09359938afc733241e0a14b1b30502bca83ae1ebc4773cd14.png',
  'tch-logo.ico': 'tch-62e04b918d14c98bc8447835e6009f21b30107c8f78797de1696127976b48b1a.ico',
  // home
  'slide8.jpeg': 'slide8-8b1d8eeb403a8484dd1e9c2ce6b69c29f77503bd957b5a39e27d2ba5ceedbcad.jpeg',
  'calender.jpeg': 'calender-e6593ce60b959fd1f6f27434581794571a06e2c3ae51fb7c1cd8d2ab0da60a8d.jpeg',
  'slide3.jpeg': 'slide3-5c53a02f174fc1ea3ad7de325536a53800f9426b393b6f021d5d8631b5a00c4e.jpeg',
  'Seeta.jpg': 'Seeta-ee3ace43a14b915ab2a33095f56324ad3533a56adf1154cca429d5ac5b4e6e83.jpg',
  'Mar2025.jpeg': 'Mar2025-49a165115ae5741442c41ae5d5a19aeab07c0e5eb7336ab02f9d9b4a9a435418.jpeg',
  'slide5.jpeg': 'slide5-1b4f6e00825fdbce2e4c8fa4ec6560cc9d2872714bed22e8d53e3652fc19cf1c.jpeg',
  'flyer-TTD-2025.png': 'flyer-TTD-2025-e6ebefc914ea13a4f8340a0ccdb0e692245f22b4314a6fa50defe18d1cfa641c.png',
  // videos
  'Swami-idiols.mp4': 'Swami-idiols-468dbf3507fe643db83ed02c82834054b5e5cb6165654d8980e9df8bbbeb995c.mp4',
  'slide_vedio4.mp4': 'slide_vedio4-17f2bba55cee1d05735c6858a2a69cd002da208531bb44f0d236b3b4e138bdc0.mp4',
  'slide-vedio3.mp4': 'slide-vedio3-aa57d4065f9b440f0dc9a01fd1da9ebe5d65289b2d8afd6efea45b171ea4a85a.mp4',
  'slide_vedio2.mp4': 'slide_vedio2-a1877c66fc139af65cfb26bb5e7a5190df9ce4e789fc75fc4f0fb3f59e311bb5.mp4',
  'slide6.mp4': 'slide6-3a01bf81ad6c67a6a2e2df0a9820cec2dc978f82b630d9e531160a7368d81e06.mp4',
  // gallery
  'ttd.jpeg': 'ttd-d3b943def3da118eede3b1bf206684e847f00fc1b89f4138a5ec3182bca5800d.jpeg',
  'img1.png': 'img1-7c39d656c02ebbc350a8c1d8bd5f2da2bd77987185454efb31dba7ffadd74cca.png',
  'img2.png': 'img2-ab0176c55bade2ecf2612add74a6b7a4076233ac0bea504804485aeb7a9df07a.png',
  'img3.png': 'img3-7d298886b59d5905154bd6f1d0c86be971918a7d5e7abbdffb83dcfb9572fb89.png',
  'img4.png': 'img4-3940d2daa2a4c3e874c3f968e62ca0011335c3d9debbd56d3f12cd6e049bc4b9.png',
  // events
  'TTD2024.jpeg': 'TTD2024-f6fc493ca0f377a9f9c1e4165793022fe3f9fd1bb05de431c3fafd03d89a02ef.jpeg',
  // calendar
  'year2025.png': 'year2025-ec3d725ad261951e2dec0d484ddb5688ba644d9635003c07145a1d911d0cadaf.png',
  'mar2025.jpeg': 'mar2025-1b4f6e00825fdbce2e4c8fa4ec6560cc9d2872714bed22e8d53e3652fc19cf1c.jpeg',
  'may2025.jpg': 'may2025-c2b001bedf15b74f1d416d843c97b4a6075a070d0af253a160a1287ba9c353e6.jpg',
  'jun2025.jpg': 'jun2025-d295f310e6435861046ac0a39ba66277cb81302fca1dafa055055f7812b967c4.jpg',
  'Jul2025.png': 'Jul2025-5eeec4c87d3f78baa55ace181007e4815c9432b81a7ff4ceeafd7b3c9d82285f.png',
  'Jul172025.jpg': 'Jul172025-8ae2e16a198570afab3a411b809eacd0a57564e18efdd672a6f980827482849c.jpg',
  'feb2024.jpeg': 'feb2024-48dec1218ae13ed52c1d4bbd86190610905bf8923578f2d5861191b765e02919.jpeg',
  'mar2024.jpeg': 'mar2024-31d6c4599f3336336213baaaf4fe180674492ee0da0674fd9edfd7358e2e55b9.jpeg',
  'apr2024.png': 'apr2024-c7f377e57ef80d5dc08b55fcf681ed030887c5b78390fafbabf0168b78de1617.png',
  'nov20241.png': 'nov20241-44695098a62823e0f70a0f0cf8919638276545fce26ad2be67e58084edec6cdf.png',
  'nov20242.png': 'nov20242-77f3e9941a0ac639937fb9387cf89ff0ec5287ec954115fdaed1b7c7eafe7d98.png',
  'mar2023.png': 'mar2023-69e876600ba4aacc6e33ed2462bb87f666a0bc1bcdae77e33b4de1e3c6a88c05.png',
  'oct2023.png': 'oct2023-e9b7f7da81f99aa2ab2e7a24a51609f3fb59c160a961cffd6e58b446b4a44359.png',
  'oct2022.png': 'oct2022-5e50f8793dfc0a66d1170f542b6fdee3883a1d2bd11e3fbca90effd9938a45e6.png',
  'oct2021.png': 'oct2021-803c15437bb14d39534e0591cc6da976db9ba6c2ed9b3b343eb700c1bc8aab22.png',
  'oct2020.png': 'oct2020-143afcbd72bb5dd35152358106b2464dd19c99327c15b51b7bab726ed9b73132.png',
  // leadership
  'president.jpeg': 'president-9c965d6db6c57cbc03b57e0c0ecc9e196dca5f8b6da667c8d56a49fde45080f8.jpeg',
  'vp.jpeg': 'vp-5a8082b8d8d14971968a3bf108ff54ec99cb23d63bb97dedc4fc74e35c53a56f.jpeg',
  'gs.jpeg': 'gs-399da814445bf6850bc99f0ce64b3f769bafc2232e5321b82b2770e343c26dba.jpeg',
  'js.jpeg': 'js-d9eb53d9eea03b4ca81f32d60b8b4fefee385a8fb89a677d3e2ae71643ce4b2c.jpeg',
  'finance.jpeg': 'finance-e7e51d2293292c2c98312066e2f7b58845605b42c53b6cb67ab59f097fd6d380.jpeg',
  'afc.jpeg': 'afc-01eb2a822b031106bc63a94f1c0bb84194a2caaca4f966ec8724e654fff55a3d.jpeg',
  'c-co.jpeg': 'c-co-060a0206d0fcfe1f5c4a8cd780fb209efe6f171005bf4189a273f6fa86240388.jpeg',
  'pro.jpeg': 'pro-11415991a0a138e666d2669eade9997289581be6d302a4e4e38c090fba2db586.jpeg',
  'sport.jpeg': 'sport-88f12e2255b49f0df2a22c5b22bba514f91e72bd135ce07cecc78950a3c18732.jpeg',
  // temple
  'temple4.png': 'temple4-325a3a1c3ba9d5f23e1e6b5544e9f5d7f8ea9cc1f33094e6eab677da6b51f9aa.png',
};

await mkdir(OUT, { recursive: true });
let ok = 0, skipped = 0, failed = 0;

for (const [local, remote] of Object.entries(FILES)) {
  const dest = path.join(OUT, local);
  try { await access(dest); skipped++; console.log(`skip  ${local} (exists)`); continue; } catch {}
  const sources = [BASE + remote, ...SELF.map((u) => `${u}/media/${local}`)];
  let done = false, lastErr = '';
  for (const url of sources) {
    try {
      const res = await fetch(url);
      const type = res.headers.get('content-type') || '';
      if (!res.ok || type.includes('text/html')) throw new Error(`HTTP ${res.status} ${type}`);
      await writeFile(dest, Buffer.from(await res.arrayBuffer()));
      ok++; done = true; console.log(`ok    ${local}  <- ${new URL(url).host}`);
      break;
    } catch (e) { lastErr = e.message; }
  }
  if (!done) { failed++; console.warn(`FAIL  ${local}: ${lastErr}`); }
}
console.log(`\nDone: ${ok} downloaded, ${skipped} skipped, ${failed} failed.`);
