// Offline-läget i den publicerade kopian. publicera_slakt.py fyller i listorna och skriver filen som sw.js.
// Appen, datan och biblioteken sparas i webbläsaren (fortfarande krypterade). Bilder sparas inte: utan nät visas en platshållare.
const FILER = {
"index.html?v=202701012021": "",
"app.enc?v=202701012021": "ab78d94a110f4482b3dfc4c1f7252265d15c297362620d8bcbab2c1210079817",
"data/000.enc?h=c1c1a7a552d2": "c1c1a7a552d25dc3f082af466c329f0253c049061a559bb9c2b168636b7bbb17",
"data/001.enc?h=b0298d2aad19": "b0298d2aad19e87f8475ac1ee4d09f6f1f0c9c6defa85e7afea0fac73aab2da8",
"data/002.enc?h=5bd4ebaade5b": "5bd4ebaade5bbc2c7091d05eb71ab4df46fc70c20406b4b15072e7a05af14b41",
"data/003.enc?h=9ece7f3dc774": "9ece7f3dc7745cc3356c4a2f36386c5f2fedf2b9b9df58b919f665b7f596cb33",
"data/004.enc?h=07c2457b7361": "07c2457b73616c06df462269642e8172eb06f11453f8d1f173cd587ee13453b6",
"data/005.enc?h=f7107fdefb81": "f7107fdefb813208ee8e952d13c4f2c185dd0beabacf61b6debfd0b46fe5bfe9",
"data/006.enc?h=f29e61ce49b7": "f29e61ce49b7aaa98549cd3354aaaf3bd364024cd686d46391574122d07d8ec4",
"data/007.enc?h=7ea89883e252": "7ea89883e252ccb7a1a54a6702289335d61053c1610bef74e1fb85488be43896",
"data/008.enc?h=2e56d8a20585": "2e56d8a205855c075751a6d567c353170cbe716dd04d87476b6c36463d8a043e",
"data/009.enc?h=e6152d1bbf8f": "e6152d1bbf8f46db4dc8b97ba234b994748a5452e59e5b1b29e8ef08b680f046",
"data/010.enc?h=803ab1335b60": "803ab1335b6067f33525c0dcec0e2ba267acf6bb90bfef6507083f73217f14bd",
"data/011.enc?h=7f4a782e6e2b": "7f4a782e6e2b0c808cef37b1a22a0e754934da2eccbc613724c8a5d25173f861",
"data/012.enc?h=b4cd787a9562": "b4cd787a95623dd05c644fc11e4377f28a49578da21ae0ed3957b2f67c5ee7fd",
"data/013.enc?h=e01850e8cae8": "e01850e8cae8552faac033fa4e05eb4d40c153b7c4201fa0175593ab6401308e",
"data/014.enc?h=100b1522ea27": "100b1522ea272ccd7fcbe2d7654076678ab377a0e9b48717f6b0e2f5e61ac604",
"data/015.enc?h=cd2a31931a43": "cd2a31931a43494ce97477ee82538f17a96f37a72fcb27e3486ae254169c2bf5",
"data/016.enc?h=c1fd68c91ab9": "c1fd68c91ab9803998552e1e50eb09022de94c1298afa7e8bd8d769a5d2b9665",
"data/017.enc?h=9960095957ef": "9960095957ef40c0a72e516e5a6d0062132c8e30d94d38b78e81f437e78de386",
"data/018.enc?h=1cceaeb16838": "1cceaeb16838d865263b193205dbd8a545721e0f104b0633928eaa6a451fc281",
"data/019.enc?h=353b3be69fd4": "353b3be69fd470b5ed6a3aba52421dc7e980c10cd120dbc3a699f3314e032128",
"data/020.enc?h=2120863a197c": "2120863a197c8d4f85343ee4a3a8536daedca04ecd184a5326bde899866d70da",
"data/021.enc?h=2898d0c7c86a": "2898d0c7c86a4f8064efd49e1721866b8cd8d7219a30c5f4bf1d37e55e137984",
"data/022.enc?h=0bc91e9d1a24": "0bc91e9d1a24dabd5e5f58764ac342424dd7c4291a07ffc3d1329728eac23ad3",
"data/023.enc?h=3dea8e988111": "3dea8e988111fe3c57b40ba3a284e7f22325bcddbd84bff11d1c0ac99c84509e",
"data/024.enc?h=788ef0ce8397": "788ef0ce839701d798f430175680205aa244956c9fc85180c582762717e0b000",
"data/025.enc?h=f7ceea5379b6": "f7ceea5379b6f59add089821cc60e6cffdfc5614fe3163593699ef41118cb853",
"data/026.enc?h=28efacb54461": "28efacb54461f227025717ff4ac7bc52c03fbf62ac6cfae17f63b7d7808729fb",
"data/027.enc?h=8d330933a825": "8d330933a82587460d2de61f01f1fe973fda8e5a42ef655b40c72af7e111cc50",
"data/028.enc?h=ac4fb0cc1de2": "ac4fb0cc1de2c392431889ec2ef19cb8a3f124e2a54325ed723e4d56cabe13d6",
"data/029.enc?h=f36207db5d96": "f36207db5d96eb1ac9f87ebd10c9123a1a396fb4469d164318b4bbbc0a879e3f",
"data/030.enc?h=48594c1c681d": "48594c1c681d47641ab24fd2223b671ed2ca2dc093b9a72e42b3e58f8b03d5f7",
"data/031.enc?h=ad2802209372": "ad280220937226e4a91f4986ea8e8af5c97c7d0c605223ca0c1bdbec0f9b6fd6",
"data/032.enc?h=81bc5fc83476": "81bc5fc83476c8786c8aa85a79902a414bf7b1cb2186ff527e17253c90d07456",
"data/033.enc?h=4f686e79fc22": "4f686e79fc229c1d5659ff9c9f189a5cb8669d80fe9effdc30092b73df4e2c31",
"data/034.enc?h=6f1e1089bd04": "6f1e1089bd045cb9945bbf8a5025015cd2367660fbb1d2aba2570bf2fdc20009",
"data/035.enc?h=a7a67530061e": "a7a67530061eea4dc01ece14c4507b74a314f2a16859981abe631e9d8517f93a",
"data/036.enc?h=9af91474c60f": "9af91474c60f984743b1b34277034f49653413ab7d50db3c8222f434d77055e1",
"data/037.enc?h=c8ed275a135f": "c8ed275a135f72d3240cee557683c21946aee3a28f4cecb431604f1c4faecfc4",
"data/038.enc?h=511cce435008": "511cce4350082a3e28140caa6d46c9d6405b7b3930becf7f1a4204e88dbb42a8",
"data/039.enc?h=aa218f12521b": "aa218f12521b29bad0e622f0951fa20853c31b0218946c51bddfed5430b3657a",
"data/040.enc?h=681e0af11b43": "681e0af11b43e79dbaafc9f33b523ffabf3dd17adcd8f01d859966e0958120a9",
"data/041.enc?h=a02c5488293e": "a02c5488293eeb9d2a23111acde08c53d4aea8946e0cdf1e1c228ee7ca11a724",
"data/042.enc?h=657413618c0e": "657413618c0e4986081dc6415866088d77affcaf74d62ff17812941a5d6f1c6f",
"data/043.enc?h=6cf37e64ad6f": "6cf37e64ad6f5f11be1cfb6b31b27c76f9843f3d3c8ab599fb8c057c6cad1bfc",
"data/044.enc?h=be0256e28560": "be0256e28560624b607f2a18f26728a342f496cdfd07afe923b8589b15c8db94",
"data/045.enc?h=b18b03247bda": "b18b03247bda51ed040fd3427c9871b760633ad0d15603c28641b39a766cca36",
"data/046.enc?h=9fc3583c7476": "9fc3583c74763eca03985a1e45ce31a1d0e49fc19ba6f4aafc6ce02f6e5bdadf",
"data/047.enc?h=158a0728364c": "158a0728364c941b07e6a123415690ef7eb4135c0cd11b05a97b7fc663b71352",
"data/048.enc?h=e078485065d6": "e078485065d6554620705359293b7484aa6bf445224893c0feb8ac1dc9f003d8",
"data/049.enc?h=644c13ea8ace": "644c13ea8acef72c675d9ce2b85f1d7facdb20701f3521ea3f71457b9d586320",
"data/050.enc?h=ae63f075b876": "ae63f075b876f825db43e8b5da9467b57115f820727e994b3a44ca620ad9d556",
"data/051.enc?h=423f3595b93d": "423f3595b93d4196aabee414cbc5230f8ef3e73719c05e6a574ccd637fbd9b32",
"data/052.enc?h=00df0ecd1250": "00df0ecd1250a25ed6d95ea5651d38b16c01a6e81c4a2752c60dd4d338bec0e0",
"data/053.enc?h=c202d0770d86": "c202d0770d868003fbce3d5504f26c76b44fbde52554fee2c0da4e2ae4c0938d",
"data/054.enc?h=36bfe16a929c": "36bfe16a929c9375a7dff3dc8de20f2f756968173e17e30db70708910de5ddda",
"data/055.enc?h=9aefc3b2dbba": "9aefc3b2dbbad3c8363ec9abb388ee4518aa08bb41677d9a9eb9c960dac7c4b7",
"data/056.enc?h=3b01fbc65113": "3b01fbc651134d795831f44a023f16567d05380bd6dc8e08c0e0f073219969ab",
"data/057.enc?h=0d8c707b135d": "0d8c707b135dcbe175964b6afe8e5fb099d6686ff27533dbf8b92be96e3292e4",
"data/058.enc?h=631b94cebca2": "631b94cebca2860a4c30bce0e3056fd2cbc8be6c1ea03b91c6f3240c84fdeebe",
"data/059.enc?h=3df0edeb3de9": "3df0edeb3de998b62b674fde0cfe97d9239bf75e8d25475d5c4f0ece65bd8080",
"data/060.enc?h=48715124150e": "48715124150e72fcf804cd3e7b179e1b61edb0163eda0a63c139e60a11cb2125",
"data/061.enc?h=c0113243e581": "c0113243e581d6a17b1b3101f7e29e1f95f8a242095378324f424c83263d93de",
"data/062.enc?h=339032d923b0": "339032d923b0f7b333db6232744836d1da326c4a39d6179b3da0c155b0c42b79",
"data/063.enc?h=05dbef2f7728": "05dbef2f7728741a785291d48aaa46bdc0ad944cf868e130cee16b54d09a9163",
"data/064.enc?h=d4528830f5d1": "d4528830f5d1c0496024b5f89b71bba586d9571d203bfd4abdde97c6980d1c66",
"data/065.enc?h=2fed739617c7": "2fed739617c76b8cdc8b647cb773cbb68befa7c251edc8cfac7148815b4bc595",
"data/066.enc?h=6053f27905d9": "6053f27905d968f0cebf9e34a9216637217f4e6b509ba4b38872cfc66fbee868",
"start/hero.jpg?h=e0800be21037": "e0800be21037c91c4f3c5eeec1032f08bb61c5a863f6be7873a3278b1f3d2a3f",
"logga.svg?h=8c536890beac": "8c536890beac56a1e36793e3e368792de3d91a8f8288ea2ab53e882bed82eff0",
"apple-touch-icon.png?h=51981351c318": "51981351c3183ae3c6f6c8d79037c6a9a4683d7bede822d39d7b09dc4324cf5e",
"ikon-192.png?h=513c2d99ac86": "513c2d99ac868f82af87ca0db8db991d7838f706842852fba03eb1243d2ad879",
"ikon-512.png?h=155a4920cf38": "155a4920cf38415cc8029844d49608a5183f193b25f80ce70235de7741dd9a8e",
"manifest.webmanifest?h=36817b9f0c69": "36817b9f0c6961835ddca3ecca4a8599e3707815f19cc6817c5e3bd9b9477939"
};      // adress -> SHA-256 för innehållet ('' = kontrolleras inte)
const EXTERNA = [
"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css",
"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js",
"https://cdnjs.cloudflare.com/ajax/libs/marked/12.0.2/marked.min.js",
"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/layers.png",
"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/layers-2x.png",
"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png"
];  // bibliotek som sidan inte fungerar utan
const TYPSNITT = [
"https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap"
];
const CACHE = 'slakt-offline', LISTA = 'offline-lista';
const abs = u => new URL(u, self.registration.scope).href;
const utanFraga = u => u.split(/[?#]/)[0];
const VAR = {};               // adress utan ?-del -> sparad adress i den här versionen
for (const u of Object.keys(FILER)) VAR[utanFraga(abs(u))] = abs(u);
const hitta = async u => (await caches.open(CACHE)).match(u, { ignoreVary: true });

const svg = (inre, b, h) => new Response(`<svg xmlns="http://www.w3.org/2000/svg" width="${b}" height="${h}" viewBox="0 0 ${b} ${h}">${inre}</svg>`,
  { headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'no-store' } });
const platshallare = () => svg('<rect width="800" height="600" fill="#d9ddd6"/><g fill="none" stroke="#6b7a72" stroke-width="12" stroke-linecap="round" stroke-linejoin="round">'
  + '<rect x="310" y="195" width="180" height="140" rx="14"/><circle cx="360" cy="240" r="14"/><path d="m318 322 52-48 34 30 36-38 44 46"/></g>'
  + '<text x="400" y="405" text-anchor="middle" font-family="system-ui,sans-serif" font-size="34" fill="#55635b">Bilden visas online</text>', 800, 600);
const tomRuta = () => svg('', 256, 256);   // kartrutor: genomskinliga, så att markörerna syns mot kartans bakgrund

async function hamta(c, adress, sha) {
  if (await c.match(adress, { ignoreVary: true })) return;
  const r = await fetch(adress, { cache: 'no-cache' });
  if (!r.ok) throw new Error(adress + ' ' + r.status);
  if (sha) {
    const d = await crypto.subtle.digest('SHA-256', await r.clone().arrayBuffer());
    if ([...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('') !== sha) throw new Error('fel version av ' + adress);
  }
  await c.put(adress, r);
}

async function typsnitt(c) {
  for (const u of TYPSNITT) {
    await hamta(c, u);
    const text = await (await c.match(u, { ignoreVary: true })).text();
    // Bara de latinska delarna; övriga alfabet behövs inte.
    for (const m of text.matchAll(/\/\* (latin|latin-ext) \*\/[^}]*?url\((https:[^)]+)\)/g)) await hamta(c, m[2]);
  }
}

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  const ko = [...Object.entries(FILER).map(([u, sha]) => [abs(u), sha]), ...EXTERNA.map(u => [u, ''])];
  // Något fel här avbryter installationen: den förra versionen gäller tills allt är hämtat.
  await Promise.all(Array.from({ length: 6 }, async () => { while (ko.length) { const [u, sha] = ko.shift(); await hamta(c, u, sha); } }));
  await typsnitt(c).catch(() => {});
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE), nu = Object.values(VAR);
  // Den närmast föregående versionen behålls, så att en redan öppen flik kan läsa klart.
  const gammal = await c.match(abs(LISTA)).then(r => r ? r.json() : []);
  const behall = new Set([...nu, ...gammal, abs(LISTA)]);
  for (const k of await c.keys()) if (k.url.startsWith(self.registration.scope) && !behall.has(k.url)) await c.delete(k);
  await c.put(abs(LISTA), new Response(JSON.stringify(nu)));
  await self.clients.claim();
})()));

async function sidan(req) {
  const sparad = () => hitta(VAR[abs('index.html')]);
  try {
    // Dåligt nät ska inte hänga sidan: efter fyra sekunder används den sparade.
    const r = await Promise.race([fetch(req), new Promise((_, nej) => setTimeout(() => nej(new Error('långsamt nät')), 4000))]);
    return r.status >= 500 ? (await sparad()) || r : r;
  } catch (fel) {
    return (await sparad()) || fetch(req);
  }
}

self.addEventListener('fetch', e => {
  const req = e.request, u = req.url;
  if (req.method !== 'GET' || !u.startsWith('http')) return;
  if (req.destination === 'audio' || req.destination === 'video') return;
  const egen = u.startsWith(self.registration.scope), utan = utanFraga(u);
  if (req.mode === 'navigate') {
    if (egen && (utan === self.registration.scope || utan === abs('index.html'))) e.respondWith(sidan(req));
    return;
  }
  if (egen && VAR[utan]) {
    e.respondWith(hitta(u).then(r => r || fetch(req).catch(async fel => {
      const s = await hitta(VAR[utan]);
      if (s) return s;
      throw fel;
    })));
  } else if (EXTERNA.includes(u) || TYPSNITT.includes(u) || u.startsWith('https://fonts.gstatic.com/')) {
    e.respondWith(hitta(u).then(r => r || fetch(req)));
  } else if (req.destination === 'image') {
    const ruta = /tile|arcgisonline|lantmateriet|\/wms/i.test(u);
    e.respondWith(fetch(req).catch(() => ruta ? tomRuta() : platshallare()));
  }
});
