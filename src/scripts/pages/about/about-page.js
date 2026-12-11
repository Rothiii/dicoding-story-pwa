export default class AboutPage {
  async render() {
    return `
      <section class="container">
        <h1>Tentang Aplikasi</h1>
        <p class="status">
          Dicoding Story adalah aplikasi berbagi cerita seputar pengalaman belajar di Dicoding.
          Setiap cerita bisa disertai foto dan lokasi, lalu ditampilkan pada peta interaktif.
        </p>

        <h2>Fitur</h2>
        <ul>
          <li>Daftar dan masuk akun lewat Story API.</li>
          <li>Daftar cerita beserta peta lokasi, dua pilihan tile layer.</li>
          <li>Tambah cerita dengan foto dari galeri atau kamera, plus titik lokasi dari peta.</li>
          <li>Pencarian cerita, aksesibilitas keyboard, dan tampilan responsif.</li>
        </ul>

        <h2>Teknologi</h2>
        <ul>
          <li>JavaScript modules dengan Vite sebagai build tool.</li>
          <li>Leaflet untuk peta dan OpenStreetMap sebagai penyedia data peta.</li>
          <li>Story API Dicoding sebagai sumber data.</li>
        </ul>
      </section>
    `;
  }

  async afterRender() {}
}
