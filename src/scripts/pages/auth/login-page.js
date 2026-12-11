import AuthView from '../../views/auth-view';
import LoginPresenter from '../../presenters/login-presenter';

export default class LoginPage {
  constructor() {
    this.view = new AuthView('login');
    this.presenter = new LoginPresenter(this.view);
  }

  async render() {
    return this.view.getTemplate();
  }

  async afterRender() {
    this.presenter.init();
  }
}
