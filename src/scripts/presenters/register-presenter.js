import { register } from '../data/api';
import { hideLoader, showLoader } from '../utils/ui';

export default class RegisterPresenter {
  constructor(view) {
    this.view = view;
    this.view.presenter = this;
  }

  init() {
    this.view.bindSubmit((payload) => this.submit(payload));
  }

  async submit({ name, email, password }) {
    this.view.showError('');

    if (!name || !email) {
      this.view.showError('Nama dan email wajib diisi.');
      return;
    }
    if (password.length < 8) {
      this.view.showError('Kata sandi minimal 8 karakter.');
      return;
    }

    showLoader('Mendaftarkan akun...');
    this.view.setSubmitting(true);
    try {
      const result = await register({ name, email, password });
      if (result.error) {
        this.view.showError(result.message || 'Gagal mendaftar.');
        return;
      }
      location.hash = '#/login';
    } catch {
      this.view.showError('Terjadi kesalahan jaringan.');
    } finally {
      hideLoader();
      this.view.setSubmitting(false);
    }
  }
}
