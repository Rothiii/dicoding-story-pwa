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
