import { addStory } from '../data/api';
import { queueStoryForSync } from '../utils/sync';
import { hideLoader, showLoader } from '../utils/ui';

export default class AddStoryPresenter {
  constructor(view) {
    this.view = view;
    this.view.presenter = this;
  }

  async submit({ description, photo, lat, lon }) {
    this.view.showError('');

    if (description.length < 5) {
      this.view.showError('Deskripsi minimal 5 karakter.');
      return;
    }
    if (!photo) {
      this.view.showError('Pilih foto dari galeri atau ambil foto lewat kamera.');
      return;
    }
    if (photo.size > 1024 * 1024) {
      this.view.showError('Ukuran foto maksimal 1MB.');
      return;
    }

    this.view.setSubmitting(true);

    if (!navigator.onLine) {
      await this.#queueAndExit({ description, photo, lat, lon });
      return;
    }

    showLoader('Mengirim cerita...');
    try {
      const response = await addStory({ description, photo, lat, lon });
      if (response.error) {
        this.view.showError(response.message || 'Gagal mengirim cerita.');
        return;
      }
      location.hash = '#/';
    } catch {
      await this.#queueAndExit({ description, photo, lat, lon });
    } finally {
      hideLoader();
      this.view.setSubmitting(false);
    }
  }

  async #queueAndExit(payload) {
    await queueStoryForSync(payload);
    this.view.goToSaved();
    this.view.setSubmitting(false);
  }
}
