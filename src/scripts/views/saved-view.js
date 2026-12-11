import { showFormattedDate } from '../utils/index';

export default class SavedView {
  constructor() {
    this.presenter = null;
  }

  getTemplate() {
    return `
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
    `;
  }

  bind(handlers) {
    const search = document.querySelector('#saved-search');
    const sort = document.querySelector('#saved-sort');

    search.addEventListener('input', () => handlers.onFilter(search.value, sort.value));
    sort.addEventListener('change', () => handlers.onFilter(search.value, sort.value));

    document.querySelector('#sync-now').addEventListener('click', () => handlers.onSync());

    document.querySelector('#saved-list').addEventListener('click', (event) => {
      const button = event.target.closest('[data-delete]');
      if (button) handlers.onDelete(button.dataset.delete);
    });
  }

  renderSaved(stories) {
    const list = document.querySelector('#saved-list');
    list.innerHTML = stories
      .map(
        (story) => `
          <li>
            <div class="story-card story-card--static">
              <img class="story-card__image" src="${story.photoUrl}" alt="Foto cerita dari ${story.name}" loading="lazy" />
              <span class="story-card__body">
                <strong class="story-card__name">${story.name}</strong>
                <span class="story-card__desc">${story.description}</span>
                <time class="story-card__date" datetime="${story.createdAt}">${showFormattedDate(story.createdAt, 'id-ID')}</time>
                <button class="button button--ghost" type="button" data-delete="${story.id}">Hapus</button>
              </span>
            </div>
          </li>
        `
      )
      .join('');
  }

  renderPending(stories) {
    document.querySelector('#pending-list').innerHTML = stories
      .map(
        (story) => `
          <li>
            <div class="story-card story-card--static">
              <span class="story-card__body">
                <strong class="story-card__name">${story.description.slice(0, 40)}</strong>
                <span class="story-card__desc">Menunggu koneksi untuk dikirim ke API</span>
              </span>
            </div>
          </li>
        `
      )
      .join('');
  }

  showSavedStatus(text) {
    document.querySelector('#saved-status').textContent = text;
  }

  showPendingStatus(text) {
    document.querySelector('#pending-status').textContent = text;
  }
}
