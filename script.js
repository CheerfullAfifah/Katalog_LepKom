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
  "check": "M378-222 130-470l68-68 180 180 383-383 68 68-451 451Z",
  "mail": "M149-135q-39.05 0-66.53-27.48Q55-189.95 55-229v-502q0-39.46 27.47-67.23Q109.95-826 149-826h662q39.46 0 67.23 27.77Q906-770.46 906-731v502q0 39.05-27.77 66.52Q850.46-135 811-135H149Zm331-295L149-653v424h662v-424L480-430Zm0-83 327-218H154l326 218ZM149-653v-78 502-424Z",
  "wifi": "M417-154q-27-27-27-63t27-63q27-27 63-27t63 27q27 27 27 63t-27 63q-27 27-63 27t-63-27ZM248-341l-79-78q70-70 146.5-105.5T480-560q88 0 164.5 35T791-420l-79 79q-61-59-117-82.5T480-447q-59 0-115 23.5T248-341ZM79-510 0-589q93-95 216.5-153T480-800q140 0 263.5 58T960-589l-79 79q-88-81-186-129t-215-48q-117 0-215 48T79-510Z",
  "lock_reset": "M480-55q-90.77 0-170.19-35.63-79.41-35.63-137.61-96Q114-247 82.5-328T56-499h96q-5 71 18.68 134.43 23.68 63.44 68 111.5Q283-205 345.5-176.5 408-148 480.33-148 618-148 714.5-244.32t96.5-234.5Q811-617 714.63-713.5T480-810q-88.58 0-162.68 42.96Q243.22-724.08 200-653h120v94H55v-267h93v86q57-76 143.07-121 86.06-45 188.93-45 88.34 0 165.88 33.4 77.54 33.41 135.46 91.39 57.92 57.97 91.29 135.59Q906-568 906-479.78t-33.45 165.66q-33.44 77.43-91.5 135.28Q723-121 645.59-88 568.19-55 480-55Zm-80-270q-14 0-24.5-10.5T365-360v-120q0-14 11.5-24.5T405-515v-45q0-31 22-53t53-22q31 0 53 22t22 53v45q17 0 28.5 10.5T595-480v120q0 14-10.5 24.5T560-325H400Zm35-190h90v-45q0-19-13-32t-32-13q-19 0-32 13t-13 32v45Z",
  "devices": "M488-557ZM55-135v-94h433v94H55Zm133-154q-39.46 0-67.23-27.77Q93-344.54 93-384v-347q0-39.46 27.77-67.23Q148.54-826 188-826h584q39.05 0 66.53 27.77Q866-770.46 866-731H188v347h300v95H188Zm638 75v-378H627v378h199Zm-207 79q-29 0-50-21t-21-50v-395q0-29.25 21-49.63Q590-671 619-671h216q29 0 50 20.37 21 20.38 21 49.63v395q0 29-21 50t-50 21H619Zm108-342q15.47 0 26.73-11Q765-499 765-514q0-15.47-11.27-26.73Q742.47-552 726.52-552 712-552 701-540.73q-11 11.26-11 27.21Q690-499 701-488t26 11Zm0 74Z",
  "download_for_offline": "M280-284h400v-60H280v60Zm197-122 158-157-42-42-85 84v-199h-60v199l-85-84-42 42 156 157Zm3.14 351Q392-55 314.51-88.08q-77.48-33.09-135.41-91.02-57.93-57.93-91.02-135.27Q55-391.72 55-479.86 55-569 88.08-646.49q33.09-77.48 90.86-134.97 57.77-57.48 135.19-91.01Q391.56-906 479.78-906q89.22 0 166.83 33.45 77.6 33.46 135.01 90.81t90.89 134.87Q906-569.34 906-480q0 88.28-33.53 165.75t-91.01 135.28q-57.49 57.8-134.83 90.89Q569.28-55 480.14-55Zm-.14-94q138 0 234.5-96.37T811-480q0-138-96.5-234.5t-235-96.5q-137.5 0-234 96.5t-96.5 235q0 137.5 96.37 234T480-149Zm0-331Z",
  "language": "M313.5-88q-77.5-33-135-91T88-315q-33-78-33-167t33-166.5Q121-726 178.5-783t135-90Q391-906 480-906t166.5 33q77.5 33 135 90t91 134.5Q906-571 906-482t-33.5 167q-33.5 78-91 136t-135 91Q569-55 480-55T313.5-88ZM479-146q32-35 55-80.5T573-336H388q13 60 36 107t55 83Zm-82-12q-26-36-42.5-80T326-336H180q36 70 85 109.5T397-158Zm165-1q70-22 126.5-67.5T779-336H635q-13 53-30 97t-43 80ZM161-393h154q-3-27-3.5-48t-.5-41q0-25 1-43.5t4-42.5H161q-7 24-9.5 42t-2.5 44q0 25 2.5 45t9.5 44Zm216 0h207q3-31 3.5-50t.5-39q0-20-.5-37.5T584-568H377q-4 31-5 48.5t-1 37.5q0 20 1 39t5 50Zm267 0h154q6-24 9-44t3-45q0-26-3-44t-9-42H645q1 36 2 53t1 33q0 21-1.5 40t-2.5 49Zm-10-233h145q-32-67-88.5-112.5T561-802q26 36 43 78.5t30 97.5Zm-246 0h186q-10-51-36-100.5T479-812q-29 26-50.5 69T388-626Zm-208 0h147q11-52 26.5-94t42.5-81q-74 18-128.5 62T180-626Z",
  "upload_file": "M452-208h60v-205l84 84 42-42-158-153-155 155 42 42 85-86v205ZM229-55q-39.05 0-66.52-27.47Q135-109.95 135-149v-662q0-39.46 27.48-67.23Q189.95-906 229-906h363l234 234v523q0 39.05-27.77 66.53Q770.46-55 731-55H229Zm313-570v-186H229v662h502v-476H542ZM229-811v186-186 662-662Z"
};

// ---------- Data contoh ----------
const layanan = {
  daya: {
    sla: '1 hari kerja',
    nama: 'Komputer Tidak Dapat Dinyalakan', ikon: 'power_settings_new',
    gejala: ['Tombol daya tidak merespons', 'Lampu indikator mati', 'Kabel daya terlepas'],
    ringkas: 'Unit PC tidak merespons saat tombol daya ditekan, lampu indikator mati, atau listrik tidak mengalir.',
    judul: 'Penanganan unit PC yang tidak merespons saat tombol daya ditekan atau tidak mendapatkan aliran listrik.',
    deskripsi: 'Gangguan ini mencakup kondisi unit komputer tidak menyala sama sekali, lampu indikator CPU mati, kabel daya terlepas, atau gangguan pada sumber listrik dan unit power supply di meja praktikum Laboratorium F4191.',
    periksa: 'kabel daya, sumber listrik, CPU, dan monitor'
  },
  monitor: {
    sla: '4 jam kerja',
    nama: 'Monitor Tidak Menyala', ikon: 'monitor',
    gejala: ['Layar gelap', 'Tidak ada sinyal (no signal)', 'Layar berkedip'],
    ringkas: 'Layar tetap gelap, muncul pesan tidak ada sinyal (no signal), atau tampilan berkedip tidak normal.',
    judul: 'Penanganan monitor yang gelap, tidak menerima sinyal, atau berkedip tidak normal.',
    deskripsi: 'Gangguan ini mencakup monitor yang tetap gelap, menampilkan pesan tidak ada sinyal, atau berkedip, baik karena kabel display, kabel daya, maupun monitor itu sendiri.',
    periksa: 'monitor, kabel display, kabel daya, dan CPU'
  },
  bluescreen: {
    sla: '1 hari kerja',
    nama: 'Blue Screen', ikon: 'error',
    gejala: ['Layar biru mendadak', 'Restart berulang', 'Muncul saat membuka aplikasi'],
    ringkas: 'Sistem operasi Windows 10 Pro berhenti mendadak dengan layar biru atau melakukan restart berulang.',
    judul: 'Penanganan komputer yang berhenti mendadak dengan layar biru atau restart berulang.',
    deskripsi: 'Gangguan ini mencakup sistem operasi Windows 10 Pro yang berhenti mendadak dengan layar biru atau melakukan restart berulang saat komputer digunakan.',
    periksa: 'monitor, CPU, kabel, dan perangkat terkait'
  },
  cpu: {
    sla: '2 hari kerja',
    nama: 'Gangguan CPU', ikon: 'memory',
    gejala: ['Kinerja sangat lambat', 'Terdengar bunyi bip', 'Kipas berisik', 'Cepat panas'],
    ringkas: 'Kinerja CPU sangat lambat, terdengar bunyi bip, kipas berisik, atau unit cepat panas saat praktikum.',
    judul: 'Penanganan CPU yang lambat, berbunyi bip, berisik, atau cepat panas.',
    deskripsi: 'Gangguan ini mencakup kinerja CPU yang sangat lambat, bunyi bip, kipas berisik, atau unit yang cepat panas saat digunakan untuk praktikum.',
    periksa: 'CPU, kipas pendingin, kabel, dan perangkat terkait'
  },
  pendukung: {
    sla: '4 jam kerja',
    nama: 'Perangkat Pendukung', ikon: 'keyboard',
    gejala: ['Keyboard bermasalah', 'Mouse bermasalah', 'Kabel rusak atau longgar', 'Koneksi LAN terputus'],
    ringkas: 'Kerusakan pada keyboard, mouse, kabel daya, kabel display, atau koneksi jaringan LAN pada meja PC.',
    judul: 'Penanganan keyboard, mouse, kabel, atau koneksi LAN yang rusak.',
    deskripsi: 'Gangguan ini mencakup kerusakan keyboard, mouse, kabel daya, kabel display, atau koneksi jaringan LAN pada meja PC. Perangkat pengganti digunakan apabila tersedia.',
    periksa: 'keyboard, mouse, kabel, dan koneksi LAN'
  }
};

// Layanan TI umum (pengajuan, bukan gangguan komputer)
const UMUM = ['Berstatus mahasiswa aktif, dosen, atau staf terdaftar.', 'Memiliki NIM/NIP yang valid.'];
const layananTI = {
  email: {
    nama: 'Email Kampus', ikon: 'mail', kategori: 'Komunikasi', sla: '1 hari kerja', berkas: true, pj: 'Divisi Identitas &amp; Layanan Pengguna TI',
    ringkas: 'Aktivasi dan pengelolaan akun surat elektronik resmi berdomain kampus untuk aktivitas akademik dan administrasi.',
    deskripsi: 'Layanan Email Kampus menyediakan alamat surat elektronik resmi institusi dengan kapasitas penyimpanan cloud terintegrasi, akses kalender akademik, serta autentikasi Single Sign-On (SSO) untuk seluruh aplikasi pembelajaran dan administrasi kampus.',
    syarat: ['Berstatus mahasiswa aktif, dosen tetap/tidak tetap, atau staf administrasi terdaftar.', 'Memiliki NIM/NIP yang valid dan tercatat pada pangkalan data akademik atau kepegawaian.', 'Melampirkan pindaian Kartu Tanda Mahasiswa (KTM) atau Kartu Pegawai yang masih berlaku.'],
    gejala: ['Aktivasi akun baru', 'Akun tidak bisa dibuka', 'Penyimpanan penuh']
  },
  wifi: {
    nama: 'Akses Wi-Fi', ikon: 'wifi', kategori: 'Jaringan', sla: '4 jam kerja',
    ringkas: 'Pendaftaran perangkat dan pemulihan koneksi Wi-Fi kampus di area gedung kuliah, laboratorium, dan perpustakaan.',
    syarat: [...UMUM, 'Menyebutkan lokasi dan jenis perangkat yang digunakan.'],
    gejala: ['Daftarkan perangkat baru', 'Tidak bisa terhubung', 'Koneksi lambat atau terputus']
  },
  sandi: {
    nama: 'Reset Password', ikon: 'lock_reset', kategori: 'Akun', sla: '2 jam kerja',
    ringkas: 'Pemulihan kata sandi akun SSO terpadu untuk mengakses portal akademik, e-learning, dan layanan pegawai.',
    syarat: [...UMUM, 'Memiliki email kontak yang aktif untuk menerima tautan pemulihan.'],
    gejala: ['Lupa kata sandi', 'Akun terkunci', 'Kata sandi kedaluwarsa']
  },
  pinjam: {
    nama: 'Pinjam Perangkat', ikon: 'devices', kategori: 'Fasilitas', sla: '1 hari kerja',
    ringkas: 'Peminjaman laptop, proyektor portabel, dan perangkat presentasi untuk kegiatan seminar atau perkuliahan.',
    syarat: [...UMUM, 'Menyebutkan keperluan serta tanggal pinjam dan kembali.', 'Mengembalikan perangkat dalam kondisi baik.'],
    gejala: ['Laptop', 'Proyektor portabel', 'Perangkat presentasi']
  },
  software: {
    nama: 'Instalasi Software', ikon: 'download_for_offline', kategori: 'Fasilitas', sla: '2 hari kerja',
    ringkas: 'Permintaan pemasangan perangkat lunak berlisensi kampus pada komputer laboratorium maupun perangkat dinas.',
    syarat: [...UMUM, 'Perangkat lunak yang diminta berlisensi kampus atau berlisensi bebas.'],
    gejala: ['Pasang software baru', 'Perbarui versi software', 'Aktivasi lisensi']
  },
  hosting: {
    nama: 'Hosting Website', ikon: 'language', kategori: 'Komunikasi', sla: '3 hari kerja',
    ringkas: 'Penyediaan ruang hosting dan subdomain resmi kampus untuk unit kerja, laboratorium riset, dan organisasi mahasiswa.',
    syarat: ['Diajukan atas nama unit kerja, laboratorium riset, atau organisasi mahasiswa.', 'Memiliki penanggung jawab dengan NIM/NIP yang valid.', 'Menyebutkan nama subdomain yang diinginkan.'],
    gejala: ['Hosting dan subdomain baru', 'Tambah kapasitas', 'Website tidak bisa diakses']
  }
};
const cariLayanan = nama => Object.values({ ...layanan, ...layananTI }).find(l => l.nama === nama);

const STATUS = ['Dilaporkan', 'Diperiksa', 'Ditangani', 'Diteruskan ke Teknisi', 'Diuji', 'Selesai'];
const PERIKSA = ['Monitor', 'CPU', 'Kabel', 'Perangkat Terkait'];
const PERIKSA_TI = ['Identitas Pemohon', 'NIM / NIP', 'Persyaratan', 'Ketersediaan Layanan'];

const tiket = [
  { no: 41, pc: 'PC-07', jenis: 'Blue Screen', tgl: '23 Des 2026', status: 'Dilaporkan', pelapor: 'Mahasiswa Praktikum', ket: 'Muncul layar biru saat menjalankan Visual Studio pada sesi praktikum pemrograman.', cek: ['Monitor', 'CPU', 'Kabel'], tindakan: 'Pemeriksaan berkas sistem Windows 10 Pro 22H2, pembaruan driver grafis, dan pengecekan suhu CPU.', hasil: '' },
  { no: 40, pc: 'PC-12', jenis: 'Monitor Tidak Menyala', tgl: '22 Des 2026', status: 'Diperiksa', pelapor: 'Mahasiswa Praktikum', ket: 'Layar tetap gelap walaupun CPU menyala.', cek: ['Monitor'], tindakan: '', hasil: '' },
  { no: 39, pc: 'PC-01', jenis: 'Komputer Tidak Dapat Dinyalakan', tgl: '21 Des 2026', status: 'Diteruskan ke Teknisi', teknisi: true, pelapor: 'Dosen Praktikum', ket: 'PC tidak merespons saat tombol daya ditekan.', cek: PERIKSA.slice(), tindakan: 'Pengecekan unit power supply oleh Staf Teknisi.', hasil: '' },
  { no: 38, pc: 'PC-10', jenis: 'Gangguan CPU', tgl: '21 Des 2026', status: 'Ditangani', pelapor: 'Mahasiswa Praktikum', ket: 'Kipas berisik dan komputer cepat panas.', cek: ['CPU', 'Kabel'], tindakan: 'Pembersihan kipas pendingin.', hasil: '' },
  { no: 37, pc: 'PC-04', jenis: 'Gangguan CPU', tgl: '20 Des 2026', status: 'Diuji', pelapor: 'Mahasiswa Praktikum', ket: 'Kinerja komputer sangat lambat.', cek: PERIKSA.slice(), tindakan: 'Pembersihan kipas dan pemindaian Windows Defender.', hasil: '' },
  { no: 36, pc: 'PC-15', jenis: 'Perangkat Pendukung', tgl: '19 Des 2026', status: 'Selesai', pelapor: 'Mahasiswa Praktikum', ket: 'Mouse tidak terdeteksi.', cek: PERIKSA.slice(), tindakan: 'Penggantian mouse USB dengan perangkat cadangan lab.', hasil: 'Berfungsi' }
];

const riwayat = [
  ['PC-01', 'Komputer Tidak Dapat Dinyalakan', 'Pengecekan unit power supply oleh Staf Teknisi', 'Belum Berfungsi', '21 Des 2026', 'Staf Teknisi'],
  ['PC-15', 'Perangkat Pendukung', 'Penggantian mouse USB dengan perangkat cadangan lab', 'Berfungsi', '19 Des 2026', 'Asisten Lab'],
  ['PC-12', 'Monitor Tidak Menyala', 'Pemasangan ulang kabel display dan penggantian kabel daya', 'Berfungsi', '14 Des 2026', 'Asisten Lab'],
  ['PC-04', 'Gangguan CPU', 'Pembersihan kipas pendingin dan pemindaian Windows Defender', 'Berfungsi', '11 Des 2026', 'PJ Lab'],
  ['PC-07', 'Blue Screen', 'Perbaikan berkas sistem Windows 10 Pro dan pembaruan driver', 'Berfungsi', '9 Des 2026', 'Asisten Lab']
];

let nomorBaru = 42;
let filterStatus = 'Semua';
let filterLayanan = 'Semua';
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
const statusTiket = t => tag(t.status, t.ti && t.status === 'Dilaporkan' ? 'Diajukan' : t.status); // pengajuan layanan TI memakai kata "Diajukan"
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
    <section class="card kotak"><div><h3>Laporan per Jenis Gangguan</h3><p class="sub">Distribusi dari ${tiket.filter(t => !t.ti).length} tiket gangguan aktif dan selesai di Laboratorium F4191</p></div>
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
      <thead><tr><th style="width:21.3%">Nomor Laporan</th><th style="width:14.7%">Nomor PC</th><th style="width:36.5%">Gangguan / Layanan</th><th>Status</th></tr></thead>
      <tbody>${terbaru.map(t => `<tr><td class="kode"><a class="tautan" href="#tangani-${t.no}">${kode(t.no)}</a></td><td class="tebal">${t.pc}</td><td>${t.jenis}</td><td>${statusTiket(t)}</td></tr>`).join('')}</tbody>
    </table></div>
  </section>`;
}

function daftarLayanan() {
  const kategori = ['Semua', 'Gangguan Komputer', 'Akun', 'Jaringan', 'Komunikasi', 'Fasilitas'];
  const daftar = [
    ...Object.entries(layanan).map(([id, l]) => ({ ...l, id, kategori: 'Gangguan Komputer', aksi: 'Laporkan', href: '#lapor-' + id })),
    ...Object.entries(layananTI).map(([id, l]) => ({ ...l, id, aksi: 'Ajukan', href: '#ajukan-' + id }))
  ];
  app.innerHTML = judul('Manajemen Layanan', 'Pilih gangguan komputer Laboratorium F4191 yang ingin dilaporkan atau layanan TI yang ingin diajukan.') + `
  <div class="row tengah"><div class="chips">${kategori.map(k => `<button class="chip" aria-pressed="${k === filterLayanan}">${k}</button>`).join('')}</div><p class="sub" id="jumlah" aria-live="polite"></p></div>
  <section class="grid" id="katalog"></section>`;
  const isi = () => {
    const tampil = daftar.filter(l => filterLayanan === 'Semua' || l.kategori === filterLayanan);
    $('#katalog').innerHTML = tampil.map(l => `
    <article class="card svc">
      <div><div class="row" style="align-items:flex-start;flex-wrap:nowrap"><span class="ikon">${ikon(l.ikon)}</span><span class="pill">${l.kategori}</span></div><h3>${l.nama}</h3><p>${l.ringkas}</p><p class="sla">SLA: ${l.sla}</p></div>
      <div class="kaki"><a class="tautan" href="#detail-${l.id}" aria-label="Lihat detail ${l.nama}">Lihat Detail</a><a class="btn kecil" href="${l.href}" aria-label="${l.aksi} ${l.nama}">${l.aksi}</a></div>
    </article>`).join('');
    $('#jumlah').textContent = `Menampilkan ${tampil.length} layanan`;
  };
  semua('.chip').forEach(b => b.onclick = () => {
    filterLayanan = b.textContent;
    semua('.chip').forEach(x => x.setAttribute('aria-pressed', x === b));
    isi();
  });
  isi();
}

function detailLayanan(id) {
  const ti = !!layananTI[id];
  const l = ti ? layananTI[id] : layanan[id];
  const href = (ti ? '#ajukan-' : '#lapor-') + id;
  const aksi = ti ? 'Ajukan Layanan' : 'Laporkan';
  const syarat = l.syarat || ['Pelapor adalah mahasiswa atau dosen pengguna Laboratorium F4191.', 'Mengetahui nomor PC yang mengalami gangguan (PC-01 sampai PC-20).', 'Memilih jenis gangguan dan kondisi yang terjadi pada komputer.'];
  const alur = ti ? [
    ['Isi Formulir Pengajuan', `Klik tombol Ajukan Layanan, lengkapi data diri (nama, NIM/NIP, email kontak)${l.berkas ? ', dan unggah bukti identitas' : ' dan pilih kebutuhan Anda'}.`],
    ['Verifikasi oleh Tim TI', 'Petugas memeriksa data dan persyaratan, lalu memprosesnya sesuai SLA yang berlaku.'],
    id === 'email' ? ['Terima Kredensial &amp; Aktivasi', 'Detail akun dan kata sandi sementara dikirimkan ke email kontak Anda serta status tiket berubah menjadi Selesai.'] : ['Layanan Selesai', 'Anda dihubungi melalui email kontak dan status tiket berubah menjadi Selesai.']
  ] : [
    ['Dilaporkan', 'Mahasiswa atau dosen mengisi formulir Lapor Gangguan dengan nomor PC dan keterangan kondisi.'],
    ['Diperiksa', `Asisten laboratorium memeriksa awal kondisi ${l.periksa}.`],
    ['Ditangani atau Diteruskan ke Teknisi', 'Jika kendala ringan langsung ditangani asisten; bila memerlukan perbaikan lanjutan diteruskan ke Staf / Teknisi.'],
    ['Diuji &amp; Selesai', 'Komputer diuji ulang hingga berfungsi normal, kemudian dicatat ke dalam Riwayat PC.']
  ];
  const info = ti
    ? [['Pengguna', 'Mahasiswa, Dosen, Staf'], ['Target SLA', `Maksimal ${l.sla}`], ['Biaya', 'Gratis (Fasilitas Kampus)'], ['Penanggung Jawab', l.pj || 'Direktorat Sistem &amp; Teknologi Informasi']]
    : [['Pengguna', 'Mahasiswa, Dosen'], ['Target SLA', `Maksimal ${l.sla}`], ['Penanggung Jawab', 'PJ Laboratorium']];
  const pihak = [
    ['Pelapor', 'Mahasiswa / Dosen melaporkan gangguan yang ditemukan.'],
    ['Pemeriksaan Awal', 'Asisten Laboratorium menerima laporan dan memeriksa awal.'],
    ['Pengawasan', 'PJ Laboratorium mengawasi dan berkoordinasi.'],
    ['Perbaikan Lanjutan', 'Staf / Teknisi menangani perbaikan lanjutan.']
  ];
  app.innerHTML = `
  <a class="tautan kembali" style="margin-bottom:4px" href="#layanan">${ikon('arrow_back')}Kembali ke Daftar Layanan</a>
  <section class="card kepala">
    <div><span class="ikon besar">${ikon(l.ikon)}</span><span><span class="chips"><span class="pill">${ti ? l.kategori : 'Laboratorium F4191'}</span><span class="tag selesai">Layanan Aktif</span></span><h1>${l.nama}</h1><p class="lead">${l.judul || l.ringkas}</p></span></div>
    <a class="btn" href="${href}">${aksi} ${ikon('arrow_forward')}</a>
  </section>
  <div class="dua-kolom">
    <div class="stack" style="gap:24px">
      <section class="card kotak"><h3>${ti ? 'Deskripsi Layanan' : 'Deskripsi Gangguan'}</h3><p class="sub">${l.deskripsi || l.ringkas}</p></section>
      <section class="card kotak"><h3>${ti ? 'Syarat Pengajuan' : 'Syarat Pelaporan'}</h3><ul class="syarat">${syarat.map(x => `<li>${ikon('check_circle')}${x}</li>`).join('')}</ul></section>
      <section class="card kotak"><h3>${ti ? 'Langkah Pengajuan' : 'Alur Penanganan'}</h3><ol>${alur.map(([a, b], i) => `<li><i>${i + 1}</i><div><b>${a}</b><span>${b}</span></div></li>`).join('')}</ol></section>
    </div>
    <div class="stack" style="gap:24px">
      <aside class="card kotak" style="gap:24px"><h3>Informasi Layanan</h3>
        <dl class="tebal-dd">${info.map(([a, b]) => `<div><dt>${a}</dt><dd${a === 'Target SLA' ? ' style="color:var(--pistachio-tua)"' : ''}>${b}</dd></div>`).join('')}</dl>
        <a class="btn" href="${href}">${aksi}</a></aside>
      ${ti ? '' : `<aside class="card kotak" style="gap:24px"><h3>Pihak yang Terlibat</h3><dl class="hijau">${pihak.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></aside>`}
    </div>
  </div>`;
}

// Formulir 3 langkah. "id" bisa berupa jenis gangguan (daya, cpu, ...) atau nomor PC (PC04).
function lapor(id = '', ti = false) {
  const daftar = ti ? layananTI : layanan; // ti = pengajuan layanan TI, selain itu laporan gangguan
  const wajibBerkas = () => ti && isi.jenis && daftar[isi.jenis].berkas;
  const pcAwal = id.replace(/^PC(\d\d)$/, 'PC-$1');
  const isi = { nama: '', nim: '', email: '', berkas: null, peran: 'Mahasiswa', pc: DAFTAR_PC.includes(pcAwal) ? pcAwal : '', jenis: daftar[id] ? id : '', gejala: [], lainnya: false, teksLain: '', catatan: '' };
  let langkah = 1;
  const salah = {};
  const wajib = '<em>*</em>';
  const pesan = k => `<span class="salah" id="e-${k}" role="alert">${salah[k] || ''}</span>`;
  const radio = (nama, nilai, isiLabel, kls) => `<label class="opsi ${kls}"><input type="radio" name="${nama}" value="${nilai}"${isi[nama] === nilai ? ' checked' : ''}>${isiLabel}</label>`;
  const cek = (nilai, on, atribut) => `<label class="opsi gejala"><input type="checkbox" value="${nilai}"${on ? ' checked' : ''} ${atribut}>${nilai}<span class="tanda">${ikon('check_circle')}</span></label>`;
  const daftarGejala = () => [...isi.gejala, ...(isi.lainnya ? ['Lainnya: ' + isi.teksLain.trim()] : [])];

  const isiLangkah = {
    1: () => `<div class="row tengah"><h3>1. ${ti ? 'Data Pemohon' : 'Data Pelapor &amp; Unit PC'}</h3><span class="salah">* wajib diisi</span></div>
      <div class="pasang">
        <div class="f"><label for="nama">${ti ? 'Nama Pemohon' : 'Nama Pelapor'} ${wajib}</label><input id="nama" maxlength="80" value="${aman(isi.nama)}" placeholder="Contoh: Mahasiswa Kelompok 3">${pesan('nama')}</div>
        <div class="grup" role="radiogroup" aria-labelledby="l-peran"><span class="label" id="l-peran">Peran ${wajib}</span><div class="peran${ti ? ' tiga' : ''}">${(ti ? ['Mahasiswa', 'Dosen', 'Staf'] : ['Mahasiswa', 'Dosen']).map(x => radio('peran', x, `${x}<span class="tanda">${ikon('check_circle')}</span>`, '')).join('')}</div></div>
      </div>
      ${ti ? `<div class="pasang">
        <div class="f"><label for="nim">NIM / NIP ${wajib}</label><input id="nim" maxlength="30" inputmode="numeric" value="${aman(isi.nim)}" placeholder="Contoh: 2306198421">${pesan('nim')}</div>
        <div class="f"><label for="email">Email Kontak (pribadi) ${wajib}</label><input id="email" type="email" maxlength="100" value="${aman(isi.email)}" placeholder="Contoh: nama@example.com">${pesan('email')}</div>
      </div>` : `<div class="grup" role="radiogroup" aria-labelledby="l-pc"><span class="label" id="l-pc">Nomor PC ${wajib}</span><div class="pilih-pc">${DAFTAR_PC.map(x => radio('pc', x, x, 'pc')).join('')}</div>${pesan('pc')}</div>`}`,
    2: () => `<div class="row tengah"><h3>2. ${ti ? 'Pilih Layanan' : 'Jenis Gangguan'}</h3><span class="salah">* wajib diisi</span></div>
      <div class="grup" role="radiogroup" aria-labelledby="l-jenis"><span class="label" id="l-jenis">${ti ? 'Layanan' : 'Pilih gangguan'} ${wajib}</span><div class="pilih-jenis">${Object.entries(daftar).map(([k, l]) => radio('jenis', k, `<span class="ikon">${ikon(l.ikon)}</span>${l.nama}<span class="tanda">${ikon('check_circle')}</span>`, 'jenis')).join('')}</div>${pesan('jenis')}</div>
      ${isi.jenis ? `<div class="grup" role="group" aria-labelledby="l-gejala"><span class="label" id="l-gejala">${ti ? 'Apa kebutuhan Anda?' : 'Apa yang terjadi?'} ${wajib} <span class="sub" style="font-weight:400">(boleh lebih dari satu)</span></span><div class="pilih-gejala">${daftar[isi.jenis].gejala.map(g => cek(g, isi.gejala.includes(g), 'data-gejala')).join('')}${cek('Lainnya', isi.lainnya, 'data-lain')}</div>
      ${isi.lainnya ? `<div class="f"><input id="teksLain" maxlength="150" aria-label="Keterangan lainnya" value="${aman(isi.teksLain)}" placeholder="Tuliskan singkat keterangan lainnya..."></div>` : ''}${pesan('gejala')}</div>` : ''}
      ${wajibBerkas() ? `<div class="f"><span class="label" id="l-berkas">Unggah KTM / Kartu Pegawai ${wajib}</span><div class="unggah">${ikon('upload_file')}<b id="nama-berkas">${isi.berkas ? aman(isi.berkas.name) : 'Pilih berkas KTM atau Kartu Pegawai yang masih berlaku'}</b><span class="sub">Format PDF, JPG, atau PNG (maks. 5 MB)</span><input type="file" id="berkas" accept=".pdf,.jpg,.jpeg,.png" aria-labelledby="l-berkas nama-berkas"></div>${pesan('berkas')}</div>` : ''}`,
    3: () => `<div class="row tengah"><h3>3. Konfirmasi ${ti ? 'Pengajuan' : 'Laporan'}</h3></div>
      <dl class="ringkas">${(ti
        ? [['Nama Pemohon', aman(isi.nama)], ['Peran', isi.peran], ['NIM / NIP', aman(isi.nim)], ['Email Kontak', aman(isi.email)], ['Layanan', daftar[isi.jenis].nama], ['Kebutuhan', aman(daftarGejala().join(', '))], ...(wajibBerkas() ? [['Lampiran', aman(isi.berkas.name)]] : []), ['Target SLA', `Maksimal ${daftar[isi.jenis].sla}`]]
        : [['Nama Pelapor', aman(isi.nama)], ['Peran', isi.peran], ['Nomor PC', isi.pc], ['Jenis Gangguan', daftar[isi.jenis].nama], ['Yang Terjadi', aman(daftarGejala().join(', '))], ['Target SLA', `Maksimal ${daftar[isi.jenis].sla}`]]).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
      <div class="f"><label for="catatan">Catatan Tambahan <span class="sub" style="font-weight:400">(opsional)</span></label><textarea class="pendek" id="catatan" maxlength="500" placeholder="Tambahkan catatan jika perlu...">${aman(isi.catatan)}</textarea></div>`
  };

  function gambar(fokus) {
    app.innerHTML = `<div class="sempit">
    ${ti ? judul('Formulir Pengajuan Layanan', 'Ajukan layanan TI kampus dalam 3 langkah mudah.') : judul('Lapor Gangguan Komputer', 'Laporkan kendala komputer di Laboratorium F4191 dalam 3 langkah mudah.')}
    <ol class="card progres" aria-label="Progres pelaporan">${['Data', ti ? 'Layanan' : 'Gangguan', 'Konfirmasi'].map((n, i) => `<li class="${i + 1 < langkah ? 'lewat' : i + 1 === langkah ? 'kini' : ''}"${i + 1 === langkah ? ' aria-current="step"' : ''}><i>${i + 1 < langkah ? ikon('check') : i + 1}</i><div><small>Langkah ${i + 1}</small><b>${n}</b></div></li>`).join('')}</ol>
    <form class="card" novalidate>${isiLangkah[langkah]()}
      <div class="kaki-form">${langkah === 1 ? '<a class="btn ghost" href="#layanan">Batal</a>' : `<button type="button" class="btn ghost" id="mundur">Kembali</button>`}<button class="btn">${langkah === 3 ? ikon('send') + (ti ? 'Kirim Pengajuan' : 'Kirim Laporan') : 'Lanjut' + ikon('arrow_forward')}</button></div>
    </form></div>`;
    pasang();
    const el = fokus && $(fokus);
    if (el) el.focus({ preventScroll: true });
  }
  const hapusSalah = k => { delete salah[k]; const x = $('#e-' + k); if (x) x.textContent = ''; };
  const pindah = n => { langkah = n; Object.keys(salah).forEach(k => delete salah[k]); gambar(); scrollTo(0, 0); };

  function pasang() {
    ['nama', 'nim', 'email', 'teksLain', 'catatan'].forEach(k => { const el = $('#' + k); if (el) el.oninput = () => { isi[k] = el.value; hapusSalah(k === 'teksLain' ? 'gejala' : k); }; });
    semua('[name=peran],[name=pc]').forEach(r => r.onchange = () => { isi[r.name] = r.value; hapusSalah(r.name); });
    semua('[name=jenis]').forEach(r => r.onchange = () => {
      Object.assign(isi, { jenis: r.value, gejala: [], lainnya: false, teksLain: '' });
      delete salah.jenis; delete salah.gejala;
      gambar(`[name=jenis][value=${r.value}]`);
    });
    semua('[data-gejala]').forEach(c => c.onchange = () => { isi.gejala = semua('[data-gejala]:checked').map(x => x.value); hapusSalah('gejala'); });
    const lain = $('[data-lain]');
    if (lain) lain.onchange = () => { isi.lainnya = lain.checked; delete salah.gejala; gambar(lain.checked ? '#teksLain' : '[data-lain]'); };
    if ($('#berkas')) $('#berkas').onchange = e => { const b = e.target.files[0]; if (b) { isi.berkas = b; $('#nama-berkas').textContent = b.name; hapusSalah('berkas'); } };
    if ($('#mundur')) $('#mundur').onclick = () => pindah(langkah - 1);
    $('form').onsubmit = e => { e.preventDefault(); lanjut(); };
  }

  function lanjut() {
    if (langkah === 1) {
      if (!isi.nama.trim()) salah.nama = `Nama ${ti ? 'pemohon' : 'pelapor'} wajib diisi.`;
      if (!ti && !isi.pc) salah.pc = 'Pilih nomor PC terlebih dahulu.';
      if (ti && !isi.nim.trim()) salah.nim = 'NIM / NIP wajib diisi.';
      if (ti && !/^\S+@\S+\.\S+$/.test(isi.email.trim())) salah.email = isi.email.trim() ? 'Format email belum benar.' : 'Email kontak wajib diisi.';
      const pertama = ['nama', 'nim', 'email', 'pc'].find(k => salah[k]);
      if (pertama) return gambar(pertama === 'pc' ? '[name=pc]' : '#' + pertama);
      return pindah(2);
    }
    if (langkah === 2) {
      if (!isi.jenis) { salah.jenis = `Pilih ${ti ? 'layanan' : 'jenis gangguan'} terlebih dahulu.`; return gambar('[name=jenis]'); }
      if (!isi.gejala.length && !isi.lainnya) { salah.gejala = `Pilih minimal satu ${ti ? 'kebutuhan' : 'kondisi yang terjadi'}.`; return gambar('[data-gejala]'); }
      if (isi.lainnya && !isi.teksLain.trim()) { salah.gejala = 'Tuliskan keterangan lainnya.'; return gambar('#teksLain'); }
      if (wajibBerkas()) {
        const b = isi.berkas;
        if (!b) salah.berkas = 'KTM atau Kartu Pegawai wajib diunggah.';
        else if (!/\.(pdf|jpe?g|png)$/i.test(b.name)) salah.berkas = 'Gunakan berkas PDF, JPG, atau PNG.';
        else if (b.size > 5 * 1024 * 1024) salah.berkas = 'Ukuran berkas melebihi 5 MB.';
        if (salah.berkas) return gambar('#berkas');
      }
      return pindah(3);
    }
    const no = nomorBaru++;
    const catatan = isi.catatan.trim();
    tiket.unshift({ no, ti, pc: ti ? '–' : isi.pc, jenis: daftar[isi.jenis].nama, tgl: hariIni(), status: 'Dilaporkan', pelapor: `${isi.nama.trim()} (${isi.peran})`, ...(ti && { nim: isi.nim.trim(), email: isi.email.trim(), berkas: wajibBerkas() ? isi.berkas.name : '' }), ket: daftarGejala().join(', ') + '.' + (catatan ? ' Catatan: ' + catatan : ''), cek: [], tindakan: '', hasil: '' });
    filterStatus = 'Semua';
    popup({ judul: ti ? 'Pengajuan berhasil dikirim' : 'Laporan berhasil dikirim', teks: `Akan diproses maksimal ${daftar[isi.jenis].sla}. Nomor tiket Anda:`, nomor: kode(no), utama: ['Lihat Tiket', '#tiket'], kedua: ['Kembali ke Beranda', '#beranda'] });
  }
  gambar();
}

function daftarTiket() {
  app.innerHTML = `
  <div class="row">${judul('Daftar Tiket', 'Pantau status laporan gangguan komputer Laboratorium F4191 dan pengajuan layanan TI.')}<a class="btn" href="#lapor">${ikon('add')}Lapor Gangguan Baru</a></div>
  <div class="row tengah"><div class="chips">${['Semua', ...STATUS].map(s => `<button class="chip" data-status="${s}" aria-pressed="${s === filterStatus}">${s === 'Dilaporkan' ? 'Dilaporkan / Diajukan' : s}</button>`).join('')}</div><p class="sub" id="jumlah" aria-live="polite"></p></div>
  <div class="card tabel"><table><thead><tr><th>Nomor Laporan</th><th>Nomor PC</th><th>Gangguan / Layanan</th><th>Tanggal</th><th>Status</th><th>Aksi</th></tr></thead><tbody></tbody></table></div>`;
  const isi = () => {
    const t = tiket.filter(t => filterStatus === 'Semua' || t.status === filterStatus);
    $('tbody').innerHTML = t.map(t => `<tr><td class="kode">${kode(t.no)}</td><td class="tebal">${t.pc}</td><td>${t.jenis}</td><td>${t.tgl}</td><td>${statusTiket(t)}</td><td><a class="tautan" href="#tangani-${t.no}" aria-label="Buka ${kode(t.no)}">${['Dilaporkan', 'Diperiksa'].includes(t.status) ? 'Tangani' : 'Detail'}</a></td></tr>`).join('') || '<tr><td colspan="6">Belum ada laporan dengan status ini.</td></tr>';
    $('#jumlah').textContent = `Menampilkan ${t.length} tiket`;
  };
  semua('.chip').forEach(b => b.onclick = () => {
    filterStatus = b.dataset.status;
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
    return `<li class="${k}"${i === kini ? ' aria-current="step"' : ''}><i>${k === 'lewat' ? ikon('check') : i + 1}</i>${t.ti && s === 'Dilaporkan' ? 'Diajukan' : s.replace('Diteruskan ke ', '')}</li>`;
  }).join('');
}

function penanganan(no) {
  const t = tiket.find(t => t.no === +no);
  if (!t) return daftarTiket();
  const selesai = t.status === 'Selesai';
  const data = [[t.ti ? 'Nomor Tiket' : 'Nomor Laporan', `<span style="font:600 14px/20px SourceCode,monospace">${kode(t.no)}</span>`], ...(t.ti ? [] : [['Nomor PC', `<b style="font-weight:600">${t.pc}</b>`]]), [t.ti ? 'Layanan' : 'Jenis Gangguan', `<b style="font-weight:600">${t.jenis}</b>`], ['Target SLA', `<b style="font-weight:600;color:var(--pistachio-tua)">Maksimal ${cariLayanan(t.jenis).sla}</b>`], [t.ti ? 'Pemohon' : 'Pelapor', aman(t.pelapor)], ...(t.ti ? [['NIM / NIP', aman(t.nim)], ['Email Kontak', aman(t.email)], ...(t.berkas ? [['Lampiran', aman(t.berkas)]] : [])] : []), ['Tanggal', t.tgl], ['Keterangan', aman(t.ket)]];
  app.innerHTML = `
  <div class="row tengah"><a class="tautan kembali" style="align-self:center" href="#tiket">${ikon('arrow_back')}Kembali ke Daftar Tiket</a><span id="status" aria-live="polite">${statusTiket(t)}</span></div>
  <ol class="card garis-waktu" id="waktu" aria-label="Garis waktu status">${garisWaktu(t)}</ol>
  <div class="dua-kolom balik">
    <aside class="card kotak" style="gap:24px"><h3>${t.ti ? 'Data Pengajuan' : 'Data Laporan'}</h3><dl>${data.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></aside>
    <section class="card kotak"><fieldset${selesai ? ' disabled' : ''}>
      <div class="stack"><h3>${t.ti ? 'Checklist Verifikasi' : 'Checklist Pemeriksaan Awal'}</h3><div class="periksa">${(t.ti ? PERIKSA_TI : PERIKSA).map(p => `<label><input type="checkbox" value="${p}"${t.cek.includes(p) ? ' checked' : ''}>${p}</label>`).join('')}</div></div>
      <div class="f"><label for="tindakan">${t.ti ? 'Tindakan' : 'Tindakan Perbaikan'}</label><textarea class="pendek" id="tindakan" maxlength="500" placeholder="Tuliskan tindakan yang dilakukan...">${aman(t.tindakan)}</textarea><span class="salah" id="e-tindakan"></span></div>
      <div class="f"><span class="label" id="lh">Hasil Pengujian</span><div class="hasil" role="radiogroup" aria-labelledby="lh">${(t.ti ? ['Terpenuhi', 'Belum Terpenuhi'] : ['Berfungsi', 'Belum Berfungsi']).map(h => `<label><input type="radio" name="hasil" value="${h}"${t.hasil === h ? ' checked' : ''}>${h}</label>`).join('')}</div><span class="salah" id="e-hasil"></span></div>
      ${selesai ? '' : `<div class="kaki-form" style="padding-top:24px"><button class="btn emas" id="teruskan"${t.status === 'Diteruskan ke Teknisi' ? ' hidden' : ''}>${ikon('forward_to_inbox')}Teruskan ke Teknisi</button><button class="btn" id="selesaikan" style="margin-left:auto">${ikon('check_circle')}Selesaikan</button></div>`}
    </fieldset></section>
  </div>`;
  if (selesai) return;

  const subjek = t.ti ? t.jenis : t.pc;
  let olehTeknisi = t.teknisi || t.status === 'Diteruskan ke Teknisi';
  const ubah = s => { t.status = s; $('#status').innerHTML = statusTiket(t); $('#waktu').innerHTML = garisWaktu(t); $('#teruskan').hidden = s === 'Diteruskan ke Teknisi'; };
  semua('.periksa input').forEach(c => c.onchange = () => { t.cek = semua('.periksa input:checked').map(x => x.value); if (t.status === 'Dilaporkan') ubah('Diperiksa'); });
  $('#tindakan').oninput = e => { t.tindakan = e.target.value; $('#e-tindakan').textContent = ''; if (['Dilaporkan', 'Diperiksa'].includes(t.status)) ubah('Ditangani'); };
  semua('[name=hasil]').forEach(r => r.onchange = () => { t.hasil = r.value; $('#e-hasil').textContent = ''; ubah('Diuji'); });
  $('#teruskan').onclick = () => {
    t.teknisi = olehTeknisi = true;
    t.hasil = '';
    semua('[name=hasil]').forEach(r => { r.checked = false; });
    ubah('Diteruskan ke Teknisi');
    popup({ judul: 'Diteruskan ke teknisi', teks: `${subjek} akan ditangani staf atau teknisi.`, nomor: kode(t.no), utama: ['Lihat Daftar Tiket', '#tiket'], kedua: ['Kembali ke Beranda', '#beranda'] });
  };
  $('#selesaikan').onclick = () => {
    const tindakan = t.tindakan.trim();
    $('#e-tindakan').textContent = tindakan ? '' : 'Isi tindakan terlebih dahulu.';
    $('#e-hasil').textContent = t.hasil ? '' : 'Pilih hasil pengujian terlebih dahulu.';
    if (!tindakan) return $('#tindakan').focus();
    if (!t.hasil) return $('[name=hasil]').focus();
    const berfungsi = ['Berfungsi', 'Terpenuhi'].includes(t.hasil);
    if (!t.ti) riwayat.unshift([t.pc, t.jenis, tindakan, t.hasil, hariIni(), olehTeknisi ? 'Staf Teknisi' : 'Asisten Lab']);
    if (berfungsi) t.status = 'Selesai';
    else { t.status = t.teknisi ? 'Diteruskan ke Teknisi' : 'Ditangani'; t.hasil = ''; }
    popup(berfungsi
      ? { judul: 'Penanganan selesai', teks: t.ti ? `Layanan ${t.jenis} sudah selesai diproses.` : `${t.pc} berfungsi dan dapat digunakan kembali.`, nomor: kode(t.no), utama: t.ti ? ['Kembali ke Tiket', '#tiket'] : ['Lihat Riwayat', '#riwayat'], kedua: t.ti ? ['Kembali ke Beranda', '#beranda'] : ['Kembali ke Tiket', '#tiket'] }
      : { judul: 'Penanganan dilanjutkan', teks: t.ti ? `Layanan ${t.jenis} belum terpenuhi dan akan diproses kembali.` : `${t.pc} belum berfungsi. Hasil uji sudah dicatat di Riwayat.`, nomor: kode(t.no), utama: ['Kembali ke Tiket', '#tiket'], kedua: t.ti ? ['Kembali ke Beranda', '#beranda'] : ['Lihat Riwayat', '#riwayat'] });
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
  app.innerHTML = judul('Informasi Layanan', 'Latar belakang, tujuan, ruang lingkup, alur layanan, tanggung jawab pihak terkait, SLA, dan sumber daya Laboratorium F4191.') + `
  <section class="grid tiga">
    <article class="card"><h3>Latar Belakang</h3><p class="sub">Kegiatan praktikum di Laboratorium Komputer F4191 bergantung pada kesiapan perangkat keras dan perangkat lunak. Pencatatan gangguan yang terstruktur memastikan setiap kendala PC tertangani cepat dan terdokumentasi.</p></article>
    <article class="card"><h3>Tujuan</h3><p class="sub">Memudahkan mahasiswa dan dosen melaporkan kerusakan komputer, mempercepat pemeriksaan awal oleh asisten laboratorium, serta menyediakan riwayat penanganan per unit PC. Layanan ini juga memudahkan mahasiswa, dosen, dan staf mengajukan layanan TI kampus serta memantau prosesnya.</p></article>
    <article class="card"><h3>Ruang Lingkup</h3><p class="sub">Mencakup pelaporan, pemeriksaan awal, penanganan atau penerusan ke teknisi, pengujian ulang, hingga pencatatan riwayat seluruh PC dan perangkat pendukung di Laboratorium F4191. Juga mencakup pengajuan layanan TI: ${Object.values(layananTI).map(l => l.nama).join(', ')}.</p></article>
  </section>
  <section class="card kotak" style="gap:24px"><h3>Alur Layanan</h3><div class="alur">
    <div><small>1</small>Dilaporkan</div>${panah}<div><small>2</small>Diperiksa</div>${panah}<div class="c"><small>3</small>Ditangani / Diteruskan ke Teknisi</div>${panah}<div class="d"><small>4</small>Diuji</div>${panah}<div class="e"><small>5</small>Selesai</div>
  </div></section>` +
  tabel('Tanggung Jawab', '22.4%', ['Pihak', 'Tanggung Jawab'], [
    ['Mahasiswa / Dosen', 'Melaporkan gangguan komputer yang ditemukan selama kegiatan belajar atau praktikum, serta mengajukan layanan TI.'],
    ['Staf', 'Mengajukan layanan TI yang dibutuhkan.'],
    ['Asisten Laboratorium', 'Menerima laporan dan memeriksa awal kondisi monitor, CPU, kabel, serta perangkat terkait.'],
    ['PJ Laboratorium', 'Mengawasi proses penanganan dan berkoordinasi antara asisten laboratorium dengan teknisi.'],
    ['Staf / Teknisi', 'Menangani perbaikan lanjutan pada perangkat keras, jaringan, maupun sistem operasi.'],
    ['Tim TI', 'Memverifikasi data dan persyaratan, lalu memproses pengajuan layanan TI sesuai SLA.']]) +
  tabel('Target Waktu Layanan (SLA)', '30%', ['Layanan', 'Target Penyelesaian'], Object.values({ ...layanan, ...layananTI }).map(l => [l.nama, `Maksimal ${l.sla}`])) +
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
    beranda: [beranda], layanan: [daftarLayanan], lapor: [lapor], ajukan: [i => lapor(i, true), 'layanan'], tiket: [daftarTiket], riwayat: [halamanRiwayat], informasi: [informasi],
    detail: [layanan[id] || layananTI[id] ? detailLayanan : daftarLayanan, 'layanan'], tangani: [penanganan, 'tiket']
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
