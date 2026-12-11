import { deleteSavedStory, getPendingStories, getSavedStories } from '../../data/db';
import { syncPendingStories } from '../../utils/sync';
import { showFormattedDate } from '../../utils/index';

export default class SavedPage {
  #stories = [];
  #pending = [];

  async render() {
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

  async afterRender() {
    const list = document.querySelector('#saved-list');
    const status = document.querySelector('#saved-status');
    const search = document.querySelector('#saved-search');
    const sort = document.querySelector('#saved-sort');
    const pendingList = document.querySelector('#pending-list');
    const pendingStatus = document.querySelector('#pending-status');

    const renderList = () => {
      const keyword = search.value.toLowerCase();
      const filtered = this.#stories.filter((story) =>
        `${story.name} ${story.description}`.toLowerCase().includes(keyword)
      );

      filtered.sort((a, b) => {
        if (sort.value === 'name') return a.name.localeCompare(b.name);
        const diff = new Date(b.createdAt) - new Date(a.createdAt);
        return sort.value === 'oldest' ? -diff : diff;
      });

      list.innerHTML = filtered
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

      status.textContent = filtered.length
        ? `${filtered.length} cerita tersimpan`
        : 'Belum ada cerita tersimpan yang cocok.';

      list.querySelectorAll('[data-delete]').forEach((button) => {
        button.addEventListener('click', async () => {
          await deleteSavedStory(button.dataset.delete);
          await this.#load();
          renderList();
        });
      });
    };

    const renderPending = () => {
      pendingList.innerHTML = this.#pending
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
      pendingStatus.textContent = this.#pending.length
        ? `${this.#pending.length} cerita menunggu sinkronisasi`
        : 'Tidak ada cerita di antrean offline.';
    };

    document.querySelector('#sync-now').addEventListener('click', async () => {
      const synced = await syncPendingStories();
      pendingStatus.textContent = synced
        ? `${synced} cerita berhasil disinkronkan.`
        : 'Belum ada cerita yang bisa disinkronkan (periksa koneksi).';
      await this.#load();
      renderList();
      renderPending();
    });

    await this.#load();
    renderList();
    renderPending();

    search.addEventListener('input', renderList);
    sort.addEventListener('change', renderList);
  }

  async #load() {
    this.#stories = await getSavedStories();
    this.#pending = await getPendingStories();
  }
}
