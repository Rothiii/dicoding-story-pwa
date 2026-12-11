import { register } from '../../data/api';
import { hideLoader, showLoader } from '../../utils/ui';

export default class RegisterPage {
  async render() {
    return `
      <section class="container">
        <h1>Daftar Akun</h1>
        <form id="register-form" class="form" novalidate>
          <label class="field">
            <span class="field__label">Nama</span>
            <input id="register-name" class="field__input" type="text" autocomplete="name" required />
          </label>
          <label class="field">
            <span class="field__label">Email</span>
            <input id="register-email" class="field__input" type="email" autocomplete="email" required />
          </label>
          <label class="field">
            <span class="field__label">Kata sandi (minimal 8 karakter)</span>
            <input id="register-password" class="field__input" type="password" autocomplete="new-password" minlength="8" required />
          </label>
          <p id="register-status" class="status status--error" role="alert" aria-live="assertive"></p>
          <button class="button" type="submit">Daftar</button>
        </form>
        <p>Sudah punya akun? <a href="#/login">Masuk di sini</a>.</p>
      </section>
    `;
  }

  async afterRender() {
    const form = document.querySelector('#register-form');
    const status = document.querySelector('#register-status');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      status.textContent = '';

      const name = document.querySelector('#register-name').value.trim();
      const email = document.querySelector('#register-email').value.trim();
      const password = document.querySelector('#register-password').value;

      if (!name || !email) {
        status.textContent = 'Nama dan email wajib diisi.';
        return;
      }
      if (password.length < 8) {
        status.textContent = 'Kata sandi minimal 8 karakter.';
        return;
      }

      showLoader('Mendaftarkan akun...');
      try {
        const result = await register({ name, email, password });
        if (result.error) {
          status.textContent = result.message || 'Gagal mendaftar.';
          return;
        }
        location.hash = '#/login';
      } catch {
        status.textContent = 'Terjadi kesalahan jaringan.';
      } finally {
        hideLoader();
      }
    });
  }
}
