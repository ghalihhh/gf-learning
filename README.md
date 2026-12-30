# Ghalih Foundation Digital Learning Center v3.1

Materi pelatihan AI & Keterampilan Komputer untuk Kehidupan Sehari-hari dan Kesejahteraan Finansial — PMI Kaohsiung, 3, 10, 17, 24 Januari 2027. Instruktur: Muhammad Ghalih.

## Publikasi GitHub Pages
1. Ekstrak ZIP dan unggah seluruh isi paket (termasuk file .nojekyll) ke folder root repository GitHub Pages. Untuk pembaruan, ganti berkas versi lama dengan berkas paket ini. icon.svg versi lama tidak diperlukan.
2. Aktifkan GitHub Pages melalui pengaturan repository; gunakan branch dan folder yang berisi index.html.
3. Buka alamat HTTPS yang ditampilkan GitHub. Muat ulang satu kali setelah pembaruan agar service worker baru aktif.
4. Uji dari perangkat iPhone/Android sebelum membagikan alamat kepada peserta. Akses offline memerlukan kunjungan pertama yang berhasil melalui HTTPS.

## Checklist peserta
- Empat pertemuan utama, 12 tugas praktik, setiap kuis minimal 3/5. Latihan tambahan dan evaluasi pre/post tidak mengubah syarat ini.
- Tandai setiap pertemuan selesai, isi nama lengkap dengan penulisan yang benar, konfirmasi nama, lalu buat pratinjau.
- Periksa pratinjau dan unduh PNG. Tombol Bagikan gambar tersedia jika browser mendukung Web Share untuk file; alternatifnya tekan lama gambar dan simpan, lalu kirim manual kepada admin.
- Nama digunakan admin untuk penerbitan sertifikat secara manual. PNG bukan sertifikat dan bukan bukti yang kebal manipulasi. Admin memverifikasi hasil setelah menerima gambar. Tidak ada penerbitan sertifikat otomatis.
- Nama, progres, catatan dan hasil evaluasi tersimpan lokal pada browser; jangan unggah cadangan JSON atau hasil peserta ke repository. Simpan cadangan secara pribadi. Cadangan versi sebelumnya dapat digunakan; progres yang konsisten dipertahankan.
- Pada perangkat bersama, hapus data melalui halaman Bantuan setelah menyimpan cadangan yang diperlukan.

## Branding
Logo resmi diambil dari URL yang diberikan pemilik:
https://gpp.or.id/wp-content/uploads/2022/09/07-42-45-cropped-1-768x265-2.png

Berkas logo-gf.png mempertahankan PNG asli 768 × 265. Logo yang sama tertanam di index.html, digunakan pada gambar checklist, dan ditata dalam ikon aplikasi PNG. Tidak perlu koneksi ke server logo saat membuka HTML. Layanan aplikasi eksternal dan suara Mandarin tertentu tetap memerlukan dukungan internet/perangkat.

## Validasi v3.1
- Parsing HTML dan ID statis unik; sintaks semua skrip dan service worker lulus.
- Logo tertanam identik byte-per-byte; ikon PNG 192 dan 512 px sesuai ukuran.
- Data materi: 4 modul, 120 menit/modul, 20 kuis, 12 tugas.
- Logika penyelesaian dan normalisasi progres diuji: rekaman valid dipertahankan, skor tidak valid dan praktik yang tidak selesai ditolak.
- PNG contoh dibuat menggunakan renderer Canvas aplikasi dengan nama pendek dan panjang; inspeksi visual telah dilakukan. Alur pratinjau, tombol unduh, dan invalidasi nama diuji dengan DOM simulasi.
- Pengujian browser/layout penuh, penyimpanan gambar dan Web Share di Safari/Chrome mobile serta cache PWA melalui GitHub Pages belum diuji pada perangkat nyata. Lakukan uji coba sebelum akses publik.

## Riwayat fitur
v2–v3: modul utama, prompt studio, CV, Mandarin, desain/video, spreadsheet, keamanan, simulasi anggaran, pre/post-test, pencarian, portofolio, checklist PNG, mode gelap, ukuran bacaan, cache dan backup/restore.
v3.1: logo resmi offline, ikon bermerek, checklist dengan pratinjau, nama panjang, opsi share jika didukung, akses lanjut belajar, normalisasi progres, dan cache per lingkup repository.
