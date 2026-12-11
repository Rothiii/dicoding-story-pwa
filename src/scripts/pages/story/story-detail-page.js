import { getStoryDetail } from '../../data/api';
import { deleteSavedStory, getSavedStories, saveStory } from '../../data/db';
import { isLoggedIn } from '../../utils/auth';
import { showFormattedDate } from '../../utils/index';
import CONFIG from '../../config';

export default class StoryDetailPage {
  #map = null;
  #id = null;

  constructor(id) {
    this.#id = id;
  }

  async render() {
    return `
      <section class="container">
        <p><a class="link" href="#/">Kembali ke beranda</a></p>
        <h1>Detail Cerita</h1>
        <p id="detail-status" class="status" role="status" aria-live="polite">Memuat cerita...</p>
        <article id="detail-story" class="detail" hidden></article>
      </section>
    `;
  }

  async afterRender() {
    const status = document.querySelector('#detail-status');
    const article = document.querySelector('#detail-story');

    try {
      const result = await getStoryDetail(this.#id);
      if (result.error || !result.story) {
        status.textContent = result.message || 'Cerita tidak ditemukan.';
        return;
      }

      const story = result.story;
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

      if (typeof story.lat === 'number' && typeof story.lon === 'number') {
        this.#map = L.map('detail-map').setView([story.lat, story.lon], 13);
        const baseLayers = {};
        for (const [name, cfg] of Object.entries(CONFIG.MAP_TILE_LAYERS)) {
          baseLayers[name] = L.tileLayer(cfg.url, { attribution: cfg.attribution, maxZoom: 19 });
        }
        baseLayers[Object.keys(baseLayers)[0]].addTo(this.#map);
        L.control.layers(baseLayers).addTo(this.#map);
        L.marker([story.lat, story.lon]).addTo(this.#map).bindPopup(story.name);
      }

      const saveStatus = document.querySelector('#save-status');

      document.querySelector('#save-story').addEventListener('click', async () => {
        await saveStory({
          id: story.id,
          name: story.name,
          description: story.description,
          photoUrl: story.photoUrl,
          lat: story.lat,
          lon: story.lon,
          createdAt: story.createdAt,
          savedAt: new Date().toISOString(),
        });
        saveStatus.textContent = 'Cerita disimpan di IndexedDB, bisa dibuka saat offline.';
      });

      document.querySelector('#delete-story').addEventListener('click', async () => {
        const saved = await getSavedStories();
        if (!saved.some((item) => item.id === story.id)) {
          saveStatus.textContent = 'Cerita ini belum ada di daftar tersimpan.';
          return;
        }
        await deleteSavedStory(story.id);
        saveStatus.textContent = 'Cerita dihapus dari daftar tersimpan.';
      });

      if (!isLoggedIn()) {
        document.querySelector('#save-story').disabled = true;
        saveStatus.textContent = 'Masuk dulu untuk menyimpan cerita.';
      }
    } catch {
      status.textContent = 'Terjadi kesalahan saat memuat detail cerita.';
    }
  }

  destroy() {
    if (this.#map) {
      this.#map.remove();
      this.#map = null;
    }
  }
}
