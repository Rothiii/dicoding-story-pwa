import { resolvePage } from '../routes/routes';
import { getActiveRoute, parseActivePathname } from '../routes/url-parser';

class App {
  #content = null;
  #drawerButton = null;
  #navigationDrawer = null;
  #currentPage = null;

  constructor({ navigationDrawer, drawerButton, content }) {
    this.#content = content;
    this.#drawerButton = drawerButton;
    this.#navigationDrawer = navigationDrawer;

    this.#setupDrawer();
  }

  #setupDrawer() {
    this.#drawerButton.addEventListener('click', () => {
      const open = this.#navigationDrawer.classList.toggle('open');
      this.#drawerButton.setAttribute('aria-expanded', String(open));
    });

    document.body.addEventListener('click', (event) => {
      if (
        !this.#navigationDrawer.contains(event.target) &&
        !this.#drawerButton.contains(event.target)
      ) {
        this.#navigationDrawer.classList.remove('open');
        this.#drawerButton.setAttribute('aria-expanded', 'false');
      }

      this.#navigationDrawer.querySelectorAll('a').forEach((link) => {
        if (link.contains(event.target)) {
          this.#navigationDrawer.classList.remove('open');
          this.#drawerButton.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  async #render() {
    const route = getActiveRoute();
    const params = parseActivePathname();

    if (this.#currentPage && typeof this.#currentPage.destroy === 'function') {
      this.#currentPage.destroy();
    }

    const page = resolvePage(route, params);
    this.#currentPage = page;
    this.#content.innerHTML = await page.render();
    await page.afterRender();
    this.#content.focus();
    this.#highlightNav();
  }

  #highlightNav() {
    const hash = location.hash || '#/';
    let key = 'home';
    if (hash.startsWith('#/saved')) key = 'saved';
    else if (hash.startsWith('#/add')) key = 'add';
    else if (hash.startsWith('#/about')) key = 'about';

    this.#navigationDrawer.querySelectorAll('[data-nav]').forEach((link) => {
      if (link.dataset.nav === key) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  async renderPage() {
    if (document.startViewTransition) {
      await document.startViewTransition(() => this.#render()).updateCallbackDone;
    } else {
      await this.#render();
    }
  }
}

export default App;
