import { getStories } from '../data/api';
import { isLoggedIn } from '../utils/auth';

// Presenter: logika saja. Tidak menyentuh DOM.
export default class HomePresenter {
  #stories = [];
  #keyword = '';

  constructor(view) {
    this.view = view;
    this.view.presenter = this;
  }

  async init() {
    if (!isLoggedIn()) return;

    this.view.initMap();
    this.view.bindSearch((keyword) => this.search(keyword));
    this.view.bindStorySelect((id) => this.selectStory(id));

    this.view.showStatus('Memuat cerita...');
    try {
      const result = await getStories({ location: 1, size: 50 });
      if (result.error) {
        this.view.showStatus(result.message || 'Gagal memuat cerita.');
        return;
      }

      this.#stories = (result.listStory || []).filter(
        (story) => typeof story.lat === 'number' && typeof story.lon === 'number'
      );

      this.view.renderStories(this.#stories);
      this.view.renderMarkers(this.#stories);
      this.view.showStatus(`${this.#stories.length} cerita ditampilkan`);
    } catch {
      this.view.showStatus('Terjadi kesalahan saat memuat cerita.');
    }
  }

  search(keyword) {
    this.#keyword = keyword.toLowerCase();
    const filtered = this.#stories.filter((story) =>
      `${story.name} ${story.description}`.toLowerCase().includes(this.#keyword)
    );
    this.view.renderStories(filtered);
    this.view.showStatus(filtered.length ? `${filtered.length} cerita ditampilkan` : 'Tidak ada cerita yang cocok');
  }

  selectStory(id, { fromMap = false } = {}) {
    const story = this.#stories.find((item) => item.id === id);
    if (!story) return;
    if (fromMap) {
      this.view.highlightCard(id);
      return;
    }
    this.view.focusStory(story, id);
  }
}
