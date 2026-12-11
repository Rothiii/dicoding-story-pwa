var ue=a=>{throw TypeError(a)};var W=(a,e,t)=>e.has(a)||ue("Cannot "+t);var s=(a,e,t)=>(W(a,e,"read from private field"),t?t.call(a):e.get(a)),n=(a,e,t)=>e.has(a)?ue("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(a):e.set(a,t),c=(a,e,t,i)=>(W(a,e,"write to private field"),i?i.call(a,t):e.set(a,t),t),d=(a,e,t)=>(W(a,e,"access private method"),t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function t(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=t(r);fetch(r.href,o)}})();const w={BASE_URL:"https://story-api.dicoding.dev/v1",VAPID_PUBLIC_KEY:"BCCs2eonMI-6H2ctvFaWg-UYdDv387Vno_bzUzALpB442r2lCnsHmtrx8biyPi_E-1fSGABK_Qs_GlvPoJJqxbk",MAP_TILE_LAYERS:{OpenStreetMap:{url:"https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'},"Esri World Imagery":{url:"https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",attribution:"Tiles &copy; Esri, Maxar, Earthstar Geographics",maxZoom:18},OpenTopoMap:{url:"https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",attribution:"Map data &copy; OpenStreetMap contributors, SRTM | Map style &copy; OpenTopoMap (CC-BY-SA)",maxZoom:17}}};function H(a,e="en-US",t={}){return new Date(a).toLocaleDateString(e,{year:"numeric",month:"long",day:"numeric",...t})}var p,E;class Ce{constructor(){n(this,p,null);n(this,E,new Map);this.presenter=null}getTemplate(e){return e?`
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
      `}initMap(){c(this,p,L.map("story-map").setView([-2.5489,118.0149],5));const e={};for(const[t,i]of Object.entries(w.MAP_TILE_LAYERS))e[t]=L.tileLayer(i.url,{attribution:i.attribution,maxZoom:i.maxZoom||19});e[Object.keys(e)[0]].addTo(s(this,p)),L.control.layers(e).addTo(s(this,p))}bindSearch(e){document.querySelector("#story-search").addEventListener("input",t=>e(t.target.value))}bindStorySelect(e){document.querySelector("#story-list").addEventListener("click",t=>{const i=t.target.closest(".story-card");i&&e(i.dataset.id)})}showStatus(e){const t=document.querySelector("#story-status");t&&(t.textContent=e)}renderStories(e){const t=document.querySelector("#story-list");t.innerHTML=e.map(i=>`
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
        `).join("")}renderMarkers(e){s(this,E).forEach(t=>t.remove()),s(this,E).clear(),e.forEach(t=>{const i=L.marker([t.lat,t.lon]).addTo(s(this,p)).bindPopup(`<strong>${t.name}</strong><br />${t.description}<br /><em>${H(t.createdAt,"id-ID")}</em>`);i.on("click",()=>this.presenter.selectStory(t.id,{fromMap:!0})),s(this,E).set(t.id,i)}),e.length&&s(this,p).fitBounds(L.latLngBounds(e.map(t=>[t.lat,t.lon])).pad(.2))}focusStory(e,t){const i=s(this,E).get(e.id);i&&(s(this,p).flyTo([e.lat,e.lon],13,{duration:.8}),i.openPopup(),this.highlightCard(t))}highlightCard(e){document.querySelectorAll(".story-card").forEach(i=>{i.classList.toggle("story-card--active",i.dataset.id===e)});const t=document.querySelector(`.story-card[data-id="${e}"]`);t&&t.scrollIntoView({block:"nearest",behavior:"smooth"})}destroy(){s(this,p)&&(s(this,p).remove(),c(this,p,null))}}p=new WeakMap,E=new WeakMap;const ae="story:token",ie="story:user";function De({token:a,name:e,userId:t}){localStorage.setItem(ae,a),localStorage.setItem(ie,JSON.stringify({name:e,userId:t}))}function me(){return localStorage.getItem(ae)}function Ie(){try{return JSON.parse(localStorage.getItem(ie))}catch{return null}}function x(){return!!me()}function Me(){localStorage.removeItem(ae),localStorage.removeItem(ie)}const q={REGISTER:`${w.BASE_URL}/register`,LOGIN:`${w.BASE_URL}/login`,STORIES:`${w.BASE_URL}/stories`,STORY_DETAIL:a=>`${w.BASE_URL}/stories/${a}`,SUBSCRIBE:`${w.BASE_URL}/notifications/subscribe`,UNSUBSCRIBE:`${w.BASE_URL}/notifications/subscribe`};function K(){const a=me();return a?{Authorization:`Bearer ${a}`}:{}}async function Oe({name:a,email:e,password:t}){return(await fetch(q.REGISTER,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:a,email:e,password:t})})).json()}async function $e({email:a,password:e}){return(await fetch(q.LOGIN,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:a,password:e})})).json()}async function xe({page:a=1,size:e=20,location:t=1}={}){const i=new URL(q.STORIES);return i.searchParams.set("page",a),i.searchParams.set("size",e),i.searchParams.set("location",t),(await fetch(i,{headers:K()})).json()}async function Be(a){return(await fetch(q.STORY_DETAIL(a),{headers:K()})).json()}async function fe({description:a,photo:e,lat:t,lon:i}){const r=new FormData;return r.append("description",a),r.append("photo",e),t!==null&&i!==null&&(r.append("lat",t),r.append("lon",i)),(await fetch(q.STORIES,{method:"POST",headers:K(),body:r})).json()}async function Re(a){const e=a.toJSON?a.toJSON():a;return(await fetch(q.SUBSCRIBE,{method:"POST",headers:{"Content-Type":"application/json",...K()},body:JSON.stringify({endpoint:e.endpoint,keys:e.keys})})).json()}async function je(a){return(await fetch(q.UNSUBSCRIBE,{method:"DELETE",headers:{"Content-Type":"application/json",...K()},body:JSON.stringify({endpoint:a.endpoint})})).json()}var b,U;class Ue{constructor(e){n(this,b,[]);n(this,U,"");this.view=e,this.view.presenter=this}async init(){if(x()){this.view.initMap(),this.view.bindSearch(e=>this.search(e)),this.view.bindStorySelect(e=>this.selectStory(e)),this.view.showStatus("Memuat cerita...");try{const e=await xe({location:1,size:50});if(e.error){this.view.showStatus(e.message||"Gagal memuat cerita.");return}c(this,b,(e.listStory||[]).filter(t=>typeof t.lat=="number"&&typeof t.lon=="number")),this.view.renderStories(s(this,b)),this.view.renderMarkers(s(this,b)),this.view.showStatus(`${s(this,b).length} cerita ditampilkan`)}catch{this.view.showStatus("Terjadi kesalahan saat memuat cerita.")}}}search(e){c(this,U,e.toLowerCase());const t=s(this,b).filter(i=>`${i.name} ${i.description}`.toLowerCase().includes(s(this,U)));this.view.renderStories(t),this.view.showStatus(t.length?`${t.length} cerita ditampilkan`:"Tidak ada cerita yang cocok")}selectStory(e,{fromMap:t=!1}={}){const i=s(this,b).find(r=>r.id===e);if(i){if(t){this.view.highlightCard(e);return}this.view.focusStory(i,e)}}}b=new WeakMap,U=new WeakMap;class Ne{constructor(){this.view=new Ce,this.presenter=new Ue(this.view)}async render(){return this.view.getTemplate(x())}async afterRender(){await this.presenter.init()}destroy(){this.view.destroy()}}class Fe{async render(){return`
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
    `}async afterRender(){}}var Y,ye;class ge{constructor(e){n(this,Y);this.mode=e,this.presenter=null}getTemplate(){return this.mode==="login"?`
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
    `}bindSubmit(e){document.querySelector(this.mode==="login"?"#login-form":"#register-form").addEventListener("submit",i=>{i.preventDefault(),e(d(this,Y,ye).call(this))})}showError(e){document.querySelector(this.mode==="login"?"#login-status":"#register-status").textContent=e}setSubmitting(e){const t=document.querySelector(`${this.mode==="login"?"#login-form":"#register-form"} button[type="submit"]`);t&&(t.disabled=e,t.textContent=e?"Memproses...":this.mode==="login"?"Masuk":"Daftar")}}Y=new WeakSet,ye=function(){return this.mode==="login"?{email:document.querySelector("#login-email").value.trim(),password:document.querySelector("#login-password").value}:{name:document.querySelector("#register-name").value.trim(),email:document.querySelector("#register-email").value.trim(),password:document.querySelector("#register-password").value}};function se(a="Memuat..."){const e=document.querySelector("#global-loader");e&&(e.querySelector(".loader__text").textContent=a,e.hidden=!1)}function re(){const a=document.querySelector("#global-loader");a&&(a.hidden=!0)}class Ve{constructor(e){this.view=e,this.view.presenter=this}init(){this.view.bindSubmit(e=>this.submit(e))}async submit({email:e,password:t}){if(this.view.showError(""),!e||!t){this.view.showError("Email dan kata sandi wajib diisi.");return}se("Memeriksa akun..."),this.view.setSubmitting(!0);try{const i=await $e({email:e,password:t});if(i.error){this.view.showError(i.message||"Gagal masuk.");return}De(i.loginResult),location.hash="#/"}catch{this.view.showError("Terjadi kesalahan jaringan.")}finally{re(),this.view.setSubmitting(!1)}}}class Ke{constructor(){this.view=new ge("login"),this.presenter=new Ve(this.view)}async render(){return this.view.getTemplate()}async afterRender(){this.presenter.init()}}class Ge{constructor(e){this.view=e,this.view.presenter=this}init(){this.view.bindSubmit(e=>this.submit(e))}async submit({name:e,email:t,password:i}){if(this.view.showError(""),!e||!t){this.view.showError("Nama dan email wajib diisi.");return}if(i.length<8){this.view.showError("Kata sandi minimal 8 karakter.");return}se("Mendaftarkan akun..."),this.view.setSubmitting(!0);try{const r=await Oe({name:e,email:t,password:i});if(r.error){this.view.showError(r.message||"Gagal mendaftar.");return}location.hash="#/login"}catch{this.view.showError("Terjadi kesalahan jaringan.")}finally{re(),this.view.setSubmitting(!1)}}}class ze{constructor(){this.view=new ge("register"),this.presenter=new Ge(this.view)}async render(){return this.view.getTemplate()}async afterRender(){this.presenter.init()}}var g,C,v,D,I,M,m,we,be,ve,z;class He{constructor(){n(this,m);n(this,g,null);n(this,C,null);n(this,v,null);n(this,D,null);n(this,I,null);n(this,M,null);this.presenter=null}getTemplate(e){return e?`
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
      `}init(e){e&&(d(this,m,we).call(this),d(this,m,be).call(this),document.querySelector("#add-story-form").addEventListener("submit",t=>{t.preventDefault(),this.presenter.submit(d(this,m,ve).call(this))}))}showError(e){const t=document.querySelector("#add-error");t&&(t.textContent=e)}setSubmitting(e){const t=document.querySelector('#add-story-form button[type="submit"]');t&&(t.disabled=e,t.textContent=e?"Mengirim...":"Kirim Cerita")}goToSaved(){location.hash="#/saved"}destroy(){d(this,m,z).call(this),s(this,g)&&(s(this,g).remove(),c(this,g,null))}}g=new WeakMap,C=new WeakMap,v=new WeakMap,D=new WeakMap,I=new WeakMap,M=new WeakMap,m=new WeakSet,we=function(){c(this,g,L.map("pick-map").setView([-2.5489,118.0149],5));const e={};for(const[t,i]of Object.entries(w.MAP_TILE_LAYERS))e[t]=L.tileLayer(i.url,{attribution:i.attribution,maxZoom:i.maxZoom||19});e[Object.keys(e)[0]].addTo(s(this,g)),L.control.layers(e).addTo(s(this,g)),s(this,g).on("click",t=>{c(this,I,t.latlng.lat),c(this,M,t.latlng.lng),s(this,C)?s(this,C).setLatLng(t.latlng):c(this,C,L.marker(t.latlng).addTo(s(this,g))),document.querySelector("#picked-location").textContent=`Lokasi dipilih: ${s(this,I).toFixed(6)}, ${s(this,M).toFixed(6)}`})},be=function(){const e=document.querySelector("#camera-preview"),t=document.querySelector("#camera-canvas"),i=document.querySelector("#camera-result");document.querySelector("#camera-start").addEventListener("click",async()=>{try{c(this,v,await navigator.mediaDevices.getUserMedia({video:!0,audio:!1})),e.srcObject=s(this,v),e.hidden=!1,document.querySelector("#camera-capture").hidden=!1,document.querySelector("#camera-stop").hidden=!1}catch{this.showError("Kamera tidak dapat diakses. Periksa izin kamera di browser.")}}),document.querySelector("#camera-capture").addEventListener("click",()=>{s(this,v)&&(t.width=e.videoWidth,t.height=e.videoHeight,t.getContext("2d").drawImage(e,0,0),t.toBlob(r=>{c(this,D,r),i.src=URL.createObjectURL(r),i.hidden=!1,d(this,m,z).call(this)},"image/jpeg",.9))}),document.querySelector("#camera-stop").addEventListener("click",()=>d(this,m,z).call(this))},ve=function(){const e=document.querySelector("#story-photo"),t=s(this,D)instanceof Blob?new File([s(this,D)],"camera.jpg",{type:"image/jpeg"}):e.files[0];return{description:document.querySelector("#story-description").value.trim(),photo:t,lat:s(this,I),lon:s(this,M)}},z=function(){s(this,v)&&(s(this,v).getTracks().forEach(t=>t.stop()),c(this,v,null));const e=document.querySelector("#camera-preview");e&&(e.hidden=!0)};const Ye="modulepreload",Je=function(a){return"/dicoding-story-pwa/"+a},he={},We=function(e,t,i){let r=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),f=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));r=Promise.allSettled(t.map(h=>{if(h=Je(h),h in he)return;he[h]=!0;const G=h.endsWith(".css"),Te=G?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${Te}`))return;const _=document.createElement("link");if(_.rel=G?"stylesheet":Ye,G||(_.as="script"),_.crossOrigin="",_.href=h,f&&_.setAttribute("nonce",f),document.head.appendChild(_),G)return new Promise((Ae,qe)=>{_.addEventListener("load",Ae),_.addEventListener("error",()=>qe(new Error(`Unable to preload CSS for ${h}`)))})}))}function o(l){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=l,window.dispatchEvent(f),!f.defaultPrevented)throw l}return r.then(l=>{for(const f of l||[])f.status==="rejected"&&o(f.reason);return e().catch(o)})},Ze="dicoding-story",Qe=1,R="saved",j="pending";function Xe(){return new Promise((a,e)=>{const t=indexedDB.open(Ze,Qe);t.onupgradeneeded=()=>{const i=t.result;i.objectStoreNames.contains(R)||i.createObjectStore(R,{keyPath:"id"}),i.objectStoreNames.contains(j)||i.createObjectStore(j,{keyPath:"id",autoIncrement:!0})},t.onsuccess=()=>a(t.result),t.onerror=()=>e(t.error)})}function B(a,e,t){return Xe().then(i=>new Promise((r,o)=>{const l=i.transaction(a,e),f=l.objectStore(a),h=t(f);l.oncomplete=()=>{i.close(),r(h==null?void 0:h.result)},l.onerror=()=>{i.close(),o(l.error)}}))}function ne(a){return B(R,"readwrite",e=>e.put(a))}function oe(){return B(R,"readonly",a=>a.getAll())}function ce(a){return B(R,"readwrite",e=>e.delete(a))}function et(a){return B(j,"readwrite",e=>e.add(a))}function le(){return B(j,"readonly",a=>a.getAll())}function Se(a){return B(j,"readwrite",e=>e.delete(a))}const tt=Object.freeze(Object.defineProperty({__proto__:null,deletePendingStory:Se,deleteSavedStory:ce,getPendingStories:le,getSavedStories:oe,queueStory:et,saveStory:ne},Symbol.toStringTag,{value:"Module"}));let Z=!1;async function at({description:a,photo:e,lat:t,lon:i}){const{queueStory:r}=await We(async()=>{const{queueStory:o}=await Promise.resolve().then(()=>tt);return{queueStory:o}},void 0);await r({description:a,photo:e,lat:t,lon:i,createdAt:new Date().toISOString()})}async function X(){if(Z||!navigator.onLine)return 0;Z=!0;let a=0;try{const e=await le();for(const t of e)try{const i=await fe({description:t.description,photo:t.photo,lat:t.lat,lon:t.lon});if(!i.error){a+=1,await Se(t.id);const r=i.story;r&&await ne({id:r.id,name:r.name,description:r.description,photoUrl:`https://story-api.dicoding.dev/images/stories/${r.photoUrl}`,lat:r.lat,lon:r.lon,createdAt:r.createdAt,syncedAt:new Date().toISOString()})}}catch{}}finally{Z=!1}return a}var N,ee;class it{constructor(e){n(this,N);this.view=e,this.view.presenter=this}async submit({description:e,photo:t,lat:i,lon:r}){if(this.view.showError(""),e.length<5){this.view.showError("Deskripsi minimal 5 karakter.");return}if(!t){this.view.showError("Pilih foto dari galeri atau ambil foto lewat kamera.");return}if(t.size>1024*1024){this.view.showError("Ukuran foto maksimal 1MB.");return}if(this.view.setSubmitting(!0),!navigator.onLine){await d(this,N,ee).call(this,{description:e,photo:t,lat:i,lon:r});return}se("Mengirim cerita...");try{const o=await fe({description:e,photo:t,lat:i,lon:r});if(o.error){this.view.showError(o.message||"Gagal mengirim cerita.");return}location.hash="#/"}catch{await d(this,N,ee).call(this,{description:e,photo:t,lat:i,lon:r})}finally{re(),this.view.setSubmitting(!1)}}}N=new WeakSet,ee=async function(e){await at(e),this.view.goToSaved(),this.view.setSubmitting(!1)};class st{constructor(){this.view=new He,this.presenter=new it(this.view)}async render(){return this.view.getTemplate(x())}async afterRender(){this.view.init(x())}destroy(){this.view.destroy()}}class rt{constructor(){this.presenter=null}getTemplate(){return`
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
        `).join("")}showSavedStatus(e){document.querySelector("#saved-status").textContent=e}showPendingStatus(e){document.querySelector("#pending-status").textContent=e}}var F,P,V,O;class nt{constructor(e){n(this,F,[]);n(this,P,[]);n(this,V,"");n(this,O,"newest");this.view=e,this.view.presenter=this}async init(){this.view.bind({onFilter:(e,t)=>this.filter(e,t),onDelete:e=>this.remove(e),onSync:()=>this.sync()}),await this.load(),this.render(),this.renderPending()}async load(){c(this,F,await oe()),c(this,P,await le())}filter(e,t){c(this,V,e.toLowerCase()),c(this,O,t),this.render()}render(){const e=s(this,F).filter(t=>`${t.name} ${t.description}`.toLowerCase().includes(s(this,V)));e.sort((t,i)=>{if(s(this,O)==="name")return t.name.localeCompare(i.name);const r=new Date(i.createdAt)-new Date(t.createdAt);return s(this,O)==="oldest"?-r:r}),this.view.renderSaved(e),this.view.showSavedStatus(e.length?`${e.length} cerita tersimpan`:"Belum ada cerita tersimpan yang cocok.")}renderPending(){this.view.renderPending(s(this,P)),this.view.showPendingStatus(s(this,P).length?`${s(this,P).length} cerita menunggu sinkronisasi`:"Tidak ada cerita di antrean offline.")}async remove(e){await ce(e),await this.load(),this.render()}async sync(){const e=await X();this.view.showPendingStatus(e?`${e} cerita berhasil disinkronkan.`:"Belum ada cerita yang bisa disinkronkan (periksa koneksi)."),await this.load(),this.render(),this.renderPending()}}F=new WeakMap,P=new WeakMap,V=new WeakMap,O=new WeakMap;class ot{constructor(){this.view=new rt,this.presenter=new nt(this.view)}async render(){return this.view.getTemplate()}async afterRender(){await this.presenter.init()}}var y,J,ke;class ct{constructor(){n(this,J);n(this,y,null);this.presenter=null}getTemplate(){return`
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
    `,typeof e.lat=="number"&&typeof e.lon=="number"&&d(this,J,ke).call(this,e)}bindActions({onSave:e,onDelete:t}){document.querySelector("#save-story").addEventListener("click",e),document.querySelector("#delete-story").addEventListener("click",t)}setSaveStatus(e){const t=document.querySelector("#save-status");t&&(t.textContent=e)}disableSave(){const e=document.querySelector("#save-story");e&&(e.disabled=!0)}destroy(){s(this,y)&&(s(this,y).remove(),c(this,y,null))}}y=new WeakMap,J=new WeakSet,ke=function(e){c(this,y,L.map("detail-map").setView([e.lat,e.lon],13));const t={};for(const[i,r]of Object.entries(w.MAP_TILE_LAYERS))t[i]=L.tileLayer(r.url,{attribution:r.attribution,maxZoom:r.maxZoom||19});t[Object.keys(t)[0]].addTo(s(this,y)),L.control.layers(t).addTo(s(this,y)),L.marker([e.lat,e.lon]).addTo(s(this,y)).bindPopup(e.name)};var u;class lt{constructor(e,t){n(this,u,null);this.view=e,this.id=t,this.view.presenter=this}async init(){try{const e=await Be(this.id);if(e.error||!e.story){this.view.showStatus(e.message||"Cerita tidak ditemukan.");return}if(c(this,u,e.story),this.view.renderStory(s(this,u)),!x()){this.view.disableSave(),this.view.setSaveStatus("Masuk dulu untuk menyimpan cerita.");return}this.view.bindActions({onSave:()=>this.save(),onDelete:()=>this.remove()})}catch{this.view.showStatus("Terjadi kesalahan saat memuat detail cerita.")}}async save(){await ne({id:s(this,u).id,name:s(this,u).name,description:s(this,u).description,photoUrl:s(this,u).photoUrl,lat:s(this,u).lat,lon:s(this,u).lon,createdAt:s(this,u).createdAt,savedAt:new Date().toISOString()}),this.view.setSaveStatus("Cerita disimpan di IndexedDB, bisa dibuka saat offline.")}async remove(){if(!(await oe()).some(t=>t.id===s(this,u).id)){this.view.setSaveStatus("Cerita ini belum ada di daftar tersimpan.");return}await ce(s(this,u).id),this.view.setSaveStatus("Cerita dihapus dari daftar tersimpan.")}}u=new WeakMap;class dt{constructor(e){this.view=new ct,this.presenter=new lt(this.view,e)}async render(){return this.view.getTemplate()}async afterRender(){await this.presenter.init()}destroy(){this.view.destroy()}}const pe={"/":()=>new Ne,"/about":()=>new Fe,"/login":()=>new Ke,"/register":()=>new ze,"/add":()=>new st,"/saved":()=>new ot,"/story/:id":({id:a})=>new dt(a)};function ut(a,e={}){return(pe[a]||pe["/"])(e)}function _e(a){const e=a.split("/");return{resource:e[1]||null,id:e[2]||null}}function ht(a){let e="";return a.resource&&(e=e.concat(`/${a.resource}`)),a.id&&(e=e.concat("/:id")),e||"/"}function Ee(){return location.hash.replace("#","")||"/"}function pt(){const a=Ee(),e=_e(a);return ht(e)}function mt(){const a=Ee();return _e(a)}var $,S,k,T,A,Le,te;class ft{constructor({navigationDrawer:e,drawerButton:t,content:i}){n(this,A);n(this,$,null);n(this,S,null);n(this,k,null);n(this,T,null);c(this,$,i),c(this,S,t),c(this,k,e),d(this,A,Le).call(this)}async renderPage(){document.startViewTransition?await document.startViewTransition(()=>d(this,A,te).call(this)).updateCallbackDone:await d(this,A,te).call(this)}}$=new WeakMap,S=new WeakMap,k=new WeakMap,T=new WeakMap,A=new WeakSet,Le=function(){s(this,S).addEventListener("click",()=>{const e=s(this,k).classList.toggle("open");s(this,S).setAttribute("aria-expanded",String(e))}),document.body.addEventListener("click",e=>{!s(this,k).contains(e.target)&&!s(this,S).contains(e.target)&&(s(this,k).classList.remove("open"),s(this,S).setAttribute("aria-expanded","false")),s(this,k).querySelectorAll("a").forEach(t=>{t.contains(e.target)&&(s(this,k).classList.remove("open"),s(this,S).setAttribute("aria-expanded","false"))})})},te=async function(){const e=pt(),t=mt();s(this,T)&&typeof s(this,T).destroy=="function"&&s(this,T).destroy();const i=ut(e,t);c(this,T,i),s(this,$).innerHTML=await i.render(),await i.afterRender(),s(this,$).focus()};function gt(a){const e="=".repeat((4-a.length%4)%4),t=(a+e).replace(/-/g,"+").replace(/_/g,"/"),i=atob(t);return Uint8Array.from([...i].map(r=>r.charCodeAt(0)))}function Pe(){return"Notification"in window&&"serviceWorker"in navigator&&"PushManager"in window}async function de(){return(await navigator.serviceWorker.ready).pushManager.getSubscription()}async function yt(){if(!Pe())throw new Error("Browser tidak mendukung push notification.");if(await Notification.requestPermission()!=="granted")throw new Error("Izin notifikasi ditolak.");return await(await navigator.serviceWorker.ready).pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:gt(w.VAPID_PUBLIC_KEY)})}async function wt(){const a=await de();return a&&await a.unsubscribe(),!0}function Q(){const a=x();document.querySelectorAll('[data-auth="guest"]').forEach(i=>{i.hidden=a}),document.querySelectorAll('[data-auth="user"]').forEach(i=>{i.hidden=!a});const e=Ie(),t=document.querySelector(".brand-name");t&&(e!=null&&e.name)&&(t.textContent=`Dicoding Story · ${e.name}`)}async function bt(){if(!("serviceWorker"in navigator))return null;try{return await navigator.serviceWorker.register("/dicoding-story-pwa/sw.js",{scope:"/dicoding-story-pwa/"})}catch(a){return console.warn("Service worker gagal didaftarkan:",a),null}}async function vt(){const a=document.querySelector("#push-toggle");if(!a)return;if(!Pe()){a.hidden=!0;return}const e=await de();a.textContent=e?"Matikan Notifikasi":"Aktifkan Notifikasi",a.dataset.subscribed=e?"true":"false"}document.addEventListener("DOMContentLoaded",async()=>{const a=new ft({content:document.querySelector("#main-content"),drawerButton:document.querySelector("#drawer-button"),navigationDrawer:document.querySelector("#navigation-drawer")});await bt(),Q(),await a.renderPage(),await vt(),document.querySelector("#logout-button").addEventListener("click",()=>{Me(),location.hash="#/",Q()});const e=document.querySelector("#push-toggle");e&&e.addEventListener("click",async()=>{const t=e.dataset.subscribed==="true";e.disabled=!0;try{if(t){const i=await de();i&&await je(i),await wt(),e.textContent="Aktifkan Notifikasi",e.dataset.subscribed="false"}else{const i=await yt();await Re(i),e.textContent="Matikan Notifikasi",e.dataset.subscribed="true"}}catch(i){alert(i.message||"Gagal mengubah langganan notifikasi.")}finally{e.disabled=!1}}),window.addEventListener("hashchange",async()=>{Q(),await a.renderPage()}),window.addEventListener("online",async()=>{const t=await X();t&&console.info(`${t} cerita offline berhasil disinkronkan.`)}),await X()});
