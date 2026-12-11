import { addStory } from '../../data/api';
import { isLoggedIn } from '../../utils/auth';
import { queueStoryForSync } from '../../utils/sync';
import { hideLoader, showLoader } from '../../utils/ui';
import CONFIG from '../../config';

export default class AddStoryPage {
  #map = null;
  #marker = null;
  #stream = null;
  #lat = null;
  #lon = null;

  async render() {
    if (!isLoggedIn()) {
      return `
        <section class="container">
          <h1>Tambah Cerita</h1>
          <p>Kamu harus masuk dulu sebelum menambahkan cerita.</p>
          <p><a class="button" href="#/login">Masuk</a></p>
        </section>
      `;
    }

    return `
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
    `;
  }

  async afterRender() {
    if (!isLoggedIn()) return;

    const form = document.querySelector('#add-story-form');
    const description = document.querySelector('#story-description');
    const photoInput = document.querySelector('#story-photo');
    const errorBox = document.querySelector('#add-error');
    const locationBox = document.querySelector('#picked-location');
    const video = document.querySelector('#camera-preview');
    const canvas = document.querySelector('#camera-canvas');
    const result = document.querySelector('#camera-result');

    let capturedBlob = null;

    this.#map = L.map('pick-map').setView([-2.5489, 118.0149], 5);
    const baseLayers = {};
    for (const [name, cfg] of Object.entries(CONFIG.MAP_TILE_LAYERS)) {
      baseLayers[name] = L.tileLayer(cfg.url, { attribution: cfg.attribution, maxZoom: 19 });
    }
    const firstLayer = Object.keys(baseLayers)[0];
    baseLayers[firstLayer].addTo(this.#map);
    L.control.layers(baseLayers).addTo(this.#map);

    this.#map.on('click', (event) => {
      this.#lat = event.latlng.lat;
      this.#lon = event.latlng.lng;
      if (this.#marker) {
        this.#marker.setLatLng(event.latlng);
      } else {
        this.#marker = L.marker(event.latlng).addTo(this.#map);
      }
      locationBox.textContent = `Lokasi dipilih: ${this.#lat.toFixed(6)}, ${this.#lon.toFixed(6)}`;
    });

    document.querySelector('#camera-start').addEventListener('click', async () => {
      try {
        this.#stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        video.srcObject = this.#stream;
        video.hidden = false;
        document.querySelector('#camera-capture').hidden = false;
        document.querySelector('#camera-stop').hidden = false;
      } catch {
        errorBox.textContent = 'Kamera tidak dapat diakses. Periksa izin kamera di browser.';
      }
    });

    document.querySelector('#camera-capture').addEventListener('click', () => {
      if (!this.#stream) return;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext('2d').drawImage(video, 0, 0);
      canvas.toBlob((blob) => {
        capturedBlob = blob;
        result.src = URL.createObjectURL(blob);
        result.hidden = false;
        this.#stopCamera();
        locationBox.textContent = locationBox.textContent;
      }, 'image/jpeg', 0.9);
    });

    document.querySelector('#camera-stop').addEventListener('click', () => this.#stopCamera());

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      errorBox.textContent = '';

      const text = description.value.trim();
      if (text.length < 5) {
        errorBox.textContent = 'Deskripsi minimal 5 karakter.';
        description.focus();
        return;
      }

      const photoFile =
        capturedBlob instanceof Blob
          ? new File([capturedBlob], 'camera.jpg', { type: 'image/jpeg' })
          : photoInput.files[0];

      if (!photoFile) {
        errorBox.textContent = 'Pilih foto dari galeri atau ambil foto lewat kamera.';
        photoInput.focus();
        return;
      }

      if (photoFile.size > 1024 * 1024) {
        errorBox.textContent = 'Ukuran foto maksimal 1MB.';
        return;
      }

      const button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      button.textContent = 'Mengirim...';
      showLoader('Mengirim cerita...');

      if (!navigator.onLine) {
        await queueStoryForSync({ description: text, photo: photoFile, lat: this.#lat, lon: this.#lon });
        errorBox.textContent = '';
        alert('Kamu sedang offline. Cerita disimpan di antrean dan dikirim otomatis saat online.');
        location.hash = '#/saved';
        button.disabled = false;
        button.textContent = 'Kirim Cerita';
        return;
      }

      try {
        const response = await addStory({
          description: text,
          photo: photoFile,
          lat: this.#lat,
          lon: this.#lon,
        });

        if (response.error) {
          errorBox.textContent = response.message || 'Gagal mengirim cerita.';
          return;
        }

        location.hash = '#/';
      } catch {
        await queueStoryForSync({ description: text, photo: photoFile, lat: this.#lat, lon: this.#lon });
        alert('Koneksi gagal. Cerita disimpan di antrean offline dan akan dikirim otomatis.');
        location.hash = '#/saved';
      } finally {
        hideLoader();
        button.disabled = false;
        button.textContent = 'Kirim Cerita';
      }
    });
  }

  #stopCamera() {
    if (this.#stream) {
      this.#stream.getTracks().forEach((track) => track.stop());
      this.#stream = null;
    }
    const video = document.querySelector('#camera-preview');
    if (video) video.hidden = true;
  }

  destroy() {
    this.#stopCamera();
    if (this.#map) {
      this.#map.remove();
      this.#map = null;
    }
  }
}
