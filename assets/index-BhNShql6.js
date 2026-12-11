var ce=t=>{throw TypeError(t)};var H=(t,e,a)=>e.has(t)||ce("Cannot "+a);var i=(t,e,a)=>(H(t,e,"read from private field"),a?a.call(t):e.get(t)),h=(t,e,a)=>e.has(t)?ce("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,a),y=(t,e,a,r)=>(H(t,e,"write to private field"),r?r.call(t,a):e.set(t,a),a),S=(t,e,a)=>(H(t,e,"access private method"),a);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const c of n)if(c.type==="childList")for(const s of c.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function a(n){const c={};return n.integrity&&(c.integrity=n.integrity),n.referrerPolicy&&(c.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?c.credentials="include":n.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(n){if(n.ep)return;n.ep=!0;const c=a(n);fetch(n.href,c)}})();const v={BASE_URL:"https://story-api.dicoding.dev/v1",VAPID_PUBLIC_KEY:"BCCs2eonMI-6H2ctvFaWg-UYdDv387Vno_bzUzALpB442r2lCnsHmtrx8biyPi_E-1fSGABK_Qs_GlvPoJJqxbk",MAP_TILE_LAYERS:{OpenStreetMap:{url:"https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'},"CartoDB Voyager":{url:"https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'}}},Q="story:token",X="story:user";function Se({token:t,name:e,userId:a}){localStorage.setItem(Q,t),localStorage.setItem(X,JSON.stringify({name:e,userId:a}))}function pe(){return localStorage.getItem(Q)}function ke(){try{return JSON.parse(localStorage.getItem(X))}catch{return null}}function R(){return!!pe()}function ve(){localStorage.removeItem(Q),localStorage.removeItem(X)}const D={REGISTER:`${v.BASE_URL}/register`,LOGIN:`${v.BASE_URL}/login`,STORIES:`${v.BASE_URL}/stories`,STORY_DETAIL:t=>`${v.BASE_URL}/stories/${t}`,SUBSCRIBE:`${v.BASE_URL}/notifications/subscribe`,UNSUBSCRIBE:`${v.BASE_URL}/notifications/subscribe`};function F(){const t=pe();return t?{Authorization:`Bearer ${t}`}:{}}async function we({name:t,email:e,password:a}){return(await fetch(D.REGISTER,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:t,email:e,password:a})})).json()}async function _e({email:t,password:e}){return(await fetch(D.LOGIN,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:t,password:e})})).json()}async function Le({page:t=1,size:e=20,location:a=1}={}){const r=new URL(D.STORIES);return r.searchParams.set("page",t),r.searchParams.set("size",e),r.searchParams.set("location",a),(await fetch(r,{headers:F()})).json()}async function Ee(t){return(await fetch(D.STORY_DETAIL(t),{headers:F()})).json()}async function me({description:t,photo:e,lat:a,lon:r}){const n=new FormData;return n.append("description",t),n.append("photo",e),a!==null&&r!==null&&(n.append("lat",a),n.append("lon",r)),(await fetch(D.STORIES,{method:"POST",headers:F(),body:n})).json()}async function Ce(t){const e=t.toJSON?t.toJSON():t;return(await fetch(D.SUBSCRIBE,{method:"POST",headers:{"Content-Type":"application/json",...F()},body:JSON.stringify({endpoint:e.endpoint,keys:e.keys})})).json()}async function Ae(t){return(await fetch(D.UNSUBSCRIBE,{method:"DELETE",headers:{"Content-Type":"application/json",...F()},body:JSON.stringify({endpoint:t.endpoint})})).json()}function G(t,e="en-US",a={}){return new Date(t).toLocaleDateString(e,{year:"numeric",month:"long",day:"numeric",...a})}class Pe{async render(){return R()?`
      <section class="container">
        <header class="page__header">
          <h1>Cerita Terbaru</h1>
          <a class="button" href="#/add">Tambah Cerita</a>
        </header>

        <div class="home-layout">
          <div id="story-map" class="map" role="region" aria-label="Peta lokasi cerita"></div>

          <div class="story-panel">
            <label class="field">
              <span class="field__label">Cari cerita</span>
              <input id="story-search" class="field__input" type="search" placeholder="Ketik nama atau deskripsi..." />
            </label>
            <p id="story-status" class="status" role="status" aria-live="polite">Memuat cerita...</p>
            <ul id="story-list" class="story-list" aria-label="Daftar cerita"></ul>
          </div>
        </div>
      </section>
    `:`
        <section class="container">
          <h1>Berbagi Cerita</h1>
          <p>Masuk dulu untuk melihat cerita dari komunitas.</p>
          <p><a class="button" href="#/login">Masuk</a> <a class="button button--ghost" href="#/register">Daftar</a></p>
        </section>
      `}async afterRender(){if(!R())return;const e=document.querySelector("#story-status"),a=document.querySelector("#story-list"),r=document.querySelector("#story-search"),n=L.map("story-map").setView([-2.5489,118.0149],5),c={};for(const[d,o]of Object.entries(v.MAP_TILE_LAYERS))c[d]=L.tileLayer(o.url,{attribution:o.attribution,maxZoom:19});const s=Object.keys(c);c[s[0]].addTo(n),L.control.layers(c).addTo(n);let l=[];const m=new Map,f=d=>{a.querySelectorAll(".story-card").forEach(p=>{p.classList.toggle("story-card--active",p.dataset.id===d)});const o=a.querySelector(`.story-card[data-id="${d}"]`);o&&o.scrollIntoView({block:"nearest",behavior:"smooth"})},g=d=>{const o=l.find(w=>w.id===d),p=m.get(d);!o||!p||(n.flyTo([o.lat,o.lon],13,{duration:.8}),p.openPopup(),f(d))},u=(d="")=>{const o=l.filter(p=>`${p.name} ${p.description}`.toLowerCase().includes(d.toLowerCase()));a.innerHTML=o.map(p=>`
            <li>
              <button class="story-card" type="button" data-id="${p.id}">
                <img class="story-card__image" src="${p.photoUrl}" alt="Foto cerita dari ${p.name}" loading="lazy" />
                <span class="story-card__body">
                  <strong class="story-card__name">${p.name}</strong>
                  <span class="story-card__desc">${p.description}</span>
                  <time class="story-card__date" datetime="${p.createdAt}">${G(p.createdAt,"id-ID")}</time>
                </span>
              </button>
            </li>
          `).join(""),a.querySelectorAll(".story-card").forEach(p=>{p.addEventListener("click",()=>g(p.dataset.id))}),e.textContent=o.length?`${o.length} cerita ditampilkan`:"Tidak ada cerita yang cocok"};try{const d=await Le({location:1,size:50});if(d.error){e.textContent=d.message||"Gagal memuat cerita.";return}l=(d.listStory||[]).filter(o=>typeof o.lat=="number"&&typeof o.lon=="number"),l.forEach(o=>{const p=L.marker([o.lat,o.lon]).addTo(n).bindPopup(`<strong>${o.name}</strong><br />${o.description}<br /><em>${G(o.createdAt,"id-ID")}</em>`);p.on("click",()=>f(o.id)),m.set(o.id,p)}),l.length&&n.fitBounds(L.latLngBounds(l.map(o=>[o.lat,o.lon])).pad(.2)),u(),r.addEventListener("input",o=>u(o.target.value))}catch{e.textContent="Terjadi kesalahan saat memuat cerita."}}}class qe{async render(){return`
      <section class="container">
        <h1>Tentang Aplikasi</h1>
        <p class="status">
          Dicoding Story adalah aplikasi berbagi cerita seputar pengalaman belajar di Dicoding.
          Setiap cerita bisa disertai foto dan lokasi, lalu ditampilkan pada peta interaktif.
        </p>

        <h2>Fitur</h2>
        <ul>
          <li>Daftar dan masuk akun lewat Story API.</li>
          <li>Daftar cerita beserta peta lokasi, dua pilihan tile layer.</li>
          <li>Tambah cerita dengan foto dari galeri atau kamera, plus titik lokasi dari peta.</li>
          <li>Pencarian cerita, aksesibilitas keyboard, dan tampilan responsif.</li>
        </ul>

        <h2>Teknologi</h2>
        <ul>
          <li>JavaScript modules dengan Vite sebagai build tool.</li>
          <li>Leaflet untuk peta dan OpenStreetMap sebagai penyedia data peta.</li>
          <li>Story API Dicoding sebagai sumber data.</li>
        </ul>
      </section>
    `}async afterRender(){}}function ee(t="Memuat..."){const e=document.querySelector("#global-loader");e&&(e.querySelector(".loader__text").textContent=t,e.hidden=!1)}function te(){const t=document.querySelector("#global-loader");t&&(t.hidden=!0)}class xe{async render(){return`
      <section class="container">
        <h1>Masuk</h1>
        <form id="login-form" class="form" novalidate>
          <label class="field">
            <span class="field__label">Email</span>
            <input id="login-email" class="field__input" type="email" autocomplete="email" required />
          </label>
          <label class="field">
            <span class="field__label">Kata sandi</span>
            <input id="login-password" class="field__input" type="password" autocomplete="current-password" required />
          </label>
          <p id="login-status" class="status status--error" role="alert" aria-live="assertive"></p>
          <button class="button" type="submit">Masuk</button>
        </form>
        <p>Belum punya akun? <a href="#/register">Daftar di sini</a>.</p>
      </section>
    `}async afterRender(){const e=document.querySelector("#login-form"),a=document.querySelector("#login-status");e.addEventListener("submit",async r=>{r.preventDefault(),a.textContent="";const n=document.querySelector("#login-email").value.trim(),c=document.querySelector("#login-password").value;if(!n||!c){a.textContent="Email dan kata sandi wajib diisi.";return}ee("Memeriksa akun...");try{const s=await _e({email:n,password:c});if(s.error){a.textContent=s.message||"Gagal masuk.";return}Se(s.loginResult),location.hash="#/"}catch{a.textContent="Terjadi kesalahan jaringan."}finally{te()}})}}class Te{async render(){return`
      <section class="container">
        <h1>Daftar Akun</h1>
        <form id="register-form" class="form" novalidate>
          <label class="field">
            <span class="field__label">Nama</span>
            <input id="register-name" class="field__input" type="text" autocomplete="name" required />
          </label>
          <label class="field">
            <span class="field__label">Email</span>
            <input id="register-email" class="field__input" type="email" autocomplete="email" required />
          </label>
          <label class="field">
            <span class="field__label">Kata sandi (minimal 8 karakter)</span>
            <input id="register-password" class="field__input" type="password" autocomplete="new-password" minlength="8" required />
          </label>
          <p id="register-status" class="status status--error" role="alert" aria-live="assertive"></p>
          <button class="button" type="submit">Daftar</button>
        </form>
        <p>Sudah punya akun? <a href="#/login">Masuk di sini</a>.</p>
      </section>
    `}async afterRender(){const e=document.querySelector("#register-form"),a=document.querySelector("#register-status");e.addEventListener("submit",async r=>{r.preventDefault(),a.textContent="";const n=document.querySelector("#register-name").value.trim(),c=document.querySelector("#register-email").value.trim(),s=document.querySelector("#register-password").value;if(!n||!c){a.textContent="Nama dan email wajib diisi.";return}if(s.length<8){a.textContent="Kata sandi minimal 8 karakter.";return}ee("Mendaftarkan akun...");try{const l=await we({name:n,email:c,password:s});if(l.error){a.textContent=l.message||"Gagal mendaftar.";return}location.hash="#/login"}catch{a.textContent="Terjadi kesalahan jaringan."}finally{te()}})}}const De="modulepreload",Ie=function(t){return"/dicoding-story-pwa/"+t},le={},Oe=function(e,a,r){let n=Promise.resolve();if(a&&a.length>0){document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),l=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));n=Promise.allSettled(a.map(m=>{if(m=Ie(m),m in le)return;le[m]=!0;const f=m.endsWith(".css"),g=f?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${m}"]${g}`))return;const u=document.createElement("link");if(u.rel=f?"stylesheet":De,f||(u.as="script"),u.crossOrigin="",u.href=m,l&&u.setAttribute("nonce",l),document.head.appendChild(u),f)return new Promise((d,o)=>{u.addEventListener("load",d),u.addEventListener("error",()=>o(new Error(`Unable to preload CSS for ${m}`)))})}))}function c(s){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=s,window.dispatchEvent(l),!l.defaultPrevented)throw s}return n.then(s=>{for(const l of s||[])l.status==="rejected"&&c(l.reason);return e().catch(c)})},$e="dicoding-story",Be=1,U="saved",M="pending";function Re(){return new Promise((t,e)=>{const a=indexedDB.open($e,Be);a.onupgradeneeded=()=>{const r=a.result;r.objectStoreNames.contains(U)||r.createObjectStore(U,{keyPath:"id"}),r.objectStoreNames.contains(M)||r.createObjectStore(M,{keyPath:"id",autoIncrement:!0})},a.onsuccess=()=>t(a.result),a.onerror=()=>e(a.error)})}function j(t,e,a){return Re().then(r=>new Promise((n,c)=>{const s=r.transaction(t,e),l=s.objectStore(t),m=a(l);s.oncomplete=()=>{r.close(),n(m==null?void 0:m.result)},s.onerror=()=>{r.close(),c(s.error)}}))}function ae(t){return j(U,"readwrite",e=>e.put(t))}function ne(){return j(U,"readonly",t=>t.getAll())}function re(t){return j(U,"readwrite",e=>e.delete(t))}function je(t){return j(M,"readwrite",e=>e.add(t))}function ie(){return j(M,"readonly",t=>t.getAll())}function fe(t){return j(M,"readwrite",e=>e.delete(t))}const Ue=Object.freeze(Object.defineProperty({__proto__:null,deletePendingStory:fe,deleteSavedStory:re,getPendingStories:ie,getSavedStories:ne,queueStory:je,saveStory:ae},Symbol.toStringTag,{value:"Module"}));let J=!1;async function de({description:t,photo:e,lat:a,lon:r}){const{queueStory:n}=await Oe(async()=>{const{queueStory:c}=await Promise.resolve().then(()=>Ue);return{queueStory:c}},void 0);await n({description:t,photo:e,lat:a,lon:r,createdAt:new Date().toISOString()})}async function W(){if(J||!navigator.onLine)return 0;J=!0;let t=0;try{const e=await ie();for(const a of e)try{const r=await me({description:a.description,photo:a.photo,lat:a.lat,lon:a.lon});if(!r.error){t+=1,await fe(a.id);const n=r.story;n&&await ae({id:n.id,name:n.name,description:n.description,photoUrl:`https://story-api.dicoding.dev/images/stories/${n.photoUrl}`,lat:n.lat,lon:n.lon,createdAt:n.createdAt,syncedAt:new Date().toISOString()})}}catch{}}finally{J=!1}return t}var b,I,_,A,P,O,V;class Me{constructor(){h(this,O);h(this,b,null);h(this,I,null);h(this,_,null);h(this,A,null);h(this,P,null)}async render(){return R()?`
      <section class="container">
        <h1>Tambah Cerita</h1>

        <form id="add-story-form" class="form" novalidate>
          <label class="field">
            <span class="field__label">Deskripsi cerita</span>
            <textarea id="story-description" class="field__input" name="description" rows="4" required aria-describedby="add-error"></textarea>
          </label>

          <fieldset class="field">
            <legend class="field__label">Foto cerita</legend>
            <label class="field">
              <span class="field__label">Unggah dari galeri</span>
              <input id="story-photo" class="field__input" type="file" accept="image/*" required aria-describedby="add-error" />
            </label>

            <div class="camera">
              <button id="camera-start" class="button button--ghost" type="button">Nyalakan Kamera</button>
              <button id="camera-capture" class="button" type="button" hidden>Ambil Foto</button>
              <button id="camera-stop" class="button button--ghost" type="button" hidden>Matikan Kamera</button>
              <video id="camera-preview" class="camera__preview" autoplay playsinline muted hidden aria-label="Pratinjau kamera"></video>
              <canvas id="camera-canvas" hidden></canvas>
              <img id="camera-result" class="camera__result" alt="Pratinjau foto hasil kamera" hidden />
            </div>
          </fieldset>

          <div class="field">
            <span class="field__label">Lokasi (klik pada peta)</span>
            <div id="pick-map" class="map map--picker" role="region" aria-label="Peta untuk memilih lokasi cerita"></div>
            <p id="picked-location" class="status" role="status" aria-live="polite">Belum ada lokasi dipilih.</p>
          </div>

          <p id="add-error" class="status status--error" role="alert" aria-live="assertive"></p>

          <button class="button" type="submit">Kirim Cerita</button>
        </form>
      </section>
    `:`
        <section class="container">
          <h1>Tambah Cerita</h1>
          <p>Kamu harus masuk dulu sebelum menambahkan cerita.</p>
          <p><a class="button" href="#/login">Masuk</a></p>
        </section>
      `}async afterRender(){if(!R())return;const e=document.querySelector("#add-story-form"),a=document.querySelector("#story-description"),r=document.querySelector("#story-photo"),n=document.querySelector("#add-error"),c=document.querySelector("#picked-location"),s=document.querySelector("#camera-preview"),l=document.querySelector("#camera-canvas"),m=document.querySelector("#camera-result");let f=null;y(this,b,L.map("pick-map").setView([-2.5489,118.0149],5));const g={};for(const[d,o]of Object.entries(v.MAP_TILE_LAYERS))g[d]=L.tileLayer(o.url,{attribution:o.attribution,maxZoom:19});const u=Object.keys(g)[0];g[u].addTo(i(this,b)),L.control.layers(g).addTo(i(this,b)),i(this,b).on("click",d=>{y(this,A,d.latlng.lat),y(this,P,d.latlng.lng),i(this,I)?i(this,I).setLatLng(d.latlng):y(this,I,L.marker(d.latlng).addTo(i(this,b))),c.textContent=`Lokasi dipilih: ${i(this,A).toFixed(6)}, ${i(this,P).toFixed(6)}`}),document.querySelector("#camera-start").addEventListener("click",async()=>{try{y(this,_,await navigator.mediaDevices.getUserMedia({video:!0,audio:!1})),s.srcObject=i(this,_),s.hidden=!1,document.querySelector("#camera-capture").hidden=!1,document.querySelector("#camera-stop").hidden=!1}catch{n.textContent="Kamera tidak dapat diakses. Periksa izin kamera di browser."}}),document.querySelector("#camera-capture").addEventListener("click",()=>{i(this,_)&&(l.width=s.videoWidth,l.height=s.videoHeight,l.getContext("2d").drawImage(s,0,0),l.toBlob(d=>{f=d,m.src=URL.createObjectURL(d),m.hidden=!1,S(this,O,V).call(this),c.textContent=c.textContent},"image/jpeg",.9))}),document.querySelector("#camera-stop").addEventListener("click",()=>S(this,O,V).call(this)),e.addEventListener("submit",async d=>{d.preventDefault(),n.textContent="";const o=a.value.trim();if(o.length<5){n.textContent="Deskripsi minimal 5 karakter.",a.focus();return}const p=f instanceof Blob?new File([f],"camera.jpg",{type:"image/jpeg"}):r.files[0];if(!p){n.textContent="Pilih foto dari galeri atau ambil foto lewat kamera.",r.focus();return}if(p.size>1024*1024){n.textContent="Ukuran foto maksimal 1MB.";return}const w=e.querySelector('button[type="submit"]');if(w.disabled=!0,w.textContent="Mengirim...",ee("Mengirim cerita..."),!navigator.onLine){await de({description:o,photo:p,lat:i(this,A),lon:i(this,P)}),n.textContent="",alert("Kamu sedang offline. Cerita disimpan di antrean dan dikirim otomatis saat online."),location.hash="#/saved",w.disabled=!1,w.textContent="Kirim Cerita";return}try{const oe=await me({description:o,photo:p,lat:i(this,A),lon:i(this,P)});if(oe.error){n.textContent=oe.message||"Gagal mengirim cerita.";return}location.hash="#/"}catch{await de({description:o,photo:p,lat:i(this,A),lon:i(this,P)}),alert("Koneksi gagal. Cerita disimpan di antrean offline dan akan dikirim otomatis."),location.hash="#/saved"}finally{te(),w.disabled=!1,w.textContent="Kirim Cerita"}})}destroy(){S(this,O,V).call(this),i(this,b)&&(i(this,b).remove(),y(this,b,null))}}b=new WeakMap,I=new WeakMap,_=new WeakMap,A=new WeakMap,P=new WeakMap,O=new WeakSet,V=function(){i(this,_)&&(i(this,_).getTracks().forEach(a=>a.stop()),y(this,_,null));const e=document.querySelector("#camera-preview");e&&(e.hidden=!0)};var N,q,$,z;class Ne{constructor(){h(this,$);h(this,N,[]);h(this,q,[])}async render(){return`
      <section class="container">
        <h1>Cerita Tersimpan (IndexedDB)</h1>
        <p class="status">Data di halaman ini dibaca langsung dari IndexedDB, tetap tampil saat offline.</p>

        <div class="saved-toolbar">
          <label class="field">
            <span class="field__label">Cari cerita tersimpan</span>
            <input id="saved-search" class="field__input" type="search" placeholder="Cari nama atau deskripsi..." />
          </label>
          <label class="field">
            <span class="field__label">Urutkan</span>
            <select id="saved-sort" class="field__input">
              <option value="newest">Terbaru</option>
              <option value="oldest">Terlama</option>
              <option value="name">Nama A-Z</option>
            </select>
          </label>
        </div>

        <p id="saved-status" class="status" role="status" aria-live="polite">Memuat data...</p>
        <ul id="saved-list" class="story-list" aria-label="Daftar cerita tersimpan"></ul>

        <h2>Antrean Cerita Offline</h2>
        <p class="status">Cerita yang dibuat saat offline disimpan di IndexedDB lalu dikirim otomatis saat kembali online.</p>
        <p><button id="sync-now" class="button" type="button">Sinkronkan sekarang</button></p>
        <p id="pending-status" class="status" role="status" aria-live="polite"></p>
        <ul id="pending-list" class="story-list" aria-label="Daftar cerita menunggu sinkronisasi"></ul>
      </section>
    `}async afterRender(){const e=document.querySelector("#saved-list"),a=document.querySelector("#saved-status"),r=document.querySelector("#saved-search"),n=document.querySelector("#saved-sort"),c=document.querySelector("#pending-list"),s=document.querySelector("#pending-status"),l=()=>{const f=r.value.toLowerCase(),g=i(this,N).filter(u=>`${u.name} ${u.description}`.toLowerCase().includes(f));g.sort((u,d)=>{if(n.value==="name")return u.name.localeCompare(d.name);const o=new Date(d.createdAt)-new Date(u.createdAt);return n.value==="oldest"?-o:o}),e.innerHTML=g.map(u=>`
            <li>
              <div class="story-card story-card--static">
                <img class="story-card__image" src="${u.photoUrl}" alt="Foto cerita dari ${u.name}" loading="lazy" />
                <span class="story-card__body">
                  <strong class="story-card__name">${u.name}</strong>
                  <span class="story-card__desc">${u.description}</span>
                  <time class="story-card__date" datetime="${u.createdAt}">${G(u.createdAt,"id-ID")}</time>
                  <button class="button button--ghost" type="button" data-delete="${u.id}">Hapus</button>
                </span>
              </div>
            </li>
          `).join(""),a.textContent=g.length?`${g.length} cerita tersimpan`:"Belum ada cerita tersimpan yang cocok.",e.querySelectorAll("[data-delete]").forEach(u=>{u.addEventListener("click",async()=>{await re(u.dataset.delete),await S(this,$,z).call(this),l()})})},m=()=>{c.innerHTML=i(this,q).map(f=>`
            <li>
              <div class="story-card story-card--static">
                <span class="story-card__body">
                  <strong class="story-card__name">${f.description.slice(0,40)}</strong>
                  <span class="story-card__desc">Menunggu koneksi untuk dikirim ke API</span>
                </span>
              </div>
            </li>
          `).join(""),s.textContent=i(this,q).length?`${i(this,q).length} cerita menunggu sinkronisasi`:"Tidak ada cerita di antrean offline."};document.querySelector("#sync-now").addEventListener("click",async()=>{const f=await W();s.textContent=f?`${f} cerita berhasil disinkronkan.`:"Belum ada cerita yang bisa disinkronkan (periksa koneksi).",await S(this,$,z).call(this),l(),m()}),await S(this,$,z).call(this),l(),m(),r.addEventListener("input",l),n.addEventListener("change",l)}}N=new WeakMap,q=new WeakMap,$=new WeakSet,z=async function(){y(this,N,await ne()),y(this,q,await ie())};var k,K;class Ke{constructor(e){h(this,k,null);h(this,K,null);y(this,K,e)}async render(){return`
      <section class="container">
        <p><a class="link" href="#/">Kembali ke beranda</a></p>
        <h1>Detail Cerita</h1>
        <p id="detail-status" class="status" role="status" aria-live="polite">Memuat cerita...</p>
        <article id="detail-story" class="detail" hidden></article>
      </section>
    `}async afterRender(){const e=document.querySelector("#detail-status"),a=document.querySelector("#detail-story");try{const r=await Ee(i(this,K));if(r.error||!r.story){e.textContent=r.message||"Cerita tidak ditemukan.";return}const n=r.story;if(e.hidden=!0,a.hidden=!1,a.innerHTML=`
        <img class="detail__image" src="${n.photoUrl}" alt="Foto cerita dari ${n.name}" />
        <h2 class="detail__title">${n.name}</h2>
        <p class="detail__meta"><time datetime="${n.createdAt}">${G(n.createdAt,"id-ID")}</time></p>
        <p class="detail__desc">${n.description}</p>
        <div class="detail__actions">
          <button id="save-story" class="button" type="button">Simpan ke IndexedDB</button>
          <button id="delete-story" class="button button--ghost" type="button">Hapus dari tersimpan</button>
        </div>
        <p id="save-status" class="status" role="status" aria-live="polite"></p>
        ${typeof n.lat=="number"?'<div id="detail-map" class="map map--detail" role="region" aria-label="Peta lokasi cerita"></div>':""}
      `,typeof n.lat=="number"&&typeof n.lon=="number"){y(this,k,L.map("detail-map").setView([n.lat,n.lon],13));const s={};for(const[l,m]of Object.entries(v.MAP_TILE_LAYERS))s[l]=L.tileLayer(m.url,{attribution:m.attribution,maxZoom:19});s[Object.keys(s)[0]].addTo(i(this,k)),L.control.layers(s).addTo(i(this,k)),L.marker([n.lat,n.lon]).addTo(i(this,k)).bindPopup(n.name)}const c=document.querySelector("#save-status");document.querySelector("#save-story").addEventListener("click",async()=>{await ae({id:n.id,name:n.name,description:n.description,photoUrl:n.photoUrl,lat:n.lat,lon:n.lon,createdAt:n.createdAt,savedAt:new Date().toISOString()}),c.textContent="Cerita disimpan di IndexedDB, bisa dibuka saat offline."}),document.querySelector("#delete-story").addEventListener("click",async()=>{if(!(await ne()).some(l=>l.id===n.id)){c.textContent="Cerita ini belum ada di daftar tersimpan.";return}await re(n.id),c.textContent="Cerita dihapus dari daftar tersimpan."}),R()||(document.querySelector("#save-story").disabled=!0,c.textContent="Masuk dulu untuk menyimpan cerita.")}catch{e.textContent="Terjadi kesalahan saat memuat detail cerita."}}destroy(){i(this,k)&&(i(this,k).remove(),y(this,k,null))}}k=new WeakMap,K=new WeakMap;const ue={"/":()=>new Pe,"/about":()=>new qe,"/login":()=>new xe,"/register":()=>new Te,"/add":()=>new Me,"/saved":()=>new Ne,"/story/:id":({id:t})=>new Ke(t)};function Fe(t,e={}){return(ue[t]||ue["/"])(e)}function he(t){const e=t.split("/");return{resource:e[1]||null,id:e[2]||null}}function Ve(t){let e="";return t.resource&&(e=e.concat(`/${t.resource}`)),t.id&&(e=e.concat("/:id")),e||"/"}function ye(){return location.hash.replace("#","")||"/"}function ze(){const t=ye(),e=he(t);return Ve(e)}function Ge(){const t=ye();return he(t)}var B,E,C,x,T,ge,Z;class He{constructor({navigationDrawer:e,drawerButton:a,content:r}){h(this,T);h(this,B,null);h(this,E,null);h(this,C,null);h(this,x,null);y(this,B,r),y(this,E,a),y(this,C,e),S(this,T,ge).call(this)}async renderPage(){document.startViewTransition?await document.startViewTransition(()=>S(this,T,Z).call(this)).updateCallbackDone:await S(this,T,Z).call(this)}}B=new WeakMap,E=new WeakMap,C=new WeakMap,x=new WeakMap,T=new WeakSet,ge=function(){i(this,E).addEventListener("click",()=>{const e=i(this,C).classList.toggle("open");i(this,E).setAttribute("aria-expanded",String(e))}),document.body.addEventListener("click",e=>{!i(this,C).contains(e.target)&&!i(this,E).contains(e.target)&&(i(this,C).classList.remove("open"),i(this,E).setAttribute("aria-expanded","false")),i(this,C).querySelectorAll("a").forEach(a=>{a.contains(e.target)&&(i(this,C).classList.remove("open"),i(this,E).setAttribute("aria-expanded","false"))})})},Z=async function(){const e=ze(),a=Ge();i(this,x)&&typeof i(this,x).destroy=="function"&&i(this,x).destroy();const r=Fe(e,a);y(this,x,r),i(this,B).innerHTML=await r.render(),await r.afterRender(),i(this,B).focus()};function Je(t){const e="=".repeat((4-t.length%4)%4),a=(t+e).replace(/-/g,"+").replace(/_/g,"/"),r=atob(a);return Uint8Array.from([...r].map(n=>n.charCodeAt(0)))}function be(){return"Notification"in window&&"serviceWorker"in navigator&&"PushManager"in window}async function se(){return(await navigator.serviceWorker.ready).pushManager.getSubscription()}async function Ye(){if(!be())throw new Error("Browser tidak mendukung push notification.");if(await Notification.requestPermission()!=="granted")throw new Error("Izin notifikasi ditolak.");return await(await navigator.serviceWorker.ready).pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:Je(v.VAPID_PUBLIC_KEY)})}async function We(){const t=await se();return t&&await t.unsubscribe(),!0}function Y(){const t=R();document.querySelectorAll('[data-auth="guest"]').forEach(r=>{r.hidden=t}),document.querySelectorAll('[data-auth="user"]').forEach(r=>{r.hidden=!t});const e=ke(),a=document.querySelector(".brand-name");a&&(e!=null&&e.name)&&(a.textContent=`Dicoding Story · ${e.name}`)}async function Ze(){if(!("serviceWorker"in navigator))return null;try{return await navigator.serviceWorker.register("/dicoding-story-pwa/sw.js",{scope:"/dicoding-story-pwa/"})}catch(t){return console.warn("Service worker gagal didaftarkan:",t),null}}async function Qe(){const t=document.querySelector("#push-toggle");if(!t)return;if(!be()){t.hidden=!0;return}const e=await se();t.textContent=e?"Matikan Notifikasi":"Aktifkan Notifikasi",t.dataset.subscribed=e?"true":"false"}document.addEventListener("DOMContentLoaded",async()=>{const t=new He({content:document.querySelector("#main-content"),drawerButton:document.querySelector("#drawer-button"),navigationDrawer:document.querySelector("#navigation-drawer")});await Ze(),Y(),await t.renderPage(),await Qe(),document.querySelector("#logout-button").addEventListener("click",()=>{ve(),location.hash="#/",Y()});const e=document.querySelector("#push-toggle");e&&e.addEventListener("click",async()=>{const a=e.dataset.subscribed==="true";e.disabled=!0;try{if(a){const r=await se();r&&await Ae(r),await We(),e.textContent="Aktifkan Notifikasi",e.dataset.subscribed="false"}else{const r=await Ye();await Ce(r),e.textContent="Matikan Notifikasi",e.dataset.subscribed="true"}}catch(r){alert(r.message||"Gagal mengubah langganan notifikasi.")}finally{e.disabled=!1}}),window.addEventListener("hashchange",async()=>{Y(),await t.renderPage()}),window.addEventListener("online",async()=>{const a=await W();a&&console.info(`${a} cerita offline berhasil disinkronkan.`)}),await W()});
