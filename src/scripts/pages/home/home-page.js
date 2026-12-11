import { getStories } from '../../data/api';
import { isLoggedIn } from '../../utils/auth';
import { showFormattedDate } from '../../utils/index';
import CONFIG from '../../config';

export default class HomePage {
  async render() {
    if (!isLoggedIn()) {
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

  async afterRender() {
    if (!isLoggedIn()) return;

    const status = document.querySelector('#story-status');
    const list = document.querySelector('#story-list');
    const search = document.querySelector('#story-search');

    const map = L.map('story-map').setView([-2.5489, 118.0149], 5);
    const baseLayers = {};
    for (const [name, cfg] of Object.entries(CONFIG.MAP_TILE_LAYERS)) {
      baseLayers[name] = L.tileLayer(cfg.url, { attribution: cfg.attribution, maxZoom: 19 });
    }
    const layerNames = Object.keys(baseLayers);
    baseLayers[layerNames[0]].addTo(map);
    L.control.layers(baseLayers).addTo(map);

    let stories = [];
    const markers = new Map();

    const highlightCard = (id) => {
      list.querySelectorAll('.story-card').forEach((card) => {
        card.classList.toggle('story-card--active', card.dataset.id === id);
      });
      const card = list.querySelector(`.story-card[data-id="${id}"]`);
      if (card) card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };

    const focusStory = (id) => {
      const story = stories.find((item) => item.id === id);
      const marker = markers.get(id);
      if (!story || !marker) return;
      map.flyTo([story.lat, story.lon], 13, { duration: 0.8 });
      marker.openPopup();
      highlightCard(id);
    };

    const renderList = (keyword = '') => {
      const filtered = stories.filter((story) => {
        const haystack = `${story.name} ${story.description}`.toLowerCase();
        return haystack.includes(keyword.toLowerCase());
      });

      list.innerHTML = filtered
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

      list.querySelectorAll('.story-card').forEach((card) => {
        card.addEventListener('click', () => focusStory(card.dataset.id));
      });

      status.textContent = filtered.length
        ? `${filtered.length} cerita ditampilkan`
        : 'Tidak ada cerita yang cocok';
    };

    try {
      const result = await getStories({ location: 1, size: 50 });
      if (result.error) {
        status.textContent = result.message || 'Gagal memuat cerita.';
        return;
      }

      stories = (result.listStory || []).filter(
        (story) => typeof story.lat === 'number' && typeof story.lon === 'number'
      );

      stories.forEach((story) => {
        const marker = L.marker([story.lat, story.lon])
          .addTo(map)
          .bindPopup(
            `<strong>${story.name}</strong><br />${story.description}<br /><em>${showFormattedDate(story.createdAt, 'id-ID')}</em>`
          );
        marker.on('click', () => highlightCard(story.id));
        markers.set(story.id, marker);
      });

      if (stories.length) {
        map.fitBounds(L.latLngBounds(stories.map((s) => [s.lat, s.lon])).pad(0.2));
      }

      renderList();
      search.addEventListener('input', (event) => renderList(event.target.value));
    } catch {
      status.textContent = 'Terjadi kesalahan saat memuat cerita.';
    }
  }
}
