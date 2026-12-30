# Portofolio Prayogi Adi Putra
Live: https://prayogiadi.github.io

## Cara mengubah
- **Karya**: `assets/js/works.js`, satu baris = satu karya.
  - Dari YouTube: `{t:"Judul",c:"Klien",y:2027,k:"motion",r:"Peran",yt:"ID_YOUTUBE"},`
  - File sendiri: video di `assets/video/nama.mp4`, sampul di `assets/images/poster/nama.jpg`, lalu pakai `file:"nama"` sebagai ganti `yt`. Video vertikal tambah `v:1`.
  - Kategori `k`: motion, trailers, reels, vlogs, long-form, events, weddings.
  - `f:1` = tampil di halaman depan. `pending:1` = disembunyikan dari pengunjung.
- **Teks**: `index.html` (Inggris di isi, Indonesia di `data-id`).
- **CV**: ganti PDF di `assets/cv/` dengan nama file yang sama.
- **Foto**: `assets/images/profile.jpg`.

Simpan (commit) perubahan ke branch `main`; web ikut berubah beberapa menit kemudian.
Video sebaiknya 720p dan di bawah 25 MB (batas upload lewat browser; batas keras 100 MB).

Desain berdasarkan [vCard](https://github.com/codewithsadee/vcard-personal-portfolio) oleh codewithsadee, lisensi MIT.
