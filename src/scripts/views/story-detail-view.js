import CONFIG from '../config';
import { showFormattedDate } from '../utils/index';

export default class StoryDetailView {
  #map = null;

  constructor() {
    this.presenter = null;
  }

  getTemplate() {
    return `
      <section class="container">
        <p><a class="link" href="#/">Kembali ke beranda</a></p>
        <h1>Detail Cerita</h1>
        <p id="detail-status" class="status" role="status" aria-live="polite">Memuat cerita...</p>
        <article id="detail-story" class="detail" hidden></article>
      </section>
    `;
  }

  showStatus(text) {
    const status = document.querySelector('#detail-status');
    status.hidden = false;
    status.textContent = text;
  }

  renderStory(story) {
    const status = document.querySelector('#detail-status');
    const article = document.querySelector('#detail-story');

    status.hidden = true;
    article.hidden = false;
    article.innerHTML = `
      <img class="detail__image" src="${story.photoUrl}" alt="Foto cerita dari ${story.name}" />
      <h2 class="detail__title">${story.name}</h2>
      <p class="detail__meta"><time datetime="${story.createdAt}">${showFormattedDate(story.createdAt, 'id-ID')}</time></p>
      <p class="detail__desc">${story.description}</p>
      <div class="detail__actions">
        <button id="save-story" class="button" type="button">Simpan ke IndexedDB</button>
        <button id="delete-story" class="button button--ghost" type="button">Hapus dari tersimpan</button>
      </div>
      <p id="save-status" class="status" role="status" aria-live="polite"></p>
      ${typeof story.lat === 'number' ? '<div id="detail-map" class="map map--detail" role="region" aria-label="Peta lokasi cerita"></div>' : ''}
    `;

    if (typeof story.lat === 'number' && typeof story.lon === 'number') this.#initMap(story);
  }

  #initMap(story) {
    this.#map = L.map('detail-map').setView([story.lat, story.lon], 13);
    const baseLayers = {};
    for (const [name, cfg] of Object.entries(CONFIG.MAP_TILE_LAYERS)) {
      baseLayers[name] = L.tileLayer(cfg.url, { attribution: cfg.attribution, maxZoom: cfg.maxZoom || 19 });
    }
    baseLayers[Object.keys(baseLayers)[0]].addTo(this.#map);
    L.control.layers(baseLayers).addTo(this.#map);
    L.marker([story.lat, story.lon]).addTo(this.#map).bindPopup(story.name);
  }

  bindActions({ onSave, onDelete }) {
    document.querySelector('#save-story').addEventListener('click', onSave);
    document.querySelector('#delete-story').addEventListener('click', onDelete);
  }

  setSaveStatus(text) {
    const box = document.querySelector('#save-status');
    if (box) box.textContent = text;
  }

  disableSave() {
    const button = document.querySelector('#save-story');
    if (button) button.disabled = true;
  }

  destroy() {
    if (this.#map) {
      this.#map.remove();
      this.#map = null;
    }
  }
}
