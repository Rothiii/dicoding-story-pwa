import CONFIG from '../config';
import { showFormattedDate } from '../utils/index';

// View: hanya urusan DOM. Tidak ada logika data di sini.
export default class HomeView {
  #map = null;
  #markers = new Map();

  constructor() {
    this.presenter = null;
  }

  getTemplate(loggedIn) {
    if (!loggedIn) {
      return `
        <section class="container">
          <h1>Berbagi Cerita</h1>
          <p>Masuk dulu untuk melihat cerita dari komunitas.</p>
          <p><a class="button" href="#/login">Masuk</a> <a class="button button--ghost" href="#/register">Daftar</a></p>
        </section>
      `;
    }

    return `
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
    `;
  }

  initMap() {
    this.#map = L.map('story-map').setView([-2.5489, 118.0149], 5);
    const baseLayers = {};
    for (const [name, cfg] of Object.entries(CONFIG.MAP_TILE_LAYERS)) {
      baseLayers[name] = L.tileLayer(cfg.url, { attribution: cfg.attribution, maxZoom: cfg.maxZoom || 19 });
    }
    baseLayers[Object.keys(baseLayers)[0]].addTo(this.#map);
    L.control.layers(baseLayers).addTo(this.#map);
  }

  bindSearch(handler) {
    document.querySelector('#story-search').addEventListener('input', (event) => handler(event.target.value));
  }

  bindStorySelect(handler) {
    document.querySelector('#story-list').addEventListener('click', (event) => {
      const card = event.target.closest('.story-card');
      if (card) handler(card.dataset.id);
    });
  }

  showStatus(text) {
    const status = document.querySelector('#story-status');
    if (status) status.textContent = text;
  }

  renderStories(stories) {
    const list = document.querySelector('#story-list');
    list.innerHTML = stories
      .map(
        (story) => `
          <li>
            <button class="story-card" type="button" data-id="${story.id}">
              <img class="story-card__image" src="${story.photoUrl}" alt="Foto cerita dari ${story.name}" loading="lazy" />
              <span class="story-card__body">
                <strong class="story-card__name">${story.name}</strong>
                <span class="story-card__desc">${story.description}</span>
                <time class="story-card__date" datetime="${story.createdAt}">${showFormattedDate(story.createdAt, 'id-ID')}</time>
              </span>
            </button>
          </li>
        `
      )
      .join('');
  }

  renderMarkers(stories) {
    this.#markers.forEach((marker) => marker.remove());
    this.#markers.clear();

    stories.forEach((story) => {
      const marker = L.marker([story.lat, story.lon])
        .addTo(this.#map)
        .bindPopup(
          `<strong>${story.name}</strong><br />${story.description}<br /><em>${showFormattedDate(story.createdAt, 'id-ID')}</em>`
        );
      marker.on('click', () => this.presenter.selectStory(story.id, { fromMap: true }));
      this.#markers.set(story.id, marker);
    });

    if (stories.length) {
      this.#map.fitBounds(L.latLngBounds(stories.map((story) => [story.lat, story.lon])).pad(0.2));
    }
  }

  focusStory(story, highlightId) {
    const marker = this.#markers.get(story.id);
    if (!marker) return;
    this.#map.flyTo([story.lat, story.lon], 13, { duration: 0.8 });
    marker.openPopup();
    this.highlightCard(highlightId);
  }

  highlightCard(id) {
    document.querySelectorAll('.story-card').forEach((card) => {
      card.classList.toggle('story-card--active', card.dataset.id === id);
    });
    const card = document.querySelector(`.story-card[data-id="${id}"]`);
    if (card) card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  destroy() {
    if (this.#map) {
      this.#map.remove();
      this.#map = null;
    }
  }
}
