// Mengambil referensi elemen dari HTML
const inputTugas = document.getElementById('inputTugas');
const daftarTugas = document.getElementById('daftarTugas');

// Fungsi untuk menambah <li> baru
function tambahTugas() {
    const teksTugas = inputTugas.value;

    if (teksTugas !== "") {
        // 1. Menggunakan createElement() untuk membuat tag <li>
        const liBaru = document.createElement('li');
        
        // Mengisi konten teks ke dalam <li>
        liBaru.innerText = teksTugas;

        // 2. Menggunakan appendChild() untuk memasukkannya ke dalam <ul>
        daftarTugas.appendChild(liBaru);

        // Membersihkan input setelah menambah
        inputTugas.value = "";
    } else {
        alert("Silakan ketik tugas terlebih dahulu!");
    }
}

// Fungsi untuk menghapus <li> terakhir
function hapusTerakhir() {
    // Mencari elemen <li> terakhir di dalam <ul>
    const itemTerakhir = daftarTugas.lastElementChild;

    if (itemTerakhir) {
        // 3. Menggunakan removeChild() untuk menghapus elemen spesifik
        daftarTugas.removeChild(itemTerakhir);
    } else {
        alert("Tidak ada tugas yang bisa dihapus.");
    }
}