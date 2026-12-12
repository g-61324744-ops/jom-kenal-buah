# Jom Kenal Buah! — Modul Latihan Bahasa (BM · BI · Español)

Modul latihan bahasa digital untuk murid 6–7 tahun bertema buah-buahan. Ia boleh dipasang sebagai aplikasi (PWA) dan berfungsi luar talian.

- **Unit 1 · Kenal & Dengar**: 12 kad kata, sebutan biasa/perlahan, suku kata
- **Unit 2 · Sebut & Rakam**: dengar model, rakam suara sendiri, dengar semula
- **Unit 3 · Latihan Kata**: pilih perkataan, padankan 3 bahasa, lengkapkan ejaan
- **Unit 4 · Ayat Mudah**: *Ini epal. / It is an apple. / Es una manzana.* + susun ayat
- **Penilaian**: 9 soalan, keputusan mengikut bahasa, senarai semak "Saya boleh…"
- **⚙️ Tetapan Suara**: suara pelayar (pilih suara & kelajuan) atau ElevenLabs (kunci API, model, ID suara setiap bahasa, simpan audio luar talian)

## Kandungan repositori

```
index.html              Modul (HTML/CSS/JS dalam satu fail)
manifest.webmanifest    Maklumat aplikasi PWA
sw.js                   Service worker (luar talian)
icons/                  Ikon aplikasi
.nojekyll               Supaya GitHub Pages menyiarkan fail apa adanya
```

## Siarkan di GitHub Pages

1. Cipta repositori baharu di GitHub (contoh: `jom-kenal-buah`), tetapkan **Public**.
2. **Add file › Upload files**, seret semua fail dan folder `icons` ke dalamnya, kemudian **Commit changes**.
3. Pergi ke **Settings › Pages**. Di *Build and deployment*, pilih **Source: Deploy from a branch**, **Branch: main**, folder **/ (root)**, kemudian **Save**.
4. Tunggu 1–2 minit. Pautan modul ialah `https://NAMA-PENGGUNA.github.io/jom-kenal-buah/`.
5. Buka pautan dalam Chrome/Edge, kemudian ketik 📲 (atau menu pelayar › *Install app* / *Add to Home screen*) untuk memasang.

> PWA dan rakaman mikrofon hanya berfungsi melalui `https://` (GitHub Pages) atau `localhost`. Jika `index.html` dibuka terus dari folder, modul masih berfungsi tetapi tidak boleh dipasang atau digunakan luar talian.

## Kemas kini modul

Selepas mengubah `index.html`, tukar `VERSI` dalam `sw.js` (contoh `jkb-app-v2`) supaya peranti murid memuat versi baharu.

## ElevenLabs

1. Log masuk ke ElevenLabs, cipta kunci API (kebenaran **Text to Speech**; tambah **Voices: Read** untuk butang ⟳ Senarai).
2. Dalam modul, ketik **⚙️ › ElevenLabs**, tampal kunci API, ketik **⟳ Senarai** dan pilih suara. Anda juga boleh tetapkan suara berbeza untuk BM, BI dan Español.
3. Ketik **⬇ Pra-muat semua audio modul** sekali (119 klip, ≈ 1,250 aksara kredit). Selepas itu semua sebutan dimainkan daripada simpanan peranti tanpa kredit tambahan, termasuk luar talian.

**Keselamatan:** kunci API disimpan dalam pelayar peranti itu sahaja. **Jangan sekali-kali masukkan kunci API ke dalam `index.html` atau repositori GitHub.** Repositori awam boleh dibaca sesiapa, dan kunci yang terdedah boleh menghabiskan kredit anda. Untuk kegunaan kelas, masukkan kunci pada peranti guru, pra-muat audio, kemudian padam kunci daripada tetapan. Audio yang sudah disimpan akan terus dimainkan.

Model: *Multilingual v2* (lalai, kualiti tinggi), *Flash v2.5* (pantas, kredit lebih rendah), *Eleven v3* (paling ekspresif). Jika ElevenLabs gagal (tiada internet, kredit habis), modul beralih ke suara pelayar secara automatik.
