import AuthView from '../../views/auth-view';
import RegisterPresenter from '../../presenters/register-presenter';

export default class RegisterPage {
  constructor() {
    this.view = new AuthView('register');
    this.presenter = new RegisterPresenter(this.view);
  }

  async render() {
    return this.view.getTemplate();
  }

  async afterRender() {
    this.presenter.init();
  }
}
