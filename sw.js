// Offline-läget i den publicerade kopian. publicera_slakt.py fyller i listorna och skriver filen som sw.js.
// Appen, datan och biblioteken sparas i webbläsaren (fortfarande krypterade). Bilder sparas inte: utan nät visas en platshållare.
const FILER = {
"index.html?v=202612222332": "",
"app.enc?v=202612222332": "a6c28124859097173ec72986076b6156c8934d4b6bddc2f98af094e17676b29b",
"data/000.enc?h=aa66f0f95b0f": "aa66f0f95b0f00f06dd3ecdf19c428fe25ce06e2e0bd21edf8aaf1829a7732aa",
"data/001.enc?h=04caef9d79a4": "04caef9d79a4b6c1c05efee24630a4020f22492f6e9b8c2386e0722297426d2e",
"data/002.enc?h=71e41463549d": "71e41463549d2dfd1a0ee8f184f1145ad0a6e919e2f0040e8cb5d19dbe79f641",
"data/003.enc?h=8d84e59b4ec2": "8d84e59b4ec2c67def85f4f9db5b83980df06d62121b8aa496cc745385d04a07",
"data/004.enc?h=3b986613a7dd": "3b986613a7dd97f57d3d50538e71e73cdd9699ad1ad859c56880417b5ab459ee",
"data/005.enc?h=f7107fdefb81": "f7107fdefb813208ee8e952d13c4f2c185dd0beabacf61b6debfd0b46fe5bfe9",
"data/006.enc?h=b57b9c10997b": "b57b9c10997b2df6da1617ec8f395713195c559cd7f257f10bc4f3708e4df7d4",
"data/007.enc?h=bcedc4771f2d": "bcedc4771f2dfa831284097a2fa8617adf0e15641295a8d8ae24321657bc0cdc",
"data/008.enc?h=19bfc5ef4780": "19bfc5ef47802d0df155eb92278bcb1781ca97c5e4a29b359e42412d7a65d888",
"data/009.enc?h=09a51ed8523d": "09a51ed8523d3be12315666198f2d4823ad9e026719798fdd84518b94010a447",
"data/010.enc?h=803ab1335b60": "803ab1335b6067f33525c0dcec0e2ba267acf6bb90bfef6507083f73217f14bd",
"data/011.enc?h=7f4a782e6e2b": "7f4a782e6e2b0c808cef37b1a22a0e754934da2eccbc613724c8a5d25173f861",
"data/012.enc?h=b4cd787a9562": "b4cd787a95623dd05c644fc11e4377f28a49578da21ae0ed3957b2f67c5ee7fd",
"data/013.enc?h=c7ec653b5e13": "c7ec653b5e131bee37fae68b12e597b491c560b15614281b90ebbe814183cd37",
"data/014.enc?h=7ee76f79ff93": "7ee76f79ff93797326bcd9e13f4ddaf1b0ca48ac513a1b3c56b8aaaf12508910",
"data/015.enc?h=c9bef79d8a08": "c9bef79d8a08ff256e553782a3d6f68d1d2780e65213a5cba9348800f3cba027",
"data/016.enc?h=d5f3e45a8367": "d5f3e45a836780a00df20db7681edf32cc61bdbe5eb6201e671901713d47736b",
"data/017.enc?h=3315da65ce12": "3315da65ce12c292952c34028fd60e341a6f8936c581ed2cd487c3f8446e711f",
"data/018.enc?h=caddd33ddc47": "caddd33ddc476f8587d5d05237079ebd7464802cc6d282286acb1b719b0ce9b7",
"data/019.enc?h=436c7cacb844": "436c7cacb84425fb1381f7e8ef138fc3df936804fadb685df8f091212a4b44ab",
"data/020.enc?h=09d80fc00aa7": "09d80fc00aa79e3df157eb59d3f1c6367366d2ea837e7b3b4c82fd0079a61bda",
"data/021.enc?h=a84638413fdd": "a84638413fdddf1dfc55c160a7e69736b03c479ee64ca77e83059d6fdec0df4c",
"data/022.enc?h=7297cc19eb05": "7297cc19eb0516b72c1241bae1c6b4082a77cf295524a5f83728afa50e6a3ce2",
"data/023.enc?h=49382d43354d": "49382d43354d4ec7ea812a5f2d48325cf9df51019f2a5cfa5945419b0155d764",
"data/024.enc?h=bb49d07408fb": "bb49d07408fbf889ea3ee597c98227738e46cafe62a03e75d15a444aa20bf5e6",
"data/025.enc?h=a2e08e907b09": "a2e08e907b090bbcfcd08490d8b6ce3a7f9eedb740fa3486bac8a05a4fb59842",
"data/026.enc?h=e9290ade8863": "e9290ade88633a852c3610f14659f7f1611d2df8a4675b1854a11ff903527276",
"data/027.enc?h=4470b050e736": "4470b050e736866b5c0746f77f7a291e8fcd7d72de403cee3c24244f30eeaeae",
"data/028.enc?h=503944d36bea": "503944d36bea6b9ec6e35b48e571f2bf2b8810fc1a276f6fe6c33ecee890d69e",
"data/029.enc?h=5c7663089d8a": "5c7663089d8ae8bec8a947fd5bf263262ad5b0abc3abc3f8b199263bf1fc85f7",
"data/030.enc?h=e124cd415261": "e124cd415261512313011222004153ecfffcfa6ff847ba37e9e8f474e92053b0",
"data/031.enc?h=6471e263b244": "6471e263b24401e6416327a1acd2768ad6446cd66f57f178b1bfd853cc86a234",
"data/032.enc?h=88c2170d7273": "88c2170d7273b42f14619747a3f49018b9ad5d0ba334389799c6d24a14f0e037",
"data/033.enc?h=6a6964ea5cf2": "6a6964ea5cf28953a0acc516423e812195a8658db2c6173de08aa49a3a7d9914",
"data/034.enc?h=bf5fde484af2": "bf5fde484af24a7caa2123cf771013f59cb5c3a8ff572ddaa6876be3642af991",
"data/035.enc?h=0319df7896b7": "0319df7896b7b9978915795cc62cbc7023527cf49617385675aa13b2d23cb473",
"data/036.enc?h=054e2b14d9ae": "054e2b14d9ae59575123e959cf05d5730f767451c997647796c879320101188f",
"data/037.enc?h=948ec5819035": "948ec5819035f00f562cf63507f365f8511814c320da5eb287dc119b954ff9d9",
"data/038.enc?h=435b8221f9de": "435b8221f9de6a248367eb02c9560fc36e1f65c0f6742c4c03a3e48a5fbb0f76",
"data/039.enc?h=cf6c67091ab7": "cf6c67091ab79d8f88890382e33f2b1372444559e08b5f5d989ee593122313d0",
"data/040.enc?h=acf35e4da638": "acf35e4da63835b1c5ef5b2817aa0303b88bf0baa4c8b1fda1cc6768dada17c8",
"data/041.enc?h=7361de9dda05": "7361de9dda05c4bd486023f88fa16ab9fad37be47f988794630db1d52394fa16",
"data/042.enc?h=12ff864cd435": "12ff864cd435a637473e397d291450da8b57cbb11b5cff93c9712bedd84e465c",
"data/043.enc?h=5ff6e7f12ada": "5ff6e7f12adae3c147fc6d18c7a6c4588c385c6f31faa2a5d1dfbff121e377c9",
"data/044.enc?h=c0902e3e52a9": "c0902e3e52a9ba69a609d736536829cb49948fe59082d4749de649fc1325bad5",
"data/045.enc?h=755386b2b787": "755386b2b787f3c5dd92cfad15a761cc15a7a02e1bab92ea16cb7d5b21d5541f",
"data/046.enc?h=77d8192d466c": "77d8192d466cf0c332048df94a79f719bc8cc20a5e2d280cbe2cedb9a7f4b09d",
"data/047.enc?h=88c9e02a47e1": "88c9e02a47e1654e2f459311beb242312a8825936ebba40ca812b5cf57b30650",
"data/048.enc?h=8a873a61959d": "8a873a61959dee8e3620660b0c282c7e554255f5cff5d161b68845c544a4da08",
"data/049.enc?h=66bb1469d7bf": "66bb1469d7bf351986fb2901acc14d5f35fb701977594db5e89a9b70173b7ba9",
"data/050.enc?h=fff537946ba5": "fff537946ba5b16c4cde55980b6767d4134c549f576cd1858d0e63a9182f5c13",
"data/051.enc?h=c3ea681bb089": "c3ea681bb08991b1d626aa052f344ceb024249f0218f48dab4dcc42b1b3d46be",
"data/052.enc?h=3f504a919ae7": "3f504a919ae7bb5038efbc57b187ebc8bc0f3dec3f188d6a94912a22cb192ba3",
"data/053.enc?h=225b64cea3cc": "225b64cea3cc53009da148a9026251bd3dbd3da8b4b3ba9ab7509f8a3f2b1dc9",
"data/054.enc?h=068661f2db41": "068661f2db41216b766f0d7f8a80f75cb9c6c16e0c4f071ff0644483bd153411",
"data/055.enc?h=b1cad14623fd": "b1cad14623fd12cfcecd332b4236d9d627b4ec46cb2d5e441e6e9ead43018392",
"data/056.enc?h=da4556c294f6": "da4556c294f695b528497b1b0d9e282208898c33dc7e4adca833997cbf9f440d",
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
