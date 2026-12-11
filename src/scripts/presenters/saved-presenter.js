import { deleteSavedStory, getPendingStories, getSavedStories } from '../data/db';
import { syncPendingStories } from '../utils/sync';

export default class SavedPresenter {
  #stories = [];
  #pending = [];
  #keyword = '';
  #sort = 'newest';

  constructor(view) {
    this.view = view;
    this.view.presenter = this;
  }

  async init() {
    this.view.bind({
      onFilter: (keyword, sort) => this.filter(keyword, sort),
      onDelete: (id) => this.remove(id),
      onSync: () => this.sync(),
    });
    await this.load();
    this.render();
    this.renderPending();
  }

  async load() {
    this.#stories = await getSavedStories();
    this.#pending = await getPendingStories();
  }

  filter(keyword, sort) {
    this.#keyword = keyword.toLowerCase();
    this.#sort = sort;
    this.render();
  }

  render() {
    const filtered = this.#stories.filter((story) =>
      `${story.name} ${story.description}`.toLowerCase().includes(this.#keyword)
    );

    filtered.sort((a, b) => {
      if (this.#sort === 'name') return a.name.localeCompare(b.name);
      const diff = new Date(b.createdAt) - new Date(a.createdAt);
      return this.#sort === 'oldest' ? -diff : diff;
    });

    this.view.renderSaved(filtered);
    this.view.showSavedStatus(
      filtered.length ? `${filtered.length} cerita tersimpan` : 'Belum ada cerita tersimpan yang cocok.'
    );
  }

  renderPending() {
    this.view.renderPending(this.#pending);
    this.view.showPendingStatus(
      this.#pending.length ? `${this.#pending.length} cerita menunggu sinkronisasi` : 'Tidak ada cerita di antrean offline.'
    );
  }

  async remove(id) {
    await deleteSavedStory(id);
    await this.load();
    this.render();
  }

  async sync() {
    const synced = await syncPendingStories();
    this.view.showPendingStatus(
      synced ? `${synced} cerita berhasil disinkronkan.` : 'Belum ada cerita yang bisa disinkronkan (periksa koneksi).'
    );
    await this.load();
    this.render();
    this.renderPending();
  }
}
