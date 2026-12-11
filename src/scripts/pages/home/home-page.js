import HomeView from '../../views/home-view';
import HomePresenter from '../../presenters/home-presenter';
import { isLoggedIn } from '../../utils/auth';

export default class HomePage {
  constructor() {
    this.view = new HomeView();
    this.presenter = new HomePresenter(this.view);
  }

  async render() {
    return this.view.getTemplate(isLoggedIn());
  }

  async afterRender() {
    await this.presenter.init();
  }

  destroy() {
    this.view.destroy();
  }
}
