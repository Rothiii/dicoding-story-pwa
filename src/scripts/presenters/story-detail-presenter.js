import { getStoryDetail } from '../data/api';
import { deleteSavedStory, getSavedStories, saveStory } from '../data/db';
import { isLoggedIn } from '../utils/auth';

export default class StoryDetailPresenter {
  #story = null;

  constructor(view, id) {
    this.view = view;
    this.id = id;
    this.view.presenter = this;
  }

  async init() {
    try {
      const result = await getStoryDetail(this.id);
      if (result.error || !result.story) {
        this.view.showStatus(result.message || 'Cerita tidak ditemukan.');
        return;
      }

      this.#story = result.story;
      this.view.renderStory(this.#story);

      if (!isLoggedIn()) {
        this.view.disableSave();
        this.view.setSaveStatus('Masuk dulu untuk menyimpan cerita.');
        return;
      }

      this.view.bindActions({
        onSave: () => this.save(),
        onDelete: () => this.remove(),
      });
    } catch {
      this.view.showStatus('Terjadi kesalahan saat memuat detail cerita.');
    }
  }

  async save() {
    await saveStory({
      id: this.#story.id,
      name: this.#story.name,
      description: this.#story.description,
      photoUrl: this.#story.photoUrl,
      lat: this.#story.lat,
      lon: this.#story.lon,
      createdAt: this.#story.createdAt,
      savedAt: new Date().toISOString(),
    });
    this.view.setSaveStatus('Cerita disimpan di IndexedDB, bisa dibuka saat offline.');
  }

  async remove() {
    const saved = await getSavedStories();
    if (!saved.some((item) => item.id === this.#story.id)) {
      this.view.setSaveStatus('Cerita ini belum ada di daftar tersimpan.');
      return;
    }
    await deleteSavedStory(this.#story.id);
    this.view.setSaveStatus('Cerita dihapus dari daftar tersimpan.');
  }
}
