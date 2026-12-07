const prefix='home-monitor:'+self.registration.scope+':';
const cacheName=prefix+'585ae9f95d652720';
const files=["./app-1.1.0.css","./app-1.1.0.js","./chunks/chunk-MVXCXYXK.js","./chunks/full.esm-NWDNIXJM.js","./chunks/heic-to-ZEVTGARX.js","./chunks/pdf-7C6KTERN.js","./chunks/src-72LCR7X6.js","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./index.html","./licenses/english-training.txt","./licenses/esbuild.txt","./licenses/exifr.txt","./licenses/heic-to.txt","./licenses/pdfjs-dist.txt","./licenses/tesseract.js-core.txt","./licenses/tesseract.js.txt","./manifest.webmanifest","./shell-1.1.0.html","./vendor/eng.traineddata.gz","./vendor/pdf.worker.min.mjs","./vendor/standard_fonts/FoxitDingbats.pfb","./vendor/standard_fonts/FoxitFixed.pfb","./vendor/standard_fonts/FoxitFixedBold.pfb","./vendor/standard_fonts/FoxitFixedBoldItalic.pfb","./vendor/standard_fonts/FoxitFixedItalic.pfb","./vendor/standard_fonts/FoxitSerif.pfb","./vendor/standard_fonts/FoxitSerifBold.pfb","./vendor/standard_fonts/FoxitSerifBoldItalic.pfb","./vendor/standard_fonts/FoxitSerifItalic.pfb","./vendor/standard_fonts/FoxitSymbol.pfb","./vendor/standard_fonts/LICENSE_FOXIT","./vendor/standard_fonts/LICENSE_LIBERATION","./vendor/standard_fonts/LiberationSans-Bold.ttf","./vendor/standard_fonts/LiberationSans-BoldItalic.ttf","./vendor/standard_fonts/LiberationSans-Italic.ttf","./vendor/standard_fonts/LiberationSans-Regular.ttf","./vendor/tesseract-core-lstm.wasm.js","./vendor/worker.min.js"];

self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    // Fetch incrementally to keep installation memory bounded on phones.
    for(let i=0;i<files.length;i+=6)await cache.addAll(files.slice(i,i+6).map(url=>new Request(url,{cache:'reload'})));
  })());
});

self.addEventListener('message',event=>{
  if(event.data?.type==='ACTIVATE_UPDATE')event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==cacheName).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    if(event.request.mode==='navigate'){
      return await cache.match(new URL('./shell-1.1.0.html',self.registration.scope))||fetch(event.request);
    }
    const cached=await cache.match(event.request,{ignoreSearch:true});
    return cached||fetch(event.request);
  })());
});
