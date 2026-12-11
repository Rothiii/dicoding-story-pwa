import HomePage from '../pages/home/home-page';
import AboutPage from '../pages/about/about-page';
import LoginPage from '../pages/auth/login-page';
import RegisterPage from '../pages/auth/register-page';
import AddStoryPage from '../pages/add/add-story-page';
import SavedPage from '../pages/saved/saved-page';
import StoryDetailPage from '../pages/story/story-detail-page';

const routes = {
  '/': () => new HomePage(),
  '/about': () => new AboutPage(),
  '/login': () => new LoginPage(),
  '/register': () => new RegisterPage(),
  '/add': () => new AddStoryPage(),
  '/saved': () => new SavedPage(),
  '/story/:id': ({ id }) => new StoryDetailPage(id),
};

export function resolvePage(route, params = {}) {
  const factory = routes[route] || routes['/'];
  return factory(params);
}

export default routes;
