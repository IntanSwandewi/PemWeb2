/* 1. FUNGSI UNTUK TOGGLE PENJELASAN */
function togglePenjelasan(idParagraf) {
    const p = document.getElementById(idParagraf);
    
    if (p.style.display === 'none') {
        // Penjelasan tersembunyi, tawarkan untuk menampilkan
        const konfirmasi = confirm("Apakah Anda ingin menampilkan penjelasan ini?");
        if (konfirmasi) {
            p.style.display = 'block';
        }
    } else {
        // Penjelasan terlihat, tawarkan untuk menyembunyikan
        const konfirmasi = confirm("Apakah Anda ingin menyembunyikan penjelasan ini?");
        if (konfirmasi) {
            p.style.display = 'none';
        }
    }
}

/* 2. FUNGSI UNTUK MENGUBAH MODE TAMPILAN (Rapi/Berantakan)*/
function ubahModeTampilan() {
    const body = document.body;
    
    // Cek mode saat ini dan toggle
    if (body.classList.contains('rapi')) {
        // Pindah ke mode berantakan
        body.classList.remove('rapi');
        body.classList.add('berantakan');
        console.log('Mode Tampilan: BERANTAKAN');
    } else {
        // Pindah ke mode rapi
        body.classList.remove('berantakan');
        body.classList.add('rapi');
        console.log('Mode Tampilan: RAPI');
    }
}

// Inisialisasi: memastikan penjelasan terlihat saat halaman pertama kali dimuat
document.addEventListener('DOMContentLoaded', () => {
    const semuaPenjelasan = document.querySelectorAll('.penjelasan');
    semuaPenjelasan.forEach(p => {
        p.style.display = 'block'; // Pastikan semua terlihat default
    });
});