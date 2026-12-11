import { login } from '../data/api';
import { saveLogin } from '../utils/auth';
import { hideLoader, showLoader } from '../utils/ui';

export default class LoginPresenter {
  constructor(view) {
    this.view = view;
    this.view.presenter = this;
  }

  init() {
    this.view.bindSubmit((payload) => this.submit(payload));
  }

  async submit({ email, password }) {
    this.view.showError('');

    if (!email || !password) {
      this.view.showError('Email dan kata sandi wajib diisi.');
      return;
    }

    showLoader('Memeriksa akun...');
    this.view.setSubmitting(true);
    try {
      const result = await login({ email, password });
      if (result.error) {
        this.view.showError(result.message || 'Gagal masuk.');
        return;
      }
      saveLogin(result.loginResult);
      location.hash = '#/';
    } catch {
      this.view.showError('Terjadi kesalahan jaringan.');
    } finally {
      hideLoader();
      this.view.setSubmitting(false);
    }
  }
}
