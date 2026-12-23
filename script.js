// Ikon: Material Symbols (Google, lisensi Apache 2.0)
const IKON = {
  "inbox": "M189-95q-39.05 0-66.53-27.47Q95-149.95 95-189v-582q0-39.46 27.47-67.23Q149.95-866 189-866h582q39.46 0 67.23 27.77Q866-810.46 866-771v582q0 39.05-27.77 66.53Q810.46-95 771-95H189Zm0-94h582v-132H634q-26 40-67.5 61.5T480-238q-45 0-86.5-21.5T326-321H189v132Zm365-132q33-23 56.2-60H771v-390H189v390h161q23 37 56.25 60 33.24 23 74 23Q521-298 554-321ZM189-189h582-582Z",
  "build": "M701-95 430-367q-21 7-40.82 10.5T343-353q-107.08 0-181.54-74.83Q87-502.67 87-608q0-33 10.66-68.89T124-740l150.33 150L366-676 212-830q24.91-15.16 61.96-27.08Q311-869 343-869q108.33 0 184.17 76.12Q603-716.75 603-608q0 22.2-3.5 43.6Q596-543 589-520l272 270q18 18.57 18 42.96T861-165l-76 70q-17.48 17-42.24 17T701-95Zm44-73 40-40-296-296q16-21 24-49.5t8-54.5q0-75-55.5-127T339-788l89 91q14 14.73 13.5 34.86Q441-642 427-628l-107 99q-15.64 14-35.27 14-19.64 0-32.73-14l-85-84q3 77 54.67 127T343-436q25 0 53-8t49-24l300 300ZM477-478Z",
  "forward_to_inbox": "M480-436 149-653v424h385v94H149q-39.05 0-66.53-27.48Q55-189.95 55-229v-502q0-39.46 27.47-67.23Q109.95-826 149-826h662q39.46 0 67.23 27.77Q906-770.46 906-731v327h-95v-249L480-436Zm0-82 331-213H149l331 213ZM785-16l-51-52 65-67H594v-75h205l-66-66 52-53 157 157L785-16ZM149-653v501-252 3-330 78Z",
  "warning": "m18-107 462-799 462 799H18Zm145-84h634L480-739 163-191Zm345-58.18q10-10.17 10-24 0-13.82-10.18-23.32-10.17-9.5-24-9.5-13.82 0-23.82 9.68-10 9.67-10 23.5Q450-259 460.18-249q10.17 10 24 10Q498-239 508-249.18ZM454-348h60v-216h-60v216Zm26-117Z",
  "power_settings_new": "M480.14-55Q392-55 314.51-88.08q-77.48-33.09-135.41-91.02-57.93-57.93-91.02-135.28Q55-391.73 55-479.88q0-89.46 33.5-166.79T179-782l68 67q-45 44-71.5 105.17T149-479.44Q149-342 245.37-245.5T480-149q138 0 234.5-96.37t96.5-234.4q0-68.89-25-130.06T715-715l67-67q57 58 90.5 135.21 33.5 77.2 33.5 166.65 0 88.14-33.53 165.69t-91.01 135.42q-57.49 57.86-134.83 90.95Q569.28-55 480.14-55ZM433-423v-483h94v483h-94Z",
  "monitor": "M249-95v-73l58-59H149q-39.05 0-66.53-27.48Q55-281.95 55-321v-450q0-39.46 27.47-67.23Q109.95-866 149-866h662q39.46 0 67.23 27.77Q906-810.46 906-771v450q0 39.05-27.77 66.52Q850.46-227 811-227H652l59 59v73H249ZM149-321h662v-450H149v450Zm0 0v-450 450Z",
  "error": "M519.5-269.75q15.5-14.76 15.5-39Q535-333 519.75-349q-15.26-16-39.5-16-24.25 0-39.75 15.98T425-308.79q0 24.25 15.25 39.02Q455.51-255 479.75-255q24.25 0 39.75-14.75ZM436-432h94v-270h-94v270Zm44.4 377q-88.87 0-166.12-33.08-77.25-33.09-135.18-91.02-57.93-57.93-91.02-135.12Q55-391.41 55-480.36q0-88.96 33.08-166.29 33.09-77.32 90.86-134.81 57.77-57.48 135.03-91.01Q391.24-906 480.28-906t166.49 33.45q77.44 33.46 134.85 90.81t90.89 134.87Q906-569.34 906-480.27q0 89.01-33.53 166.25t-91.01 134.86q-57.49 57.62-134.83 90.89Q569.28-55 480.4-55Zm.1-94q137.5 0 234-96.37T811-480.5q0-137.5-96.31-234T479.5-811q-137.5 0-234 96.31T149-479.5q0 137.5 96.37 234T480.5-149Zm-.5-331Z",
  "memory": "M377-377v-205h205v205H377Zm60-60h85v-85h-85v85ZM343-83v-92h-74q-39.05 0-66.52-27.48Q175-229.95 175-269v-74H83v-71.33h92v-135.34H83V-621h92v-74q0-39.46 27.48-67.23Q229.95-790 269-790h74v-87h71.33v87h135.34v-87H621v87h74q39.46 0 67.23 27.77Q790-734.46 790-695v74h87v71.33h-87v135.34h87V-343h-87v74q0 39.05-27.77 66.52Q734.46-175 695-175h-74v92h-71.33v-92H414.33v92H343Zm352-186v-426H269v426h426ZM480-480Z",
  "keyboard": "M140-166q-39.05 0-66.53-27.98Q46-221.95 46-260v-440q0-39.46 27.47-67.23Q100.95-795 140-795h680q39.46 0 67.23 27.77Q915-739.46 915-700v440q0 38.05-27.77 66.02Q859.46-166 820-166H140Zm0-94h680v-440H140v440Zm160-65h360v-60H300v60Zm-97-125h60v-60h-60v60Zm124 0h60v-60h-60v60Zm123 0h60v-60h-60v60Zm124 0h60v-60h-60v60Zm123 0h60v-60h-60v60ZM203-575h60v-60h-60v60Zm124 0h60v-60h-60v60Zm123 0h60v-60h-60v60Zm124 0h60v-60h-60v60Zm123 0h60v-60h-60v60ZM140-260v-440 440Z",
  "desktop_windows": "M323-95v-94h86v-100H149q-39.05 0-66.53-27.77Q55-344.54 55-384v-386q0-39.46 27.47-67.23Q109.95-865 149-865h662q39.46 0 67.23 27.77Q906-809.46 906-770v386q0 39.46-27.77 67.23Q850.46-289 811-289H551v100h86v94H323ZM149-384h662v-386H149v386Zm0 0v-386 386Z",
  "check_circle": "m419-283 294-294-66-66-228 228-111-111-65 66 176 177Zm61.14 228Q392-55 314.51-88.08q-77.48-33.09-135.41-91.02-57.93-57.93-91.02-135.27Q55-391.72 55-479.86 55-569 88.08-646.49q33.09-77.48 90.86-134.97 57.77-57.48 135.19-91.01Q391.56-906 479.78-906q89.22 0 166.83 33.45 77.6 33.46 135.01 90.81t90.89 134.87Q906-569.34 906-480q0 88.28-33.53 165.75t-91.01 135.28q-57.49 57.8-134.83 90.89Q569.28-55 480.14-55Zm-.14-94q138 0 234.5-96.37T811-480q0-138-96.5-234.5t-235-96.5q-137.5 0-234 96.5t-96.5 235q0 137.5 96.37 234T480-149Zm0-331Z",
  "verified": "m336-28-82-140-163-34 19-158.02L7-480l103-119.42L91-758l163.49-33 81.14-141 144.69 66.19L625-932l81.93 141L869-758l-19 158.58L953-480 850-360.02 869-202l-162 34-82 140-145-66-144 66Zm40.74-122 103.12-44.56L586-150l65-97 113-29-11-116.19 77-87.9L753-570l11-116-113-27-66.66-97-104.16 44.46L374-810l-64.72 97.24L197-686.45 207-570l-77 90 77 88-10 118.46 112.1 26.31L376.74-150ZM480-480Zm-43 141 235-233-54-49-181 180-94-100-55 54 149 148Z",
  "arrow_forward": "M645-433H135v-94h510L413-759l67-67 346 346-346 345-67-66 232-232Z",
  "arrow_back": "m315-433 232 232-67 66-345-345 345-346 67 67-232 232h511v94H315Z",
  "search": "M795-93 526-361q-29 23-68.5 36T372-312q-115 0-195-80T97-585q0-113 80-193t194-80q113 0 192.5 80T643-585q0 45-12.5 83.5T593-429l270 268-68 68ZM371-406q75 0 126.5-52T549-585q0-75-51.5-127T371-764q-75 0-127.5 52T191-585q0 75 52.5 127T371-406Z",
  "send": "M97-136v-688l813 344L97-136Zm83-128 516-216-516-219v146l253 73-253 71v145Zm0 0v-435 435Z",
  "add": "M433-433H175v-94h258v-259h94v259h259v94H527v258h-94v-258Z",
  "check": "M378-222 130-470l68-68 180 180 383-383 68 68-451 451Z"
};

// ---------- Data contoh ----------
const layanan = {
  daya: {
    nama: 'Komputer Tidak Dapat Dinyalakan', ikon: 'power_settings_new',
    gejala: ['Tombol daya tidak merespons', 'Lampu indikator mati', 'Kabel daya terlepas'],
    ringkas: 'Unit PC tidak merespons saat tombol daya ditekan, lampu indikator mati, atau listrik tidak mengalir.',
    judul: 'Penanganan unit PC yang tidak merespons saat tombol daya ditekan atau tidak mendapatkan aliran listrik.',
    deskripsi: 'Gangguan ini mencakup kondisi unit komputer tidak menyala sama sekali, lampu indikator CPU mati, kabel daya terlepas, atau gangguan pada sumber listrik dan unit power supply di meja praktikum Laboratorium F4191.',
    periksa: 'kabel daya, sumber listrik, CPU, dan monitor'
  },
  monitor: {
    nama: 'Monitor Tidak Menyala', ikon: 'monitor',
    gejala: ['Layar gelap', 'Tidak ada sinyal (no signal)', 'Layar berkedip'],
    ringkas: 'Layar tetap gelap, muncul pesan tidak ada sinyal (no signal), atau tampilan berkedip tidak normal.',
    judul: 'Penanganan monitor yang gelap, tidak menerima sinyal, atau berkedip tidak normal.',
    deskripsi: 'Gangguan ini mencakup monitor yang tetap gelap, menampilkan pesan tidak ada sinyal, atau berkedip, baik karena kabel display, kabel daya, maupun monitor itu sendiri.',
    periksa: 'monitor, kabel display, kabel daya, dan CPU'
  },
  bluescreen: {
    nama: 'Blue Screen', ikon: 'error',
    gejala: ['Layar biru mendadak', 'Restart berulang', 'Muncul saat membuka aplikasi'],
    ringkas: 'Sistem operasi Windows 10 Pro berhenti mendadak dengan layar biru atau melakukan restart berulang.',
    judul: 'Penanganan komputer yang berhenti mendadak dengan layar biru atau restart berulang.',
    deskripsi: 'Gangguan ini mencakup sistem operasi Windows 10 Pro yang berhenti mendadak dengan layar biru atau melakukan restart berulang saat komputer digunakan.',
    periksa: 'monitor, CPU, kabel, dan perangkat terkait'
  },
  cpu: {
    nama: 'Gangguan CPU', ikon: 'memory',
    gejala: ['Kinerja sangat lambat', 'Terdengar bunyi bip', 'Kipas berisik', 'Cepat panas'],
    ringkas: 'Kinerja CPU sangat lambat, terdengar bunyi bip, kipas berisik, atau unit cepat panas saat praktikum.',
    judul: 'Penanganan CPU yang lambat, berbunyi bip, berisik, atau cepat panas.',
    deskripsi: 'Gangguan ini mencakup kinerja CPU yang sangat lambat, bunyi bip, kipas berisik, atau unit yang cepat panas saat digunakan untuk praktikum.',
    periksa: 'CPU, kipas pendingin, kabel, dan perangkat terkait'
  },
  pendukung: {
    nama: 'Perangkat Pendukung', ikon: 'keyboard',
    gejala: ['Keyboard bermasalah', 'Mouse bermasalah', 'Kabel rusak atau longgar', 'Koneksi LAN terputus'],
    ringkas: 'Kerusakan pada keyboard, mouse, kabel daya, kabel display, atau koneksi jaringan LAN pada meja PC.',
    judul: 'Penanganan keyboard, mouse, kabel, atau koneksi LAN yang rusak.',
    deskripsi: 'Gangguan ini mencakup kerusakan keyboard, mouse, kabel daya, kabel display, atau koneksi jaringan LAN pada meja PC. Perangkat pengganti digunakan apabila tersedia.',
    periksa: 'keyboard, mouse, kabel, dan koneksi LAN'
  }
};

const STATUS = ['Dilaporkan', 'Diperiksa', 'Ditangani', 'Diteruskan ke Teknisi', 'Diuji', 'Selesai'];
const PERIKSA = ['Monitor', 'CPU', 'Kabel', 'Perangkat Terkait'];

const tiket = [
  { no: 41, pc: 'PC-07', jenis: 'Blue Screen', tgl: '23 Des 2026', status: 'Dilaporkan', pelapor: 'Mahasiswa Praktikum', ket: 'Muncul layar biru saat menjalankan Visual Studio pada sesi praktikum pemrograman.', cek: ['Monitor', 'CPU', 'Kabel'], tindakan: 'Pemeriksaan berkas sistem Windows 10 Pro 22H2, pembaruan driver grafis, dan pengecekan suhu CPU.', hasil: '' },
  { no: 40, pc: 'PC-12', jenis: 'Monitor Tidak Menyala', tgl: '22 Des 2026', status: 'Diperiksa', pelapor: 'Mahasiswa Praktikum', ket: 'Layar tetap gelap walaupun CPU menyala.', cek: ['Monitor'], tindakan: '', hasil: '' },
  { no: 39, pc: 'PC-01', jenis: 'Komputer Tidak Dapat Dinyalakan', tgl: '21 Des 2026', status: 'Diteruskan ke Teknisi', teknisi: true, pelapor: 'Dosen Praktikum', ket: 'PC tidak merespons saat tombol daya ditekan.', cek: PERIKSA.slice(), tindakan: 'Pengecekan unit power supply oleh Staf Teknisi.', hasil: '' },
  { no: 36, pc: 'PC-10', jenis: 'Gangguan CPU', tgl: '21 Des 2026', status: 'Ditangani', pelapor: 'Mahasiswa Praktikum', ket: 'Kipas berisik dan komputer cepat panas.', cek: ['CPU', 'Kabel'], tindakan: 'Pembersihan kipas pendingin.', hasil: '' },
  { no: 37, pc: 'PC-04', jenis: 'Gangguan CPU', tgl: '20 Des 2026', status: 'Diuji', pelapor: 'Mahasiswa Praktikum', ket: 'Kinerja komputer sangat lambat.', cek: PERIKSA.slice(), tindakan: 'Pembersihan kipas dan pemindaian Windows Defender.', hasil: '' },
  { no: 38, pc: 'PC-15', jenis: 'Perangkat Pendukung', tgl: '19 Des 2026', status: 'Selesai', pelapor: 'Mahasiswa Praktikum', ket: 'Mouse tidak terdeteksi.', cek: PERIKSA.slice(), tindakan: 'Penggantian mouse USB dengan perangkat cadangan lab.', hasil: 'Berfungsi' }
];

const riwayat = [
  ['PC-07', 'Blue Screen', 'Perbaikan berkas sistem Windows 10 Pro dan pembaruan driver', 'Berfungsi', '9 Des 2026', 'Asisten Lab'],
  ['PC-15', 'Perangkat Pendukung', 'Penggantian mouse USB dengan perangkat cadangan lab', 'Berfungsi', '19 Des 2026', 'Asisten Lab'],
  ['PC-01', 'Komputer Tidak Dapat Dinyalakan', 'Pengecekan unit power supply oleh Staf Teknisi', 'Belum Berfungsi', '21 Des 2026', 'Staf Teknisi'],
  ['PC-12', 'Monitor Tidak Menyala', 'Pemasangan ulang kabel display dan penggantian kabel daya', 'Berfungsi', '14 Des 2026', 'Asisten Lab'],
  ['PC-04', 'Gangguan CPU', 'Pembersihan kipas pendingin dan pemindaian Windows Defender', 'Berfungsi', '11 Des 2026', 'PJ Lab']
];

let nomorBaru = 42;
let filterStatus = 'Semua';
const DAFTAR_PC = Array.from({ length: 20 }, (_, i) => 'PC-' + String(i + 1).padStart(2, '0'));

// ---------- Alat bantu ----------
const $ = s => document.querySelector(s);
const semua = s => [...document.querySelectorAll(s)];
const app = $('#app');
const ikon = n => `<svg class="i" viewBox="0 -960 960 960" aria-hidden="true"><path d="${IKON[n]}"/></svg>`;
const aman = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`); // cegah HTML dari isian pengguna
const kode = n => 'LAB-2026-' + String(n).padStart(4, '0');
const kelas = { 'Ditangani': 'ditangani', 'Diteruskan ke Teknisi': 'diteruskan', 'Diuji': 'diuji', 'Selesai': 'selesai', 'Berfungsi': 'selesai', 'Belum Berfungsi': 'ditangani' };
const tag = (s, teks = s) => `<span class="tag ${kelas[s] || ''}">${teks}</span>`;
const judul = (h, p) => `<div><h1>${h}</h1><p class="lead">${p}</p></div>`;
const hariIni = () => new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

function popup({ judul, teks, nomor, utama, kedua }) {
  $('#popup-judul').textContent = judul;
  $('#popup-teks').textContent = teks;
  $('#popup-nomor').textContent = nomor;
  [['#popup-utama', utama], ['#popup-kedua', kedua]].forEach(([id, [label, href]]) => {
    $(id).textContent = label;
    $(id).href = href;
  });
  $('#popup').showModal();
}

// ---------- Halaman ----------
function beranda() {
  const jumlah = (...st) => tiket.filter(t => st.includes(t.status)).length;
  const angka = [
    ['Laporan Masuk', jumlah('Dilaporkan', 'Diperiksa'), 'inbox', '', 'Dilaporkan &amp; Diperiksa'],
    ['Sedang Ditangani', jumlah('Ditangani', 'Diuji'), 'build', 'background:#ffeed9;color:#3b2418', 'Ditangani &amp; Diuji'],
    ['Diteruskan ke Teknisi', jumlah('Diteruskan ke Teknisi'), 'forward_to_inbox', 'background:#d9a4414d;color:#3b2418', 'Perbaikan lanjutan'],
    ['Selesai', jumlah('Selesai'), 'check_circle', 'background:#e2faaa', 'Berfungsi normal']
  ];
  const terbaru = [...tiket].sort((a, b) => b.no - a.no).slice(0, 4);

  // Grafik: jumlah tiket per jenis gangguan
  const warna = { cpu: '#5f7332', bluescreen: '#a8bf5a', monitor: '#d9a441', daya: '#3b2418', pendukung: '#a8bf5a' };
  const grafik = ['cpu', 'bluescreen', 'monitor', 'daya', 'pendukung'].map(k => [layanan[k].nama, tiket.filter(t => t.jenis === layanan[k].nama).length, warna[k]]);
  const maks = Math.max(...grafik.map(g => g[1]));

  // Denah: kondisi PC mengikuti tiket terbarunya yang belum selesai
  const denah = DAFTAR_PC.map(pc => {
    const t = tiket.filter(t => t.pc === pc && t.status !== 'Selesai').sort((a, b) => b.no - a.no)[0];
    if (!t) return [pc, 'normal', '#lapor-' + pc.replace('-', ''), 'Normal, laporkan gangguan'];
    const ditangani = ['Ditangani', 'Diuji'].includes(t.status);
    return [pc, ditangani ? 'proses' : 'masalah', '#tangani-' + t.no, `${ditangani ? 'Ditangani' : 'Bermasalah'}, ${t.jenis}`];
  });
  app.innerHTML = `
  <section class="hero">
    <div class="stack">
      <span class="pill">${ikon('verified')}Laboratorium Komputer F4191</span>
      <h1>Manajemen Layanan Laboratorium Komputer F4191</h1>
      <p>Pantau kondisi unit PC laboratorium, laporkan kendala perangkat keras maupun perangkat lunak, dan ikuti perkembangan penanganannya secara terstruktur.</p>
      <div class="aksi"><a class="btn" href="#lapor">${ikon('warning')}Lapor Gangguan</a><a class="btn putih" href="#layanan">Lihat Jenis Gangguan</a></div>
    </div>
    <figure><img src="assets/ilustrasi.svg" alt="Ilustrasi meja komputer laboratorium"><figcaption>20 Unit PC · Windows 10 Pro</figcaption></figure>
  </section>
  <section class="angka" aria-label="Ringkasan laporan">
    ${angka.map(([n, v, i, g, k]) => `<div class="card"><div class="atas"><span>${n}</span><span class="ikon" style="${g}">${ikon(i)}</span></div><p><strong>${v}</strong><span class="sub">${k}</span></p></div>`).join('')}
  </section>
  <div class="belah">
    <section class="card kotak"><div><h3>Laporan per Jenis Gangguan</h3><p class="sub">Distribusi dari ${tiket.length} tiket aktif dan selesai di Laboratorium F4191</p></div>
      <div class="grafik">${grafik.map(([n, v, w]) => `<div><p><span>${n}</span><b>${v}</b></p><i><u style="width:${v / maks * 100}%;background:${w}"></u></i></div>`).join('')}</div>
    </section>
    <section class="card kotak"><div><h3>Denah Kondisi PC (F4191)</h3><p class="sub">Klik kotak PC untuk melihat detail atau melapor gangguan</p>
      <p class="legenda"><span class="normal">Normal</span><span class="masalah">Bermasalah</span><span class="proses">Ditangani</span></p></div>
      <div class="denah">${denah.map(([pc, k, h, l]) => `<a class="${k}" href="${h}" title="${l}" aria-label="${pc}: ${l}">${pc}</a>`).join('')}</div>
    </section>
  </div>
  <section class="stack">
    <div class="row tengah"><h2>Laporan Terbaru</h2><a class="tautan" href="#tiket">Lihat Semua Tiket ${ikon('arrow_forward')}</a></div>
    <div class="card tabel"><table>
      <thead><tr><th style="width:21.3%">Nomor Laporan</th><th style="width:14.7%">Nomor PC</th><th style="width:36.5%">Jenis Gangguan</th><th>Status</th></tr></thead>
      <tbody>${terbaru.map(t => `<tr><td class="kode"><a class="tautan" href="#tangani-${t.no}">${kode(t.no)}</a></td><td class="tebal">${t.pc}</td><td>${t.jenis}</td><td>${tag(t.status)}</td></tr>`).join('')}</tbody>
    </table></div>
  </section>`;
}

function daftarLayanan() {
  app.innerHTML = judul('Manajemen Layanan', 'Pilih jenis gangguan komputer yang terjadi di Laboratorium F4191 untuk melihat alur penanganan atau langsung melapor.') +
  `<section class="grid">${Object.entries(layanan).map(([id, l]) => `
    <article class="card svc">
      <div><span class="ikon">${ikon(l.ikon)}</span><h3>${l.nama}</h3><p>${l.ringkas}</p></div>
      <div class="kaki"><a class="tautan" href="#detail-${id}" aria-label="Lihat detail ${l.nama}">Lihat Detail</a><a class="btn kecil" href="#lapor-${id}" aria-label="Laporkan ${l.nama}">Laporkan</a></div>
    </article>`).join('')}</section>`;
}

function detailLayanan(id) {
  const l = layanan[id];
  const alur = [
    ['Dilaporkan', 'Mahasiswa atau dosen mengisi formulir Lapor Gangguan dengan nomor PC dan keterangan kondisi.'],
    ['Diperiksa', `Asisten laboratorium memeriksa awal kondisi ${l.periksa}.`],
    ['Ditangani atau Diteruskan ke Teknisi', 'Jika kendala ringan langsung ditangani asisten; bila memerlukan perbaikan lanjutan diteruskan ke Staf / Teknisi.'],
    ['Diuji &amp; Selesai', 'Komputer diuji ulang hingga berfungsi normal, kemudian dicatat ke dalam Riwayat PC.']
  ];
  const pihak = [
    ['Pelapor', 'Mahasiswa / Dosen melaporkan gangguan yang ditemukan.'],
    ['Pemeriksaan Awal', 'Asisten Laboratorium menerima laporan dan memeriksa awal.'],
    ['Pengawasan', 'PJ Laboratorium mengawasi dan berkoordinasi.'],
    ['Perbaikan Lanjutan', 'Staf / Teknisi menangani perbaikan lanjutan.']
  ];
  app.innerHTML = `
  <a class="tautan kembali" style="margin-bottom:4px" href="#layanan">${ikon('arrow_back')}Kembali ke Daftar Layanan</a>
  <section class="card kepala">
    <div><span class="ikon besar">${ikon(l.ikon)}</span><span><span class="pill">Laboratorium F4191</span><h1>${l.nama}</h1><p class="lead">${l.judul}</p></span></div>
    <a class="btn" href="#lapor-${id}">Laporkan ${ikon('arrow_forward')}</a>
  </section>
  <div class="dua-kolom">
    <div class="stack" style="gap:24px">
      <section class="card kotak"><h3>Deskripsi Gangguan</h3><p class="sub">${l.deskripsi}</p></section>
      <section class="card kotak"><h3>Alur Penanganan</h3><ol>${alur.map(([a, b], i) => `<li><i>${i + 1}</i><div><b>${a}</b><span>${b}</span></div></li>`).join('')}</ol></section>
    </div>
    <aside class="card kotak" style="gap:24px"><h3>Pihak yang Terlibat</h3>
      <dl class="hijau">${pihak.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
      <a class="btn" href="#lapor-${id}">Laporkan</a></aside>
  </div>`;
}

// Formulir 3 langkah. "id" bisa berupa jenis gangguan (daya, cpu, ...) atau nomor PC (PC04).
function lapor(id = '') {
  const pcAwal = id.replace(/^PC(\d\d)$/, 'PC-$1');
  const isi = { nama: '', peran: 'Mahasiswa', pc: DAFTAR_PC.includes(pcAwal) ? pcAwal : '', jenis: layanan[id] ? id : '', gejala: [], lainnya: false, teksLain: '', catatan: '' };
  let langkah = 1;
  const salah = {};
  const wajib = '<em>*</em>';
  const pesan = k => `<span class="salah" id="e-${k}" role="alert">${salah[k] || ''}</span>`;
  const radio = (nama, nilai, isiLabel, kls) => `<label class="opsi ${kls}"><input type="radio" name="${nama}" value="${nilai}"${isi[nama] === nilai ? ' checked' : ''}>${isiLabel}</label>`;
  const cek = (nilai, on, atribut) => `<label class="opsi gejala"><input type="checkbox" value="${nilai}"${on ? ' checked' : ''} ${atribut}>${nilai}<span class="tanda">${ikon('check_circle')}</span></label>`;
  const daftarGejala = () => [...isi.gejala, ...(isi.lainnya ? ['Lainnya: ' + isi.teksLain.trim()] : [])];

  const isiLangkah = {
    1: () => `<div class="row tengah"><h3>1. Data Pelapor &amp; Unit PC</h3><span class="salah">* wajib diisi</span></div>
      <div class="pasang">
        <div class="f"><label for="nama">Nama Pelapor ${wajib}</label><input id="nama" maxlength="80" value="${aman(isi.nama)}" placeholder="Contoh: Mahasiswa Kelompok 3">${pesan('nama')}</div>
        <div class="grup" role="radiogroup" aria-labelledby="l-peran"><span class="label" id="l-peran">Peran ${wajib}</span><div class="peran">${['Mahasiswa', 'Dosen'].map(x => radio('peran', x, `${x}<span class="tanda">${ikon('check_circle')}</span>`, '')).join('')}</div></div>
      </div>
      <div class="grup" role="radiogroup" aria-labelledby="l-pc"><span class="label" id="l-pc">Nomor PC ${wajib}</span><div class="pilih-pc">${DAFTAR_PC.map(x => radio('pc', x, x, 'pc')).join('')}</div>${pesan('pc')}</div>`,
    2: () => `<div class="row tengah"><h3>2. Jenis Gangguan</h3><span class="salah">* wajib diisi</span></div>
      <div class="grup" role="radiogroup" aria-labelledby="l-jenis"><span class="label" id="l-jenis">Pilih gangguan ${wajib}</span><div class="pilih-jenis">${Object.entries(layanan).map(([k, l]) => radio('jenis', k, `<span class="ikon">${ikon(l.ikon)}</span>${l.nama}<span class="tanda">${ikon('check_circle')}</span>`, 'jenis')).join('')}</div>${pesan('jenis')}</div>
      ${isi.jenis ? `<div class="grup" role="group" aria-labelledby="l-gejala"><span class="label" id="l-gejala">Apa yang terjadi? ${wajib} <span class="sub" style="font-weight:400">(boleh lebih dari satu)</span></span><div class="pilih-gejala">${layanan[isi.jenis].gejala.map(g => cek(g, isi.gejala.includes(g), 'data-gejala')).join('')}${cek('Lainnya', isi.lainnya, 'data-lain')}</div>
      ${isi.lainnya ? `<div class="f"><input id="teksLain" maxlength="150" aria-label="Gangguan lainnya" value="${aman(isi.teksLain)}" placeholder="Tuliskan singkat gangguan lainnya..."></div>` : ''}${pesan('gejala')}</div>` : ''}`,
    3: () => `<div class="row tengah"><h3>3. Konfirmasi Laporan</h3></div>
      <dl class="ringkas">${[['Nama Pelapor', aman(isi.nama)], ['Peran', isi.peran], ['Nomor PC', isi.pc], ['Jenis Gangguan', layanan[isi.jenis].nama], ['Yang Terjadi', aman(daftarGejala().join(', '))]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
      <div class="f"><label for="catatan">Catatan Tambahan <span class="sub" style="font-weight:400">(opsional)</span></label><textarea class="pendek" id="catatan" maxlength="500" placeholder="Tambahkan catatan jika perlu...">${aman(isi.catatan)}</textarea></div>`
  };

  function gambar(fokus) {
    app.innerHTML = `<div class="sempit">
    ${judul('Lapor Gangguan Komputer', 'Laporkan kendala komputer di Laboratorium F4191 dalam 3 langkah mudah.')}
    <ol class="card progres" aria-label="Progres pelaporan">${['Data', 'Gangguan', 'Konfirmasi'].map((n, i) => `<li class="${i + 1 < langkah ? 'lewat' : i + 1 === langkah ? 'kini' : ''}"${i + 1 === langkah ? ' aria-current="step"' : ''}><i>${i + 1 < langkah ? ikon('check') : i + 1}</i><div><small>Langkah ${i + 1}</small><b>${n}</b></div></li>`).join('')}</ol>
    <form class="card" novalidate>${isiLangkah[langkah]()}
      <div class="kaki-form">${langkah === 1 ? '<a class="btn ghost" href="#layanan">Batal</a>' : `<button type="button" class="btn ghost" id="mundur">Kembali</button>`}<button class="btn">${langkah === 3 ? ikon('send') + 'Kirim Laporan' : 'Lanjut' + ikon('arrow_forward')}</button></div>
    </form></div>`;
    pasang();
    const el = fokus && $(fokus);
    if (el) el.focus({ preventScroll: true });
  }
  const hapusSalah = k => { delete salah[k]; const x = $('#e-' + k); if (x) x.textContent = ''; };
  const pindah = n => { langkah = n; Object.keys(salah).forEach(k => delete salah[k]); gambar(); scrollTo(0, 0); };

  function pasang() {
    ['nama', 'teksLain', 'catatan'].forEach(k => { const el = $('#' + k); if (el) el.oninput = () => { isi[k] = el.value; hapusSalah(k === 'teksLain' ? 'gejala' : k); }; });
    semua('[name=peran],[name=pc]').forEach(r => r.onchange = () => { isi[r.name] = r.value; hapusSalah(r.name); });
    semua('[name=jenis]').forEach(r => r.onchange = () => {
      Object.assign(isi, { jenis: r.value, gejala: [], lainnya: false, teksLain: '' });
      delete salah.jenis; delete salah.gejala;
      gambar(`[name=jenis][value=${r.value}]`);
    });
    semua('[data-gejala]').forEach(c => c.onchange = () => { isi.gejala = semua('[data-gejala]:checked').map(x => x.value); hapusSalah('gejala'); });
    const lain = $('[data-lain]');
    if (lain) lain.onchange = () => { isi.lainnya = lain.checked; delete salah.gejala; gambar(lain.checked ? '#teksLain' : '[data-lain]'); };
    if ($('#mundur')) $('#mundur').onclick = () => pindah(langkah - 1);
    $('form').onsubmit = e => { e.preventDefault(); lanjut(); };
  }

  function lanjut() {
    if (langkah === 1) {
      if (!isi.nama.trim()) salah.nama = 'Nama pelapor wajib diisi.';
      if (!isi.pc) salah.pc = 'Pilih nomor PC terlebih dahulu.';
      if (salah.nama || salah.pc) return gambar(salah.nama ? '#nama' : '[name=pc]');
      return pindah(2);
    }
    if (langkah === 2) {
      if (!isi.jenis) { salah.jenis = 'Pilih jenis gangguan terlebih dahulu.'; return gambar('[name=jenis]'); }
      if (!isi.gejala.length && !isi.lainnya) { salah.gejala = 'Pilih minimal satu kondisi yang terjadi.'; return gambar('[data-gejala]'); }
      if (isi.lainnya && !isi.teksLain.trim()) { salah.gejala = 'Tuliskan gangguan lainnya.'; return gambar('#teksLain'); }
      return pindah(3);
    }
    const no = nomorBaru++;
    const catatan = isi.catatan.trim();
    tiket.unshift({ no, pc: isi.pc, jenis: layanan[isi.jenis].nama, tgl: hariIni(), status: 'Dilaporkan', pelapor: `${isi.nama.trim()} (${isi.peran})`, ket: daftarGejala().join(', ') + '.' + (catatan ? ' Catatan: ' + catatan : ''), cek: [], tindakan: '', hasil: '' });
    filterStatus = 'Semua';
    popup({ judul: 'Laporan berhasil dikirim', teks: 'Nomor laporan Anda', nomor: kode(no), utama: ['Lihat Tiket', '#tiket'], kedua: ['Kembali ke Beranda', '#beranda'] });
  }
  gambar();
}

function daftarTiket() {
  app.innerHTML = `
  <div class="row">${judul('Daftar Tiket Gangguan', 'Pantau status penanganan setiap laporan gangguan komputer di Laboratorium F4191.')}<a class="btn" href="#lapor">${ikon('add')}Lapor Gangguan Baru</a></div>
  <div class="row tengah"><div class="chips">${['Semua', ...STATUS].map(s => `<button class="chip" aria-pressed="${s === filterStatus}">${s}</button>`).join('')}</div><p class="sub" id="jumlah" aria-live="polite"></p></div>
  <div class="card tabel"><table><thead><tr><th>Nomor Laporan</th><th>Nomor PC</th><th>Jenis Gangguan</th><th>Tanggal</th><th>Status</th><th>Aksi</th></tr></thead><tbody></tbody></table></div>`;
  const isi = () => {
    const t = tiket.filter(t => filterStatus === 'Semua' || t.status === filterStatus);
    $('tbody').innerHTML = t.map(t => `<tr><td class="kode">${kode(t.no)}</td><td class="tebal">${t.pc}</td><td>${t.jenis}</td><td>${t.tgl}</td><td>${tag(t.status)}</td><td><a class="tautan" href="#tangani-${t.no}" aria-label="Buka ${kode(t.no)}">${['Dilaporkan', 'Diperiksa'].includes(t.status) ? 'Tangani' : 'Detail'}</a></td></tr>`).join('') || '<tr><td colspan="6">Belum ada laporan dengan status ini.</td></tr>';
    $('#jumlah').textContent = `Menampilkan ${t.length} laporan`;
  };
  semua('.chip').forEach(b => b.onclick = () => {
    filterStatus = b.textContent;
    semua('.chip').forEach(x => x.setAttribute('aria-pressed', x === b));
    isi();
  });
  isi();
}

function garisWaktu(t) {
  const kini = STATUS.indexOf(t.status);
  return STATUS.map((s, i) => {
    const dilewati = i < kini && s === 'Diteruskan ke Teknisi' && !t.teknisi;
    const k = dilewati ? 'dilewati' : i <= kini ? 'lewat' : '';
    return `<li class="${k}"${i === kini ? ' aria-current="step"' : ''}><i>${k === 'lewat' ? ikon('check') : i + 1}</i>${s.replace('Diteruskan ke ', '')}</li>`;
  }).join('');
}

function penanganan(no) {
  const t = tiket.find(t => t.no === +no);
  if (!t) return daftarTiket();
  const selesai = t.status === 'Selesai';
  const data = [['Nomor Laporan', `<span style="font:600 14px/20px SourceCode,monospace">${kode(t.no)}</span>`], ['Nomor PC', `<b style="font-weight:600">${t.pc}</b>`], ['Jenis Gangguan', `<b style="font-weight:600">${t.jenis}</b>`], ['Pelapor', aman(t.pelapor)], ['Tanggal', t.tgl], ['Keterangan', aman(t.ket)]];
  app.innerHTML = `
  <div class="row tengah"><a class="tautan kembali" style="align-self:center" href="#tiket">${ikon('arrow_back')}Kembali ke Daftar Tiket</a><span id="status" aria-live="polite">${tag(t.status)}</span></div>
  <ol class="card garis-waktu" id="waktu" aria-label="Garis waktu status">${garisWaktu(t)}</ol>
  <div class="dua-kolom balik">
    <aside class="card kotak" style="gap:24px"><h3>Data Laporan</h3><dl>${data.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></aside>
    <section class="card kotak"><fieldset${selesai ? ' disabled' : ''}>
      <div class="stack"><h3>Checklist Pemeriksaan Awal</h3><div class="periksa">${PERIKSA.map(p => `<label><input type="checkbox" value="${p}"${t.cek.includes(p) ? ' checked' : ''}>${p}</label>`).join('')}</div></div>
      <div class="f"><label for="tindakan">Tindakan Perbaikan</label><textarea class="pendek" id="tindakan" maxlength="500" placeholder="Tuliskan tindakan yang dilakukan...">${aman(t.tindakan)}</textarea><span class="salah" id="e-tindakan"></span></div>
      <div class="f"><span class="label" id="lh">Hasil Pengujian</span><div class="hasil" role="radiogroup" aria-labelledby="lh">${['Berfungsi', 'Belum Berfungsi'].map(h => `<label><input type="radio" name="hasil" value="${h}"${t.hasil === h ? ' checked' : ''}>${h}</label>`).join('')}</div><span class="salah" id="e-hasil"></span></div>
      ${selesai ? '' : `<div class="kaki-form" style="padding-top:24px"><button class="btn emas" id="teruskan"${t.status === 'Diteruskan ke Teknisi' ? ' hidden' : ''}>${ikon('forward_to_inbox')}Teruskan ke Teknisi</button><button class="btn" id="selesaikan" style="margin-left:auto">${ikon('check_circle')}Selesaikan</button></div>`}
    </fieldset></section>
  </div>`;
  if (selesai) return;

  let olehTeknisi = t.teknisi || t.status === 'Diteruskan ke Teknisi';
  const ubah = s => { t.status = s; $('#status').innerHTML = tag(s); $('#waktu').innerHTML = garisWaktu(t); $('#teruskan').hidden = s === 'Diteruskan ke Teknisi'; };
  semua('.periksa input').forEach(c => c.onchange = () => { t.cek = semua('.periksa input:checked').map(x => x.value); if (t.status === 'Dilaporkan') ubah('Diperiksa'); });
  $('#tindakan').oninput = e => { t.tindakan = e.target.value; $('#e-tindakan').textContent = ''; if (['Dilaporkan', 'Diperiksa'].includes(t.status)) ubah('Ditangani'); };
  semua('[name=hasil]').forEach(r => r.onchange = () => { t.hasil = r.value; $('#e-hasil').textContent = ''; ubah('Diuji'); });
  $('#teruskan').onclick = () => {
    t.teknisi = olehTeknisi = true;
    t.hasil = '';
    semua('[name=hasil]').forEach(r => { r.checked = false; });
    ubah('Diteruskan ke Teknisi');
    popup({ judul: 'Diteruskan ke teknisi', teks: `${t.pc} akan ditangani staf atau teknisi.`, nomor: kode(t.no), utama: ['Lihat Daftar Tiket', '#tiket'], kedua: ['Kembali ke Beranda', '#beranda'] });
  };
  $('#selesaikan').onclick = () => {
    const tindakan = t.tindakan.trim();
    $('#e-tindakan').textContent = tindakan ? '' : 'Isi tindakan perbaikan terlebih dahulu.';
    $('#e-hasil').textContent = t.hasil ? '' : 'Pilih hasil pengujian terlebih dahulu.';
    if (!tindakan) return $('#tindakan').focus();
    if (!t.hasil) return $('[name=hasil]').focus();
    const berfungsi = t.hasil === 'Berfungsi';
    riwayat.unshift([t.pc, t.jenis, tindakan, t.hasil, hariIni(), olehTeknisi ? 'Staf Teknisi' : 'Asisten Lab']);
    if (berfungsi) t.status = 'Selesai';
    else { t.status = t.teknisi ? 'Diteruskan ke Teknisi' : 'Ditangani'; t.hasil = ''; }
    popup(berfungsi
      ? { judul: 'Penanganan selesai', teks: `${t.pc} berfungsi dan dapat digunakan kembali.`, nomor: kode(t.no), utama: ['Lihat Riwayat', '#riwayat'], kedua: ['Kembali ke Tiket', '#tiket'] }
      : { judul: 'Penanganan dilanjutkan', teks: `${t.pc} belum berfungsi. Hasil uji sudah dicatat di Riwayat.`, nomor: kode(t.no), utama: ['Kembali ke Tiket', '#tiket'], kedua: ['Lihat Riwayat', '#riwayat'] });
  };
}

function halamanRiwayat() {
  app.innerHTML = `
  <div class="row">${judul('Riwayat Penanganan PC', 'Catatan jenis kerusakan, tindakan perbaikan, hasil pengujian, tanggal, dan petugas per nomor PC.')}<div class="cari">${ikon('search')}<input id="cari" aria-label="Cari nomor PC" placeholder="Cari nomor PC (mis. PC-01, PC-07)..."></div></div>
  <p class="sub" id="jumlah" style="text-align:right" aria-live="polite"></p>
  <div class="card tabel riwayat"><table><thead><tr><th style="width:9%">Nomor PC</th><th style="width:21%">Jenis Kerusakan</th><th style="width:33%">Tindakan</th><th>Hasil Pengujian</th><th>Tanggal</th><th>Petugas</th></tr></thead><tbody></tbody></table></div>`;
  const isi = () => {
    const q = $('#cari').value.trim().toLowerCase();
    const r = riwayat.filter(x => x[0].toLowerCase().includes(q));
    $('tbody').innerHTML = r.map(([pc, j, tn, h, tg, p]) => `<tr><td class="kode">${pc}</td><td class="tebal">${j}</td><td>${aman(tn)}</td><td>${tag(h)}</td><td>${tg}</td><td>${p}</td></tr>`).join('') || '<tr><td colspan="6">Tidak ada catatan untuk nomor PC ini.</td></tr>';
    $('#jumlah').textContent = `Menampilkan ${r.length} catatan`;
  };
  $('#cari').oninput = isi;
  isi();
}

function informasi() {
  const tabel = (h, lebar, kepala, baris) => `<section class="stack"><h3>${h}</h3><div class="card tabel info"><table><thead><tr><th style="width:${lebar}">${kepala[0]}</th><th>${kepala[1]}</th></tr></thead><tbody>${baris.map(([a, b]) => `<tr><td class="tebal">${a}</td><td>${b}</td></tr>`).join('')}</tbody></table></div></section>`;
  const panah = ikon('arrow_forward');
  app.innerHTML = judul('Informasi Layanan', 'Latar belakang, tujuan, ruang lingkup, alur layanan, tanggung jawab pihak terkait, dan sumber daya Laboratorium F4191.') + `
  <section class="grid tiga">
    <article class="card"><h3>Latar Belakang</h3><p class="sub">Kegiatan praktikum di Laboratorium Komputer F4191 bergantung pada kesiapan perangkat keras dan perangkat lunak. Pencatatan gangguan yang terstruktur memastikan setiap kendala PC tertangani cepat dan terdokumentasi.</p></article>
    <article class="card"><h3>Tujuan</h3><p class="sub">Memudahkan mahasiswa dan dosen melaporkan kerusakan komputer, mempercepat pemeriksaan awal oleh asisten laboratorium, serta menyediakan riwayat penanganan per unit PC.</p></article>
    <article class="card"><h3>Ruang Lingkup</h3><p class="sub">Mencakup pelaporan, pemeriksaan awal, penanganan atau penerusan ke teknisi, pengujian ulang, hingga pencatatan riwayat seluruh PC dan perangkat pendukung di Laboratorium F4191.</p></article>
  </section>
  <section class="card kotak" style="gap:24px"><h3>Alur Layanan</h3><div class="alur">
    <div><small>1</small>Dilaporkan</div>${panah}<div><small>2</small>Diperiksa</div>${panah}<div class="c"><small>3</small>Ditangani / Diteruskan ke Teknisi</div>${panah}<div class="d"><small>4</small>Diuji</div>${panah}<div class="e"><small>5</small>Selesai</div>
  </div></section>` +
  tabel('Tanggung Jawab', '22.4%', ['Pihak', 'Tanggung Jawab'], [
    ['Mahasiswa / Dosen', 'Melaporkan gangguan komputer yang ditemukan selama kegiatan belajar atau praktikum.'],
    ['Asisten Laboratorium', 'Menerima laporan dan memeriksa awal kondisi monitor, CPU, kabel, serta perangkat terkait.'],
    ['PJ Laboratorium', 'Mengawasi proses penanganan dan berkoordinasi antara asisten laboratorium dengan teknisi.'],
    ['Staf / Teknisi', 'Menangani perbaikan lanjutan pada perangkat keras, jaringan, maupun sistem operasi.']]) +
  tabel('Sumber Daya', '25.3%', ['Kategori Sumber Daya', 'Daftar Perangkat &amp; Fasilitas'], [
    ['Perangkat Keras', 'PC, CPU, monitor, keyboard, mouse, kabel'],
    ['Sistem Operasi &amp; Perangkat Lunak', 'Windows 10 Pro 22H2, Visual Studio Code, Visual Studio, XAMPP, Google Chrome, Microsoft Edge, Windows Defender'],
    ['Jaringan &amp; Kelistrikan', 'LAN, switch, listrik'],
    ['Perangkat Cadangan', 'Perangkat pengganti bila tersedia']]);
}

// ---------- Navigasi ----------
function buka() {
  const [halaman, id] = location.hash.slice(1).split('-');
  if ($('#popup').open) $('#popup').close();
  const rute = {
    beranda: [beranda], layanan: [daftarLayanan], lapor: [lapor], tiket: [daftarTiket], riwayat: [halamanRiwayat], informasi: [informasi],
    detail: [layanan[id] ? detailLayanan : daftarLayanan, 'layanan'], tangani: [penanganan, 'tiket']
  };
  const nama = rute[halaman] ? halaman : 'beranda';
  const [fungsi, menu = nama] = rute[nama];
  app.className = 'wrap' + (nama === 'informasi' ? ' lega' : nama === 'beranda' ? ' dasbor' : '');
  fungsi(id);
  semua('nav a').forEach(a => a.hash === '#' + menu ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  scrollTo(0, 0);
}
semua('[data-icon]').forEach(e => { e.innerHTML = ikon(e.dataset.icon); });
$('#popup').addEventListener('close', () => { if ($('form')) buka(); }); // kosongkan formulir bila popup ditutup dengan Esc
addEventListener('hashchange', buka);
buka();
