$(document).ready(function() {
    
    // 1. Menggunakan .click() dan .toggle()
    // Ketika pertanyaan diklik, tampilkan/sembunyikan jawaban di bawahnya
    $('.pertanyaan').click(function() {
        $(this).next('.jawaban').toggle(300); // 300 adalah durasi animasi dalam milidetik
    });

    // 2. Menggunakan .hover()
    // Parameter pertama: saat kursor masuk. Parameter kedua: saat kursor keluar.
    $('.pertanyaan').hover(
        function() {
            // Warna biru saat kursor masuk
            $(this).css({
                'background-color': '#007bff',
                'color': 'white'
            });
        }, 
        function() {
            // Kembali normal saat kursor keluar
            $(this).css({
                'background-color': '#f4f4f4',
                'color': 'black'
            });
        }
    );

});