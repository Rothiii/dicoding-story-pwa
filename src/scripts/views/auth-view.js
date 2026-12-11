export default class AuthView {
  constructor(mode) {
    this.mode = mode;
    this.presenter = null;
  }

  getTemplate() {
    if (this.mode === 'login') {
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

  bindSubmit(handler) {
    const form = document.querySelector(this.mode === 'login' ? '#login-form' : '#register-form');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      handler(this.#readValues());
    });
  }

  #readValues() {
    if (this.mode === 'login') {
      return {
        email: document.querySelector('#login-email').value.trim(),
        password: document.querySelector('#login-password').value,
      };
    }
    return {
      name: document.querySelector('#register-name').value.trim(),
      email: document.querySelector('#register-email').value.trim(),
      password: document.querySelector('#register-password').value,
    };
  }

  showError(message) {
    document.querySelector(this.mode === 'login' ? '#login-status' : '#register-status').textContent = message;
  }

  setSubmitting(active) {
    const button = document.querySelector(`${this.mode === 'login' ? '#login-form' : '#register-form'} button[type="submit"]`);
    if (!button) return;
    button.disabled = active;
    button.textContent = active ? 'Memproses...' : this.mode === 'login' ? 'Masuk' : 'Daftar';
  }
}
