// CSS imports
import '../styles/styles.css';

import App from './pages/app';
import { isLoggedIn, logout, getUser } from './utils/auth';
import { getSubscription, isNotificationSupported, subscribeToPush, unsubscribeFromPush } from './utils/notification';
import { removeSubscription, sendSubscription } from './data/api';
import { syncPendingStories } from './utils/sync';

function syncAuthUi() {
  const loggedIn = isLoggedIn();

  document.querySelectorAll('[data-auth="guest"]').forEach((el) => {
    el.hidden = loggedIn;
  });
  document.querySelectorAll('[data-auth="user"]').forEach((el) => {
    el.hidden = !loggedIn;
  });

  const user = getUser();
  const brand = document.querySelector('.brand-name');
  if (brand && user?.name) {
    brand.textContent = `Dicoding Story · ${user.name}`;
  }
}

async function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return null;
  try {
    return await navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, {
      scope: import.meta.env.BASE_URL,
    });
  } catch (error) {
    console.warn('Service worker gagal didaftarkan:', error);
    return null;
  }
}

async function syncPushButton() {
  const button = document.querySelector('#push-toggle');
  if (!button) return;

  if (!isNotificationSupported()) {
    button.hidden = true;
    return;
  }

  const subscription = await getSubscription();
  button.textContent = subscription ? 'Matikan Notifikasi' : 'Aktifkan Notifikasi';
  button.dataset.subscribed = subscription ? 'true' : 'false';
}

document.addEventListener('DOMContentLoaded', async () => {
  const app = new App({
    content: document.querySelector('#main-content'),
    drawerButton: document.querySelector('#drawer-button'),
    navigationDrawer: document.querySelector('#navigation-drawer'),
  });

  await registerServiceWorker();
  syncAuthUi();
  await app.renderPage();
  await syncPushButton();

  document.querySelector('#logout-button').addEventListener('click', () => {
    logout();
    location.hash = '#/';
    syncAuthUi();
  });

  const pushButton = document.querySelector('#push-toggle');
  if (pushButton) {
    pushButton.addEventListener('click', async () => {
      const subscribed = pushButton.dataset.subscribed === 'true';
      pushButton.disabled = true;

      try {
        if (subscribed) {
          const subscription = await getSubscription();
          if (subscription) await removeSubscription(subscription);
          await unsubscribeFromPush();
          pushButton.textContent = 'Aktifkan Notifikasi';
          pushButton.dataset.subscribed = 'false';
        } else {
          const subscription = await subscribeToPush();
          await sendSubscription(subscription);
          pushButton.textContent = 'Matikan Notifikasi';
          pushButton.dataset.subscribed = 'true';
        }
      } catch (error) {
        alert(error.message || 'Gagal mengubah langganan notifikasi.');
      } finally {
        pushButton.disabled = false;
      }
    });
  }

  window.addEventListener('hashchange', async () => {
    syncAuthUi();
    await app.renderPage();
  });

  window.addEventListener('online', async () => {
    const synced = await syncPendingStories();
    if (synced) console.info(`${synced} cerita offline berhasil disinkronkan.`);
  });

  // Kirim antrean yang tertinggal saat aplikasi dibuka kembali.
  await syncPendingStories();
});
