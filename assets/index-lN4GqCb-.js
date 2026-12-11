var ue=a=>{throw TypeError(a)};var J=(a,e,t)=>e.has(a)||ue("Cannot "+t);var s=(a,e,t)=>(J(a,e,"read from private field"),t?t.call(a):e.get(a)),n=(a,e,t)=>e.has(a)?ue("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(a):e.set(a,t),l=(a,e,t,i)=>(J(a,e,"write to private field"),i?i.call(a,t):e.set(a,t),t),d=(a,e,t)=>(J(a,e,"access private method"),t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function t(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=t(r);fetch(r.href,o)}})();const b={BASE_URL:"https://story-api.dicoding.dev/v1",VAPID_PUBLIC_KEY:"BCCs2eonMI-6H2ctvFaWg-UYdDv387Vno_bzUzALpB442r2lCnsHmtrx8biyPi_E-1fSGABK_Qs_GlvPoJJqxbk",MAP_TILE_LAYERS:{OpenStreetMap:{url:"https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'},"Esri World Imagery":{url:"https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",attribution:"Tiles &copy; Esri, Maxar, Earthstar Geographics",maxZoom:18},OpenTopoMap:{url:"https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",attribution:"Map data &copy; OpenStreetMap contributors, SRTM | Map style &copy; OpenTopoMap (CC-BY-SA)",maxZoom:17}}};function H(a,e="en-US",t={}){return new Date(a).toLocaleDateString(e,{year:"numeric",month:"long",day:"numeric",...t})}var p,P;class Me{constructor(){n(this,p,null);n(this,P,new Map);this.presenter=null}getTemplate(e){return e?`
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
      `}initMap(){l(this,p,L.map("story-map").setView([-2.5489,118.0149],5));const e={};for(const[t,i]of Object.entries(b.MAP_TILE_LAYERS))e[t]=L.tileLayer(i.url,{attribution:i.attribution,maxZoom:i.maxZoom||19});e[Object.keys(e)[0]].addTo(s(this,p)),L.control.layers(e).addTo(s(this,p))}bindSearch(e){document.querySelector("#story-search").addEventListener("input",t=>e(t.target.value))}bindStorySelect(e){document.querySelector("#story-list").addEventListener("click",t=>{const i=t.target.closest(".story-card");i&&e(i.dataset.id)})}showStatus(e){const t=document.querySelector("#story-status");t&&(t.textContent=e)}renderStories(e){const t=document.querySelector("#story-list");t.innerHTML=e.map(i=>`
          <li>
            <button class="story-card" type="button" data-id="${i.id}">
              <img class="story-card__image" src="${i.photoUrl}" alt="Foto cerita dari ${i.name}" loading="lazy" />
              <span class="story-card__body">
                <strong class="story-card__name">${i.name}</strong>
                <span class="story-card__desc">${i.description}</span>
                <time class="story-card__date" datetime="${i.createdAt}">${H(i.createdAt,"id-ID")}</time>
              </span>
            </button>
          </li>
        `).join("")}renderMarkers(e){s(this,P).forEach(t=>t.remove()),s(this,P).clear(),e.forEach(t=>{const i=L.marker([t.lat,t.lon]).addTo(s(this,p)).bindPopup(`<strong>${t.name}</strong><br />${t.description}<br /><em>${H(t.createdAt,"id-ID")}</em>`);i.on("click",()=>this.presenter.selectStory(t.id,{fromMap:!0})),s(this,P).set(t.id,i)}),e.length&&s(this,p).fitBounds(L.latLngBounds(e.map(t=>[t.lat,t.lon])).pad(.2))}focusStory(e,t){const i=s(this,P).get(e.id);i&&(s(this,p).flyTo([e.lat,e.lon],13,{duration:.8}),i.openPopup(),this.highlightCard(t))}highlightCard(e){document.querySelectorAll(".story-card").forEach(i=>{i.classList.toggle("story-card--active",i.dataset.id===e)});const t=document.querySelector(`.story-card[data-id="${e}"]`);t&&t.scrollIntoView({block:"nearest",behavior:"smooth"})}destroy(){s(this,p)&&(s(this,p).remove(),l(this,p,null))}}p=new WeakMap,P=new WeakMap;const ie="story:token",fe="story:user";function Oe({token:a,name:e,userId:t}){localStorage.setItem(ie,a),localStorage.setItem(fe,JSON.stringify({name:e,userId:t}))}function ge(){return localStorage.getItem(ie)}function x(){return!!ge()}function $e(){localStorage.removeItem(ie),localStorage.removeItem(fe)}const q={REGISTER:`${b.BASE_URL}/register`,LOGIN:`${b.BASE_URL}/login`,STORIES:`${b.BASE_URL}/stories`,STORY_DETAIL:a=>`${b.BASE_URL}/stories/${a}`,SUBSCRIBE:`${b.BASE_URL}/notifications/subscribe`,UNSUBSCRIBE:`${b.BASE_URL}/notifications/subscribe`};function K(){const a=ge();return a?{Authorization:`Bearer ${a}`}:{}}async function xe({name:a,email:e,password:t}){return(await fetch(q.REGISTER,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:a,email:e,password:t})})).json()}async function Be({email:a,password:e}){return(await fetch(q.LOGIN,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:a,password:e})})).json()}async function Re({page:a=1,size:e=20,location:t=1}={}){const i=new URL(q.STORIES);return i.searchParams.set("page",a),i.searchParams.set("size",e),i.searchParams.set("location",t),(await fetch(i,{headers:K()})).json()}async function je(a){return(await fetch(q.STORY_DETAIL(a),{headers:K()})).json()}async function ye({description:a,photo:e,lat:t,lon:i}){const r=new FormData;return r.append("description",a),r.append("photo",e),t!==null&&i!==null&&(r.append("lat",t),r.append("lon",i)),(await fetch(q.STORIES,{method:"POST",headers:K(),body:r})).json()}async function Ue(a){const e=a.toJSON?a.toJSON():a;return(await fetch(q.SUBSCRIBE,{method:"POST",headers:{"Content-Type":"application/json",...K()},body:JSON.stringify({endpoint:e.endpoint,keys:e.keys})})).json()}async function Ne(a){return(await fetch(q.UNSUBSCRIBE,{method:"DELETE",headers:{"Content-Type":"application/json",...K()},body:JSON.stringify({endpoint:a.endpoint})})).json()}var v,U;class Fe{constructor(e){n(this,v,[]);n(this,U,"");this.view=e,this.view.presenter=this}async init(){if(x()){this.view.initMap(),this.view.bindSearch(e=>this.search(e)),this.view.bindStorySelect(e=>this.selectStory(e)),this.view.showStatus("Memuat cerita...");try{const e=await Re({location:1,size:50});if(e.error){this.view.showStatus(e.message||"Gagal memuat cerita.");return}l(this,v,(e.listStory||[]).filter(t=>typeof t.lat=="number"&&typeof t.lon=="number")),this.view.renderStories(s(this,v)),this.view.renderMarkers(s(this,v)),this.view.showStatus(`${s(this,v).length} cerita ditampilkan`)}catch{this.view.showStatus("Terjadi kesalahan saat memuat cerita.")}}}search(e){l(this,U,e.toLowerCase());const t=s(this,v).filter(i=>`${i.name} ${i.description}`.toLowerCase().includes(s(this,U)));this.view.renderStories(t),this.view.showStatus(t.length?`${t.length} cerita ditampilkan`:"Tidak ada cerita yang cocok")}selectStory(e,{fromMap:t=!1}={}){const i=s(this,v).find(r=>r.id===e);if(i){if(t){this.view.highlightCard(e);return}this.view.focusStory(i,e)}}}v=new WeakMap,U=new WeakMap;class Ve{constructor(){this.view=new Me,this.presenter=new Fe(this.view)}async render(){return this.view.getTemplate(x())}async afterRender(){await this.presenter.init()}destroy(){this.view.destroy()}}class Ke{async render(){return`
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
    `}async afterRender(){}}var W,be;class we{constructor(e){n(this,W);this.mode=e,this.presenter=null}getTemplate(){return this.mode==="login"?`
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
      `:`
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
    `}bindSubmit(e){document.querySelector(this.mode==="login"?"#login-form":"#register-form").addEventListener("submit",i=>{i.preventDefault(),e(d(this,W,be).call(this))})}showError(e){document.querySelector(this.mode==="login"?"#login-status":"#register-status").textContent=e}setSubmitting(e){const t=document.querySelector(`${this.mode==="login"?"#login-form":"#register-form"} button[type="submit"]`);t&&(t.disabled=e,t.textContent=e?"Memproses...":this.mode==="login"?"Masuk":"Daftar")}}W=new WeakSet,be=function(){return this.mode==="login"?{email:document.querySelector("#login-email").value.trim(),password:document.querySelector("#login-password").value}:{name:document.querySelector("#register-name").value.trim(),email:document.querySelector("#register-email").value.trim(),password:document.querySelector("#register-password").value}};function se(a="Memuat..."){const e=document.querySelector("#global-loader");e&&(e.querySelector(".loader__text").textContent=a,e.hidden=!1)}function re(){const a=document.querySelector("#global-loader");a&&(a.hidden=!0)}let he=null;function Ge(a){const e=document.querySelector("#toast");e&&(e.textContent=a,e.hidden=!1,clearTimeout(he),he=setTimeout(()=>{e.hidden=!0},4e3))}class ze{constructor(e){this.view=e,this.view.presenter=this}init(){this.view.bindSubmit(e=>this.submit(e))}async submit({email:e,password:t}){if(this.view.showError(""),!e||!t){this.view.showError("Email dan kata sandi wajib diisi.");return}se("Memeriksa akun..."),this.view.setSubmitting(!0);try{const i=await Be({email:e,password:t});if(i.error){this.view.showError(i.message||"Gagal masuk.");return}Oe(i.loginResult),location.hash="#/"}catch{this.view.showError("Terjadi kesalahan jaringan.")}finally{re(),this.view.setSubmitting(!1)}}}class He{constructor(){this.view=new we("login"),this.presenter=new ze(this.view)}async render(){return this.view.getTemplate()}async afterRender(){this.presenter.init()}}class We{constructor(e){this.view=e,this.view.presenter=this}init(){this.view.bindSubmit(e=>this.submit(e))}async submit({name:e,email:t,password:i}){if(this.view.showError(""),!e||!t){this.view.showError("Nama dan email wajib diisi.");return}if(i.length<8){this.view.showError("Kata sandi minimal 8 karakter.");return}se("Mendaftarkan akun..."),this.view.setSubmitting(!0);try{const r=await xe({name:e,email:t,password:i});if(r.error){this.view.showError(r.message||"Gagal mendaftar.");return}location.hash="#/login"}catch{this.view.showError("Terjadi kesalahan jaringan.")}finally{re(),this.view.setSubmitting(!1)}}}class Ye{constructor(){this.view=new we("register"),this.presenter=new We(this.view)}async render(){return this.view.getTemplate()}async afterRender(){this.presenter.init()}}var g,C,S,D,I,M,m,ve,Se,ke,z;class Je{constructor(){n(this,m);n(this,g,null);n(this,C,null);n(this,S,null);n(this,D,null);n(this,I,null);n(this,M,null);this.presenter=null}getTemplate(e){return e?`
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
      `}init(e){e&&(d(this,m,ve).call(this),d(this,m,Se).call(this),document.querySelector("#add-story-form").addEventListener("submit",t=>{t.preventDefault(),this.presenter.submit(d(this,m,ke).call(this))}))}showError(e){const t=document.querySelector("#add-error");t&&(t.textContent=e)}setSubmitting(e){const t=document.querySelector('#add-story-form button[type="submit"]');t&&(t.disabled=e,t.textContent=e?"Mengirim...":"Kirim Cerita")}goToSaved(){location.hash="#/saved"}destroy(){d(this,m,z).call(this),s(this,g)&&(s(this,g).remove(),l(this,g,null))}}g=new WeakMap,C=new WeakMap,S=new WeakMap,D=new WeakMap,I=new WeakMap,M=new WeakMap,m=new WeakSet,ve=function(){l(this,g,L.map("pick-map").setView([-2.5489,118.0149],5));const e={};for(const[t,i]of Object.entries(b.MAP_TILE_LAYERS))e[t]=L.tileLayer(i.url,{attribution:i.attribution,maxZoom:i.maxZoom||19});e[Object.keys(e)[0]].addTo(s(this,g)),L.control.layers(e).addTo(s(this,g)),s(this,g).on("click",t=>{l(this,I,t.latlng.lat),l(this,M,t.latlng.lng),s(this,C)?s(this,C).setLatLng(t.latlng):l(this,C,L.marker(t.latlng).addTo(s(this,g))),document.querySelector("#picked-location").textContent=`Lokasi dipilih: ${s(this,I).toFixed(6)}, ${s(this,M).toFixed(6)}`})},Se=function(){const e=document.querySelector("#camera-preview"),t=document.querySelector("#camera-canvas"),i=document.querySelector("#camera-result");document.querySelector("#camera-start").addEventListener("click",async()=>{try{l(this,S,await navigator.mediaDevices.getUserMedia({video:!0,audio:!1})),e.srcObject=s(this,S),e.hidden=!1,document.querySelector("#camera-capture").hidden=!1,document.querySelector("#camera-stop").hidden=!1}catch{this.showError("Kamera tidak dapat diakses. Periksa izin kamera di browser.")}}),document.querySelector("#camera-capture").addEventListener("click",()=>{s(this,S)&&(t.width=e.videoWidth,t.height=e.videoHeight,t.getContext("2d").drawImage(e,0,0),t.toBlob(r=>{l(this,D,r),i.src=URL.createObjectURL(r),i.hidden=!1,d(this,m,z).call(this)},"image/jpeg",.9))}),document.querySelector("#camera-stop").addEventListener("click",()=>d(this,m,z).call(this))},ke=function(){const e=document.querySelector("#story-photo"),t=s(this,D)instanceof Blob?new File([s(this,D)],"camera.jpg",{type:"image/jpeg"}):e.files[0];return{description:document.querySelector("#story-description").value.trim(),photo:t,lat:s(this,I),lon:s(this,M)}},z=function(){s(this,S)&&(s(this,S).getTracks().forEach(t=>t.stop()),l(this,S,null));const e=document.querySelector("#camera-preview");e&&(e.hidden=!0)};const Ze="modulepreload",Qe=function(a){return"/dicoding-story-pwa/"+a},pe={},Xe=function(e,t,i){let r=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const c=document.querySelector("meta[property=csp-nonce]"),f=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));r=Promise.allSettled(t.map(h=>{if(h=Qe(h),h in pe)return;pe[h]=!0;const G=h.endsWith(".css"),Ce=G?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${Ce}`))return;const E=document.createElement("link");if(E.rel=G?"stylesheet":Ze,G||(E.as="script"),E.crossOrigin="",E.href=h,f&&E.setAttribute("nonce",f),document.head.appendChild(E),G)return new Promise((De,Ie)=>{E.addEventListener("load",De),E.addEventListener("error",()=>Ie(new Error(`Unable to preload CSS for ${h}`)))})}))}function o(c){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=c,window.dispatchEvent(f),!f.defaultPrevented)throw c}return r.then(c=>{for(const f of c||[])f.status==="rejected"&&o(f.reason);return e().catch(o)})},et="dicoding-story",tt=1,R="saved",j="pending";function at(){return new Promise((a,e)=>{const t=indexedDB.open(et,tt);t.onupgradeneeded=()=>{const i=t.result;i.objectStoreNames.contains(R)||i.createObjectStore(R,{keyPath:"id"}),i.objectStoreNames.contains(j)||i.createObjectStore(j,{keyPath:"id",autoIncrement:!0})},t.onsuccess=()=>a(t.result),t.onerror=()=>e(t.error)})}function B(a,e,t){return at().then(i=>new Promise((r,o)=>{const c=i.transaction(a,e),f=c.objectStore(a),h=t(f);c.oncomplete=()=>{i.close(),r(h==null?void 0:h.result)},c.onerror=()=>{i.close(),o(c.error)}}))}function ne(a){return B(R,"readwrite",e=>e.put(a))}function oe(){return B(R,"readonly",a=>a.getAll())}function le(a){return B(R,"readwrite",e=>e.delete(a))}function it(a){return B(j,"readwrite",e=>e.add(a))}function ce(){return B(j,"readonly",a=>a.getAll())}function _e(a){return B(j,"readwrite",e=>e.delete(a))}const st=Object.freeze(Object.defineProperty({__proto__:null,deletePendingStory:_e,deleteSavedStory:le,getPendingStories:ce,getSavedStories:oe,queueStory:it,saveStory:ne},Symbol.toStringTag,{value:"Module"}));let Z=!1;async function rt({description:a,photo:e,lat:t,lon:i}){const{queueStory:r}=await Xe(async()=>{const{queueStory:o}=await Promise.resolve().then(()=>st);return{queueStory:o}},void 0);await r({description:a,photo:e,lat:t,lon:i,createdAt:new Date().toISOString()})}async function X(){if(Z||!navigator.onLine)return 0;Z=!0;let a=0;try{const e=await ce();for(const t of e)try{const i=await ye({description:t.description,photo:t.photo,lat:t.lat,lon:t.lon});if(!i.error){a+=1,await _e(t.id);const r=i.story;r&&await ne({id:r.id,name:r.name,description:r.description,photoUrl:`https://story-api.dicoding.dev/images/stories/${r.photoUrl}`,lat:r.lat,lon:r.lon,createdAt:r.createdAt,syncedAt:new Date().toISOString()})}}catch{}}finally{Z=!1}return a}var N,ee;class nt{constructor(e){n(this,N);this.view=e,this.view.presenter=this}async submit({description:e,photo:t,lat:i,lon:r}){if(this.view.showError(""),e.length<5){this.view.showError("Deskripsi minimal 5 karakter.");return}if(!t){this.view.showError("Pilih foto dari galeri atau ambil foto lewat kamera.");return}if(t.size>1024*1024){this.view.showError("Ukuran foto maksimal 1MB.");return}if(this.view.setSubmitting(!0),!navigator.onLine){await d(this,N,ee).call(this,{description:e,photo:t,lat:i,lon:r});return}se("Mengirim cerita...");try{const o=await ye({description:e,photo:t,lat:i,lon:r});if(o.error){this.view.showError(o.message||"Gagal mengirim cerita.");return}location.hash="#/"}catch{await d(this,N,ee).call(this,{description:e,photo:t,lat:i,lon:r})}finally{re(),this.view.setSubmitting(!1)}}}N=new WeakSet,ee=async function(e){await rt(e),this.view.goToSaved(),this.view.setSubmitting(!1)};class ot{constructor(){this.view=new Je,this.presenter=new nt(this.view)}async render(){return this.view.getTemplate(x())}async afterRender(){this.view.init(x())}destroy(){this.view.destroy()}}class lt{constructor(){this.presenter=null}getTemplate(){return`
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
    `}bind(e){const t=document.querySelector("#saved-search"),i=document.querySelector("#saved-sort");t.addEventListener("input",()=>e.onFilter(t.value,i.value)),i.addEventListener("change",()=>e.onFilter(t.value,i.value)),document.querySelector("#sync-now").addEventListener("click",()=>e.onSync()),document.querySelector("#saved-list").addEventListener("click",r=>{const o=r.target.closest("[data-delete]");o&&e.onDelete(o.dataset.delete)})}renderSaved(e){const t=document.querySelector("#saved-list");t.innerHTML=e.map(i=>`
          <li>
            <div class="story-card story-card--static">
              <img class="story-card__image" src="${i.photoUrl}" alt="Foto cerita dari ${i.name}" loading="lazy" />
              <span class="story-card__body">
                <strong class="story-card__name">${i.name}</strong>
                <span class="story-card__desc">${i.description}</span>
                <time class="story-card__date" datetime="${i.createdAt}">${H(i.createdAt,"id-ID")}</time>
                <button class="button button--ghost" type="button" data-delete="${i.id}">Hapus</button>
              </span>
            </div>
          </li>
        `).join("")}renderPending(e){document.querySelector("#pending-list").innerHTML=e.map(t=>`
          <li>
            <div class="story-card story-card--static">
              <span class="story-card__body">
                <strong class="story-card__name">${t.description.slice(0,40)}</strong>
                <span class="story-card__desc">Menunggu koneksi untuk dikirim ke API</span>
              </span>
            </div>
          </li>
        `).join("")}showSavedStatus(e){document.querySelector("#saved-status").textContent=e}showPendingStatus(e){document.querySelector("#pending-status").textContent=e}}var F,T,V,O;class ct{constructor(e){n(this,F,[]);n(this,T,[]);n(this,V,"");n(this,O,"newest");this.view=e,this.view.presenter=this}async init(){this.view.bind({onFilter:(e,t)=>this.filter(e,t),onDelete:e=>this.remove(e),onSync:()=>this.sync()}),await this.load(),this.render(),this.renderPending()}async load(){l(this,F,await oe()),l(this,T,await ce())}filter(e,t){l(this,V,e.toLowerCase()),l(this,O,t),this.render()}render(){const e=s(this,F).filter(t=>`${t.name} ${t.description}`.toLowerCase().includes(s(this,V)));e.sort((t,i)=>{if(s(this,O)==="name")return t.name.localeCompare(i.name);const r=new Date(i.createdAt)-new Date(t.createdAt);return s(this,O)==="oldest"?-r:r}),this.view.renderSaved(e),this.view.showSavedStatus(e.length?`${e.length} cerita tersimpan`:"Belum ada cerita tersimpan yang cocok.")}renderPending(){this.view.renderPending(s(this,T)),this.view.showPendingStatus(s(this,T).length?`${s(this,T).length} cerita menunggu sinkronisasi`:"Tidak ada cerita di antrean offline.")}async remove(e){await le(e),await this.load(),this.render()}async sync(){const e=await X();this.view.showPendingStatus(e?`${e} cerita berhasil disinkronkan.`:"Belum ada cerita yang bisa disinkronkan (periksa koneksi)."),await this.load(),this.render(),this.renderPending()}}F=new WeakMap,T=new WeakMap,V=new WeakMap,O=new WeakMap;class dt{constructor(){this.view=new lt,this.presenter=new ct(this.view)}async render(){return this.view.getTemplate()}async afterRender(){await this.presenter.init()}}var y,Y,Ee;class ut{constructor(){n(this,Y);n(this,y,null);this.presenter=null}getTemplate(){return`
      <section class="container">
        <p><a class="link" href="#/">Kembali ke beranda</a></p>
        <h1>Detail Cerita</h1>
        <p id="detail-status" class="status" role="status" aria-live="polite">Memuat cerita...</p>
        <article id="detail-story" class="detail" hidden></article>
      </section>
    `}showStatus(e){const t=document.querySelector("#detail-status");t.hidden=!1,t.textContent=e}renderStory(e){const t=document.querySelector("#detail-status"),i=document.querySelector("#detail-story");t.hidden=!0,i.hidden=!1,i.innerHTML=`
      <img class="detail__image" src="${e.photoUrl}" alt="Foto cerita dari ${e.name}" />
      <h2 class="detail__title">${e.name}</h2>
      <p class="detail__meta"><time datetime="${e.createdAt}">${H(e.createdAt,"id-ID")}</time></p>
      <p class="detail__desc">${e.description}</p>
      <div class="detail__actions">
        <button id="save-story" class="button" type="button">Simpan ke IndexedDB</button>
        <button id="delete-story" class="button button--ghost" type="button">Hapus dari tersimpan</button>
      </div>
      <p id="save-status" class="status" role="status" aria-live="polite"></p>
      ${typeof e.lat=="number"?'<div id="detail-map" class="map map--detail" role="region" aria-label="Peta lokasi cerita"></div>':""}
    `,typeof e.lat=="number"&&typeof e.lon=="number"&&d(this,Y,Ee).call(this,e)}bindActions({onSave:e,onDelete:t}){document.querySelector("#save-story").addEventListener("click",e),document.querySelector("#delete-story").addEventListener("click",t)}setSaveStatus(e){const t=document.querySelector("#save-status");t&&(t.textContent=e)}disableSave(){const e=document.querySelector("#save-story");e&&(e.disabled=!0)}destroy(){s(this,y)&&(s(this,y).remove(),l(this,y,null))}}y=new WeakMap,Y=new WeakSet,Ee=function(e){l(this,y,L.map("detail-map").setView([e.lat,e.lon],13));const t={};for(const[i,r]of Object.entries(b.MAP_TILE_LAYERS))t[i]=L.tileLayer(r.url,{attribution:r.attribution,maxZoom:r.maxZoom||19});t[Object.keys(t)[0]].addTo(s(this,y)),L.control.layers(t).addTo(s(this,y)),L.marker([e.lat,e.lon]).addTo(s(this,y)).bindPopup(e.name)};var u;class ht{constructor(e,t){n(this,u,null);this.view=e,this.id=t,this.view.presenter=this}async init(){try{const e=await je(this.id);if(e.error||!e.story){this.view.showStatus(e.message||"Cerita tidak ditemukan.");return}if(l(this,u,e.story),this.view.renderStory(s(this,u)),!x()){this.view.disableSave(),this.view.setSaveStatus("Masuk dulu untuk menyimpan cerita.");return}this.view.bindActions({onSave:()=>this.save(),onDelete:()=>this.remove()})}catch{this.view.showStatus("Terjadi kesalahan saat memuat detail cerita.")}}async save(){await ne({id:s(this,u).id,name:s(this,u).name,description:s(this,u).description,photoUrl:s(this,u).photoUrl,lat:s(this,u).lat,lon:s(this,u).lon,createdAt:s(this,u).createdAt,savedAt:new Date().toISOString()}),this.view.setSaveStatus("Cerita disimpan di IndexedDB, bisa dibuka saat offline.")}async remove(){if(!(await oe()).some(t=>t.id===s(this,u).id)){this.view.setSaveStatus("Cerita ini belum ada di daftar tersimpan.");return}await le(s(this,u).id),this.view.setSaveStatus("Cerita dihapus dari daftar tersimpan.")}}u=new WeakMap;class pt{constructor(e){this.view=new ut,this.presenter=new ht(this.view,e)}async render(){return this.view.getTemplate()}async afterRender(){await this.presenter.init()}destroy(){this.view.destroy()}}const me={"/":()=>new Ve,"/about":()=>new Ke,"/login":()=>new He,"/register":()=>new Ye,"/add":()=>new ot,"/saved":()=>new dt,"/story/:id":({id:a})=>new pt(a)};function mt(a,e={}){return(me[a]||me["/"])(e)}function Le(a){const e=a.split("/");return{resource:e[1]||null,id:e[2]||null}}function ft(a){let e="";return a.resource&&(e=e.concat(`/${a.resource}`)),a.id&&(e=e.concat("/:id")),e||"/"}function Pe(){return location.hash.replace("#","")||"/"}function gt(){const a=Pe(),e=Le(a);return ft(e)}function yt(){const a=Pe();return Le(a)}var $,k,w,A,_,Te,te,Ae;class wt{constructor({navigationDrawer:e,drawerButton:t,content:i}){n(this,_);n(this,$,null);n(this,k,null);n(this,w,null);n(this,A,null);l(this,$,i),l(this,k,t),l(this,w,e),d(this,_,Te).call(this)}async renderPage(){document.startViewTransition?await document.startViewTransition(()=>d(this,_,te).call(this)).updateCallbackDone:await d(this,_,te).call(this)}}$=new WeakMap,k=new WeakMap,w=new WeakMap,A=new WeakMap,_=new WeakSet,Te=function(){s(this,k).addEventListener("click",()=>{const e=s(this,w).classList.toggle("open");s(this,k).setAttribute("aria-expanded",String(e))}),document.body.addEventListener("click",e=>{!s(this,w).contains(e.target)&&!s(this,k).contains(e.target)&&(s(this,w).classList.remove("open"),s(this,k).setAttribute("aria-expanded","false")),s(this,w).querySelectorAll("a").forEach(t=>{t.contains(e.target)&&(s(this,w).classList.remove("open"),s(this,k).setAttribute("aria-expanded","false"))})})},te=async function(){const e=gt(),t=yt();s(this,A)&&typeof s(this,A).destroy=="function"&&s(this,A).destroy();const i=mt(e,t);l(this,A,i),s(this,$).innerHTML=await i.render(),await i.afterRender(),s(this,$).focus(),d(this,_,Ae).call(this)},Ae=function(){const e=location.hash||"#/";let t="home";e.startsWith("#/saved")?t="saved":e.startsWith("#/add")?t="add":e.startsWith("#/about")&&(t="about"),s(this,w).querySelectorAll("[data-nav]").forEach(i=>{i.dataset.nav===t?i.setAttribute("aria-current","page"):i.removeAttribute("aria-current")})};function bt(a){const e="=".repeat((4-a.length%4)%4),t=(a+e).replace(/-/g,"+").replace(/_/g,"/"),i=atob(t);return Uint8Array.from([...i].map(r=>r.charCodeAt(0)))}function qe(){return"Notification"in window&&"serviceWorker"in navigator&&"PushManager"in window}async function de(){return(await navigator.serviceWorker.ready).pushManager.getSubscription()}async function vt(){if(!qe())throw new Error("Browser tidak mendukung push notification.");if(await Notification.requestPermission()!=="granted")throw new Error("Izin notifikasi ditolak.");return await(await navigator.serviceWorker.ready).pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:bt(b.VAPID_PUBLIC_KEY)})}async function St(){const a=await de();return a&&await a.unsubscribe(),!0}function Q(){const a=x();document.querySelectorAll('[data-auth="guest"]').forEach(e=>{e.hidden=a}),document.querySelectorAll('[data-auth="user"]').forEach(e=>{e.hidden=!a})}async function kt(){if(!("serviceWorker"in navigator))return null;try{return await navigator.serviceWorker.register("/dicoding-story-pwa/sw.js",{scope:"/dicoding-story-pwa/"})}catch(a){return console.warn("Service worker gagal didaftarkan:",a),null}}function ae(a,e){const t=a.querySelector(".nav-label");t?t.textContent=e:a.textContent=e}async function _t(){const a=document.querySelector("#push-toggle");if(!a)return;if(!qe()){a.hidden=!0;return}const e=await de();ae(a,e?"Matikan Notifikasi":"Aktifkan Notifikasi"),a.dataset.subscribed=e?"true":"false"}document.addEventListener("DOMContentLoaded",async()=>{const a=new wt({content:document.querySelector("#main-content"),drawerButton:document.querySelector("#drawer-button"),navigationDrawer:document.querySelector("#navigation-drawer")});await kt(),Q(),await a.renderPage(),await _t(),document.querySelector("#logout-button").addEventListener("click",()=>{$e(),location.hash="#/",Q()});const e=document.querySelector("#push-toggle");e&&e.addEventListener("click",async()=>{const t=e.dataset.subscribed==="true";e.disabled=!0;try{if(t){const i=await de();i&&await Ne(i),await St(),ae(e,"Aktifkan Notifikasi"),e.dataset.subscribed="false"}else{const i=await vt();await Ue(i),ae(e,"Matikan Notifikasi"),e.dataset.subscribed="true"}}catch(i){Ge(i.message||"Gagal mengubah langganan notifikasi.")}finally{e.disabled=!1}}),window.addEventListener("hashchange",async()=>{Q(),await a.renderPage()}),window.addEventListener("online",async()=>{const t=await X();t&&console.info(`${t} cerita offline berhasil disinkronkan.`)}),await X()});
