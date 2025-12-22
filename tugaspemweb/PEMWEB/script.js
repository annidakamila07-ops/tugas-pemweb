// Mengambil elemen-elemen yang dibutuhkan
const elNama = document.getElementById('nama');
const elProdi = document.getElementById('prodi');
const elFoto = document.getElementById('foto');
const elKontainer = document.getElementById('kontainer-biodata');

// 1. Menggunakan innerHTML untuk mengubah teks
function ubahNama() {
    elNama.innerHTML = "<b>Annida</b>"; // Contoh perubahan teks
}

function ubahProdi() {
    elProdi.innerHTML = "Teknik Informatika";
}

// 2. Menggunakan setAttribute untuk mengganti source gambar
function gantiFoto() {
    // Pastikan kamu punya file gambar lain atau gunakan URL dummy
    elFoto.setAttribute('src', 'foto.jpeg');
}

// 3. Menggunakan .style untuk manipulasi tampilan (CSS)
function sembunyikanBiodata() {
    elKontainer.style.display = "none";
}

function tampilkanBiodata() {
    elKontainer.style.display = "block";
}