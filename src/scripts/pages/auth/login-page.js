import { login } from '../../data/api';
import { saveLogin } from '../../utils/auth';
import { hideLoader, showLoader } from '../../utils/ui';

export default class LoginPage {
  async render() {
    return `
      <section class="container">
        <h1>Masuk</h1>
        <form id="login-form" class="form" novalidate>
          <label class="field">
            <span class="field__label">Email</span>
            <input id="login-email" class="field__input" type="email" autocomplete="email" required />
          </label>
          <label class="field">
            <span class="field__label">Kata sandi</span>
            <input id="login-password" class="field__input" type="password" autocomplete="current-password" required />
          </label>
          <p id="login-status" class="status status--error" role="alert" aria-live="assertive"></p>
          <button class="button" type="submit">Masuk</button>
        </form>
        <p>Belum punya akun? <a href="#/register">Daftar di sini</a>.</p>
      </section>
    `;
  }

  async afterRender() {
    const form = document.querySelector('#login-form');
    const status = document.querySelector('#login-status');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      status.textContent = '';

      const email = document.querySelector('#login-email').value.trim();
      const password = document.querySelector('#login-password').value;

      if (!email || !password) {
        status.textContent = 'Email dan kata sandi wajib diisi.';
        return;
      }

      showLoader('Memeriksa akun...');
      try {
        const result = await login({ email, password });
        if (result.error) {
          status.textContent = result.message || 'Gagal masuk.';
          return;
        }
        saveLogin(result.loginResult);
        location.hash = '#/';
      } catch {
        status.textContent = 'Terjadi kesalahan jaringan.';
      } finally {
        hideLoader();
      }
    });
  }
}
