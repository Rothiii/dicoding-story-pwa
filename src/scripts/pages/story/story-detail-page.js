import StoryDetailView from '../../views/story-detail-view';
import StoryDetailPresenter from '../../presenters/story-detail-presenter';

export default class StoryDetailPage {
  constructor(id) {
    this.view = new StoryDetailView();
    this.presenter = new StoryDetailPresenter(this.view, id);
  }

  async render() {
    return this.view.getTemplate();
  }

  async afterRender() {
    await this.presenter.init();
  }

  destroy() {
    this.view.destroy();
  }
}
