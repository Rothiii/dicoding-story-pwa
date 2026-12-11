import AddStoryView from '../../views/add-story-view';
import AddStoryPresenter from '../../presenters/add-story-presenter';
import { isLoggedIn } from '../../utils/auth';

export default class AddStoryPage {
  constructor() {
    this.view = new AddStoryView();
    this.presenter = new AddStoryPresenter(this.view);
  }

  async render() {
    return this.view.getTemplate(isLoggedIn());
  }

  async afterRender() {
    this.view.init(isLoggedIn());
  }

  destroy() {
    this.view.destroy();
  }
}
