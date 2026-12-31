const pelayanan = [
  ['doa', 'Permohonan Doa', 'Kami rindu berdiri bersama Anda dalam doa. Sampaikan pokok doa Anda kepada tim kami.'],
  ['konseling', 'Konseling', 'Ceritakan pergumulan Anda. Tim kami siap mendengar dan mendampingi.'],
  ['baptis', 'Baptisan', 'Ambil langkah iman Anda. Pelajari persyaratan dan jadwal baptisan.'],
  ['penyerahan-anak', 'Penyerahan Anak', 'Serahkan buah hati Anda kepada Tuhan bersama keluarga gereja.'],
  ['pernikahan', 'Pernikahan', 'Persiapkan pernikahan Anda, dari bimbingan hingga pemberkatan.'],
  ['kedukaan', 'Kedukaan', 'Kami hadir untuk menghibur dan melayani keluarga yang berduka.'],
  ['pemberkatan-rumah', 'Pemberkatan Rumah', 'Ajukan doa syukur dan pemberkatan untuk rumah Anda.'],
];

const buatItem = ([slug, judul, deskripsi]) => `
  <li>
    <a href="/pages/pelayanan/${slug}.html" class="group flex flex-col md:flex-row md:items-center gap-6 md:gap-12 py-12">
      <div class="w-full md:w-80 h-48 md:h-[180px] shrink-0 rounded-[var(--radius-md)] bg-dark-elevated overflow-hidden">
        <img
          src="images/${slug}.jpg"
          alt=""
          class="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition duration-500"
        >
      </div>

      <div class="flex-1">
        <h2 class="text-[length:var(--text-2xl)] font-bold group-hover:text-gold-bright transition">${judul}</h2>
        <p class="mt-3 text-muted">${deskripsi}</p>
      </div>

      <span
        aria-hidden="true"
        class="grid place-items-center size-14 shrink-0 rounded-[var(--radius-sm)] border border-dark-border text-2xl group-hover:bg-gold group-hover:border-gold group-hover:text-dark transition"
      >→</span>
    </a>
  </li>
`;

document.getElementById('daftar-pelayanan').innerHTML = pelayanan.map(buatItem).join('');