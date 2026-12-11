export function showLoader(text = 'Memuat...') {
  const loader = document.querySelector('#global-loader');
  if (!loader) return;
  loader.querySelector('.loader__text').textContent = text;
  loader.hidden = false;
}

export function hideLoader() {
  const loader = document.querySelector('#global-loader');
  if (loader) loader.hidden = true;
}

let toastTimer = null;

export function showToast(message) {
  const toast = document.querySelector('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 4000);
}
