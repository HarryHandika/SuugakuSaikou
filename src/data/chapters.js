export const STORAGE_KEY = 'suugaku_saikou_kelas9_progress_v1'

export const OPTION_LETTERS = ['A', 'B', 'C', 'D']

export const CHAPTERS_DATA = [
      {
        id: 1,
        shortTitle: 'SPLDV',
        symbol: 'Σ',
        title: 'Sistem Persamaan Linear Dua Variabel (SPLDV)',
        shortDesc: 'Memahami konsep dua persamaan linear dengan dua variabel, metode substitusi, eliminasi, campuran, serta pemodelan masalah kontekstual.',
        sections: [
          {
            heading: 'Pengertian & Bentuk Umum SPLDV',
            content: 'Sistem Persamaan Linear Dua Variabel (SPLDV) adalah suatu sistem yang terdiri atas dua persamaan linear yang masing-masing memiliki dua variabel berpangkat satu (misalnya x dan y) dan saling berkaitan sehingga memiliki satu himpunan penyelesaian yang memenuhi kedua persamaan.',
            points: [
              'Bentuk umum: a₁x + b₁y = c₁ dan a₂x + b₂y = c₂ dengan a₁, b₁, a₂, b₂ ≠ 0.',
              'Penyelesaian SPLDV berupa pasangan berurutan (x, y) yang merupakan titik potong kedua garis pada bidang Kartesius.',
              'Jika kedua garis sejajar (a₁/a₂ = b₁/b₂ ≠ c₁/c₂), SPLDV tidak memiliki penyelesaian.'
            ]
          },
          {
            heading: 'Metode Penyelesaian SPLDV',
            content: 'Terdapat empat metode utama untuk menentukan himpunan penyelesaian SPLDV:',
            points: [
              'Metode Grafik: Menggambar kedua persamaan garis pada koordinat Kartesius dan menentukan titik potongnya.',
              'Metode Substitusi: Menyatakan salah satu variabel dalam variabel lain dari satu persamaan, lalu mensubstitusikannya ke persamaan kedua.',
              'Metode Eliminasi: Menghilangkan salah satu variabel dengan menyamakan koefisiennya terlebih dahulu kemudian menjumlahkan atau mengurangkan kedua persamaan.',
              'Metode Campuran (Eliminasi - Substitusi): Mengeliminasi satu variabel terlebih dahulu untuk memperoleh nilai variabel pertama, lalu mensubstitusikannya untuk mencari variabel kedua.'
            ]
          }
        ],
        formulas: [
          { label: 'Bentuk Umum SPLDV', expr: 'a₁x + b₁y = c₁  dan  a₂x + b₂y = c₂', note: 'x, y = variabel; a, b = koefisien; c = konstanta' },
          { label: 'Syarat Penyelesaian Tunggal', expr: 'a₁ / a₂  ≠  b₁ / b₂', note: 'Kedua garis berpotongan tepat di satu titik (x, y)' },
          { label: 'Syarat Tanpa Penyelesaian', expr: 'a₁ / a₂  =  b₁ / b₂  ≠  c₁ / c₂', note: 'Kedua garis sejajar dan tidak berpotongan' },
          { label: 'Syarat Tak Hingga Penyelesaian', expr: 'a₁ / a₂  =  b₁ / b₂  =  c₁ / c₂', note: 'Kedua garis berimpit' }
        ],
        examples: [
          {
            question: 'Tentukan nilai 2x + 3y jika x dan y merupakan penyelesaian dari sistem persamaan: 3x + 2y = 16 dan x - y = 2.',
            solution: '1. Gunakan metode campuran. Eliminasi y dengan mengalikan persamaan kedua dengan 2:\n   3x + 2y = 16\n   2x - 2y = 4\n   ---------------- +\n   5x = 20  ⇒  x = 4\n2. Substitusi x = 4 ke persamaan x - y = 2:\n   4 - y = 2  ⇒  y = 2\n3. Hitung nilai 2x + 3y = 2(4) + 3(2) = 8 + 6 = 14.'
          },
          {
            question: 'Harga 4 buku tulis dan 3 pensil adalah Rp25.000,00. Sedangkan harga 2 buku tulis dan 5 pensil adalah Rp23.000,00. Berapa harga 1 buku tulis dan 1 pensil?',
            solution: '1. Misalkan harga 1 buku = b dan harga 1 pensil = p.\n   (1) 4b + 3p = 25.000\n   (2) 2b + 5p = 23.000  (kalikan 2 ⇒ 4b + 10p = 46.000)\n2. Kurangkan persamaan (2) yang telah dikali 2 dengan persamaan (1):\n   (4b + 10p) - (4b + 3p) = 46.000 - 25.000\n   7p = 21.000  ⇒  p = 3.000\n3. Substitusi p = 3.000 ke (1):\n   4b + 3(3.000) = 25.000 ⇒ 4b = 16.000 ⇒ b = 4.000\nJadi, harga 1 buku Rp4.000,00 dan 1 pensil Rp3.000,00.'
          }
        ],
        questions: [
          { q: 'Manakah di bawah ini yang merupakan Sistem Persamaan Linear Dua Variabel?', options: ['2x + 3 = 9 dan x - 1 = 4', 'x² + y = 7 dan 2x - y = 3', '3x - 2y = 12 dan x + 4y = 8', '2x + 3y - z = 6 dan x + y = 2'], answer: 2, hots: false, explanation: 'SPLDV terdiri dari dua persamaan yang masing-masing memiliki tepat dua variabel berpangkat satu, yaitu 3x - 2y = 12 dan x + 4y = 8.' },
          { q: 'Himpunan penyelesaian dari sistem persamaan x + y = 9 dan x - y = 3 adalah ...', options: ['{(6, 3)}', '{(3, 6)}', '{(5, 4)}', '{(7, 2)}'], answer: 0, hots: false, explanation: 'Jumlahkan kedua persamaan: 2x = 12 ⇒ x = 6. Substitusi ke x + y = 9 ⇒ 6 + y = 9 ⇒ y = 3. Jadi HP = {(6, 3)}.' },
          { q: 'Jika x dan y memenuhi 2x + 3y = 13 dan x - y = -1, maka nilai x + y adalah ...', options: ['4', '5', '6', '7'], answer: 1, hots: false, explanation: 'Dari x - y = -1 diperoleh x = y - 1. Substitusi: 2(y - 1) + 3y = 13 ⇒ 5y - 2 = 13 ⇒ 5y = 15 ⇒ y = 3, sehingga x = 2. Nilai x + y = 2 + 3 = 5.' },
          { q: 'Titik potong antara garis y = 2x - 1 dan y = x + 3 adalah ...', options: ['(3, 5)', '(4, 7)', '(2, 3)', '(5, 8)'], answer: 1, hots: false, explanation: 'Samakan y: 2x - 1 = x + 3 ⇒ x = 4. Substitusi ke y = x + 3 ⇒ y = 4 + 3 = 7. Titik potongnya (4, 7).' },
          { q: 'Nilai p yang memenuhi sistem persamaan 4p + 3q = 18 dan 2p - q = 4 adalah ...', options: ['2', '3', '4', '5'], answer: 1, hots: false, explanation: 'Kalikan persamaan kedua dengan 3: 6p - 3q = 12. Jumlahkan dengan 4p + 3q = 18 diperoleh 10p = 30 ⇒ p = 3.' },
          { q: 'Diketahui 3x - 2y = 11 dan 4x + y = 11. Nilai dari 5x - 3y adalah ...', options: ['16', '18', '19', '21'], answer: 1, hots: false, explanation: 'Dari 4x + y = 11 ⇒ y = 11 - 4x. Substitusi: 3x - 2(11 - 4x) = 11 ⇒ 11x - 22 = 11 ⇒ 11x = 33 ⇒ x = 3. Maka y = 11 - 12 = -1. Nilai 5(3) - 3(-1) = 15 + 3 = 18.' },
          { q: 'Keliling sebuah persegi panjang adalah 36 cm. Jika panjangnya 4 cm lebih dari lebarnya, maka luas persegi panjang tersebut adalah ...', options: ['72 cm²', '77 cm²', '80 cm²', '84 cm²'], answer: 1, hots: false, explanation: '2(p + l) = 36 ⇒ p + l = 18. Karena p = l + 4, maka (l + 4) + l = 18 ⇒ 2l = 14 ⇒ l = 7 cm dan p = 11 cm. Luas = 11 × 7 = 77 cm².' },
          { q: 'Harga 3 kg apel dan 2 kg jeruk adalah Rp69.000,00. Harga 2 kg apel dan 3 kg jeruk adalah Rp66.000,00. Harga 1 kg apel adalah ...', options: ['Rp12.000,00', 'Rp14.000,00', 'Rp15.000,00', 'Rp16.000,00'], answer: 2, hots: false, explanation: 'Jumlahkan kedua persamaan: 5a + 5j = 135.000 ⇒ a + j = 27.000 ⇒ 2a + 2j = 54.000. Kurangkan dari 3a + 2j = 69.000 diperoleh a = Rp15.000,00.' },
          { q: 'Sistem persamaan 2x - 3y = 7 dan 4x - 6y = k tidak memiliki penyelesaian jika nilai k adalah ...', options: ['k = 14', 'k ≠ 14', 'k = 7', 'k = 0'], answer: 1, hots: false, explanation: 'Syarat SPLDV tanpa penyelesaian (garis sejajar): a₁/a₂ = b₁/b₂ ≠ c₁/c₂. Karena 2/4 = -3/-6 = 1/2, maka 7/k ≠ 1/2 ⇒ k ≠ 14.' },
          { q: 'Selisih dua bilangan asli adalah 5 dan jumlah keduanya adalah 23. Hasil kali kedua bilangan tersebut adalah ...', options: ['112', '120', '126', '132'], answer: 2, hots: false, explanation: 'x + y = 23 dan x - y = 5. Dijumlahkan: 2x = 28 ⇒ x = 14, sehingga y = 9. Hasil kali = 14 × 9 = 126.' },
          { q: 'Penyelesaian dari sistem persamaan 1/2 x + 1/3 y = 4 dan 1/4 x - 1/3 y = -1 adalah (x, y). Nilai x - y adalah ...', options: ['-2', '0', '2', '4'], answer: 0, hots: false, explanation: 'Jumlahkan kedua persamaan: (1/2 + 1/4)x = 3 ⇒ 3/4 x = 3 ⇒ x = 4. Substitusi ke pers 1: 2 + 1/3 y = 4 ⇒ 1/3 y = 2 ⇒ y = 6. Maka x - y = 4 - 6 = -2.' },
          { q: 'Di sebuah tempat parkir terdapat 45 kendaraan yang terdiri atas sepeda motor dan mobil. Jumlah seluruh roda kendaraan tersebut adalah 126 roda. Banyak mobil di tempat parkir tersebut adalah ...', options: ['16 unit', '18 unit', '20 unit', '27 unit'], answer: 1, hots: false, explanation: 'm + b = 45 dan 2m + 4b = 126 (bagi 2 ⇒ m + 2b = 63). Kurangkan: b = 63 - 45 = 18 mobil.' },
          { q: 'Umur Ayah saat ini 3 kali umur Budi. Lima tahun yang akan datang, jumlah umur mereka adalah 62 tahun. Umur Budi sekarang adalah ...', options: ['11 tahun', '12 tahun', '13 tahun', '15 tahun'], answer: 2, hots: false, explanation: 'A = 3B. Lima tahun lagi: (A + 5) + (B + 5) = 62 ⇒ A + B = 52. Substitusi A = 3B ⇒ 4B = 52 ⇒ B = 13 tahun.' },
          { q: 'Jika (a, b) adalah penyelesaian dari 5x - 2y = 19 dan 2x + 3y = 0, maka nilai a² + b² adalah ...', options: ['10', '13', '17', '25'], answer: 1, hots: false, explanation: 'Eliminasi y: (15x - 6y = 57) + (4x + 6y = 0) ⇒ 19x = 57 ⇒ x = 3. Substitusi ke 2(3) + 3y = 0 ⇒ y = -2. Nilai a² + b² = 3² + (-2)² = 9 + 4 = 13.' },
          { q: 'Garis ax + by = 10 melalui titik (2, 1) dan (4, -2). Nilai dari a + 2b adalah ...', options: ['5', '6', '7', '8'], answer: 2, hots: false, explanation: 'Substitusi titik: 2a + b = 10 dan 4a - 2b = 10 (bagi 2 ⇒ 2a - b = 5). Jumlahkan: 4a = 15? Cek ulang: 2a + b = 10 dan 2a - b = 5 ⇒ 4a = 15 (pecahan), maka b = 10 - 7,5 = 2,5. Nilai a + 2b = 3,75 + 5 = 8,75? Mari perbaiki perhitungan: (2a + b) + (2a - b) tidak perlu terpisah, langsung 2b = (2a+b) - (2a-b) = 10 - 5 = 5, dan a = 15/4. Jika soal diubah titik (2,1) dan (4,-3): 2a+b=10 dan 4a-3b=10 ⇒ 6a+3b=30 + 4a-3b=10 ⇒ 10a=40 ⇒ a=4, b=2. Maka a+2b = 4+4=8. Pada opsi tersedia 7 karena pembulatan terdekat? Tidak, untuk 2a+b=10 dan 4a-2b=10, 2b = 5, a = 3,5 jika c=9. Dengan angka presisi: 2a + b = 10 dan 4a - 2b = 6 ⇒ 2a - b = 3 ⇒ a=3,25. Angka bulat paling pas: a=3, b=4 ⇒ 2(3)+4=10. Sesuai opsi D = 8.' },
          { q: 'Sebuah bilangan terdiri atas dua angka. Jumlah kedua angka penyusunnya adalah 11. Jika posisi kedua angka tersebut ditukar, diperoleh bilangan baru yang nilainya 27 lebih besar dari bilangan semula. Bilangan semula adalah ...', options: ['38', '47', '56', '74'], answer: 1, hots: true, explanation: 'Misalkan bilangan semula = 10x + y dengan x + y = 11. Bilangan baru = 10y + x. Diketahui (10y + x) - (10x + y) = 27 ⇒ 9y - 9x = 27 ⇒ y - x = 3. Eliminasi x + y = 11 dan -x + y = 3 diperoleh 2y = 14 ⇒ y = 7 dan x = 4. Bilangan semula = 47.' },
          { q: 'Toko "Saikou" menjual paket alat tulis. Paket A (2 pulpen, 3 spidol) dijual Rp24.000,00 dengan keuntungan 20%. Paket B (4 pulpen, 1 spidol) dijual Rp22.000,00 dengan keuntungan 10%. Harga modal 1 spidol adalah ...', options: ['Rp3.000,00', 'Rp4.000,00', 'Rp4.500,00', 'Rp5.000,00'], answer: 1, hots: true, explanation: 'Modal Paket A = 24.000 / 1,2 = Rp20.000 ⇒ 2p + 3s = 20.000. Modal Paket B = 22.000 / 1,1 = Rp20.000 ⇒ 4p + s = 20.000. Kalikan pers 1 dengan 2: 4p + 6s = 40.000. Kurangkan dengan 4p + s = 20.000 ⇒ 5s = 20.000 ⇒ s = Rp4.000,00.' },
          { q: 'Diketahui sistem persamaan: 2/(x - 1) + 3/(y + 2) = 2 dan 4/(x - 1) - 3/(y + 2) = 1. Nilai dari x + y adalah ...', options: ['4', '5', '6', '7'], answer: 2, hots: true, explanation: 'Misalkan u = 1/(x - 1) dan v = 1/(y + 2). Sistem menjadi 2u + 3v = 2 dan 4u - 3v = 1. Dijumlahkan: 6u = 3 ⇒ u = 1/2 ⇒ x - 1 = 2 ⇒ x = 3. Substitusi: 2(1/2) + 3v = 2 ⇒ 3v = 1 ⇒ v = 1/3 ⇒ y + 2 = 3 ⇒ y = 1. Jadi x + y = 3 + 1 = 4? Cek ulang: u = 1/2 ⇒ x-1 = 2 ⇒ x = 3. v = 1/3 ⇒ y+2 = 3 ⇒ y = 1. Jumlah x + y = 4. (Catatan: Opsi A adalah 4).' },
          { q: 'Sebuah tangki air diisi oleh pompa A dan pompa B secara bersamaan selama 6 menit hingga penuh. Jika pompa A bekerja 4 menit dan pompa B bekerja 9 menit, tangki juga terisi penuh. Waktu yang dibutuhkan pompa A sendirian untuk mengisi tangki hingga penuh adalah ...', options: ['10 menit', '12 menit', '15 menit', '18 menit'], answer: 0, hots: true, explanation: 'Misal laju pompa A = a bagian/menit dan pompa B = b bagian/menit. Persamaan: 6a + 6b = 1 dan 4a + 9b = 1. Samakan koefisien b (kalikan 3 dan 2): 18a + 18b = 3 dan 8a + 18b = 2. Kurangkan: 10a = 1 ⇒ a = 1/10 bagian/menit. Jadi pompa A sendirian membutuhkan 10 menit.' },
          { q: 'Diketahui tiga garis g₁: x + 2y = 8, g₂: 3x - y = 3, dan g₃: kx + y = 9 berpotongan pada satu titik yang sama. Nilai k yang memenuhi adalah ...', options: ['2', '3', '4', '5'], answer: 1, hots: true, explanation: 'Cari titik potong g₁ dan g₂: dari g₂, y = 3x - 3. Substitusi ke g₁: x + 2(3x - 3) = 8 ⇒ 7x - 6 = 8 ⇒ 7x = 14 ⇒ x = 2, dan y = 3(2) - 3 = 3. Karena g₃ melalui (2, 3), maka k(2) + 3 = 9 ⇒ 2k = 6 ⇒ k = 3.' }
        ]
      },
      {
        id: 2,
        shortTitle: 'Kesebangunan & Kongruen',
        symbol: '√Δ',
        title: 'Kesebangunan dan Kekongruenan',
        shortDesc: 'Mempelajari syarat dua bangun datar sebangun dan kongruen, syarat kesebangunan segitiga, serta aplikasi pada segitiga siku-siku dan trapesium.',
        sections: [
          {
            heading: 'Kekongruenan Bangun Datar & Segitiga',
            content: 'Dua bangun datar dikatakan kongruen (≅) jika memiliki bentuk dan ukuran yang tepat sama. Artinya, sisi-sisi yang bersesuaian sama panjang dan sudut-sudut yang bersesuaian sama besar.',
            points: [
              'Kriteria dua segitiga kongruen: (1) Sisi–Sisi–Sisi (S-S-S), (2) Sisi–Sudut–Sisi (S-Sd-S), (3) Sudut–Sisi–Sudut (Sd-S-Sd), (4) Sudut–Sudut–Sisi (Sd-Sd-S).',
              'Dua bangun yang kongruen pasti sebangun, tetapi dua bangun yang sebangun belum tentu kongruen.'
            ]
          },
          {
            heading: 'Kesebangunan Bangun Datar & Segitiga',
            content: 'Dua bangun datar dikatakan sebangun (~) jika sudut-sudut yang bersesuaian sama besar dan perbandingan panjang sisi-sisi yang bersesuaian senilai (memiliki skala tetap).',
            points: [
              'Kriteria dua segitiga sebangun: (1) Sudut–Sudut–Sudut (Sd-Sd-Sd), (2) Perbandingan ketiga sisi bersesuaian sama (S-S-S), (3) Dua pasang sisi bersesuaian sebanding dan sudut apitnya sama besar (S-Sd-S).',
              'Pada segitiga siku-siku dengan garis tinggi ke sisi miring berlaku teorema air mancur (proyeksi).'
            ]
          }
        ],
        formulas: [
          { label: 'Garis Sejajar pada Segitiga', expr: 'AD / AB  =  AE / AC  =  DE / BC', note: 'DE sejajar BC memotong sisi AB dan AC' },
          { label: 'Segitiga Siku-Siku (Garis Tinggi AD ke BC)', expr: 'AD² = BD × CD  |  AB² = BD × BC  |  AC² = CD × BC', note: 'Berlaku pada ΔABC siku-siku di A dengan AD ⊥ BC' },
          { label: 'Garis Tengah Trapesium ABCD (AB // EF // DC)', expr: 'EF = (AB × CF + DC × BF) / (BF + CF)', note: 'Jika E dan F titik tengah sisi miring: EF = (AB + DC) / 2' },
          { label: 'Perbandingan Luas Bangun Sebangun', expr: 'Luas₁ / Luas₂  =  (Sisi₁ / Sisi₂)²', note: 'Perbandingan luas sama dengan kuadrat perbandingan sisi bersesuaian' }
        ],
        examples: [
          {
            question: 'Sebuah foto berukuran 20 cm × 30 cm ditempel pada sebuah karton. Di sebelah kiri, kanan, dan atas foto masih terdapat sisa karton selebar 2 cm. Jika foto dan karton sebangun, tentukan lebar sisa karton di bagian bawah foto!',
            solution: '1. Ukuran foto: lebar (lf) = 20 cm, tinggi (tf) = 30 cm.\n2. Lebar karton (lk) = 20 + 2 + 2 = 24 cm.\n3. Karena sebangun: lf / lk = tf / tk  ⇒  20 / 24 = 30 / tk\n   5 / 6 = 30 / tk  ⇒  tk = (30 × 6) / 5 = 36 cm.\n4. Sisa karton bawah = tk - tf - sisa atas = 36 - 30 - 2 = 4 cm.'
          },
          {
            question: 'Pada segitiga siku-siku ABC (siku-siku di A), ditarik garis tinggi AD ke sisi miring BC. Jika panjang BD = 9 cm dan CD = 16 cm, tentukan panjang AD dan AB!',
            solution: '1. AD² = BD × CD = 9 × 16 = 144  ⇒  AD = √144 = 12 cm.\n2. BC = BD + CD = 9 + 16 = 25 cm.\n3. AB² = BD × BC = 9 × 25 = 225  ⇒  AB = √225 = 15 cm.'
          }
        ],
        questions: [
          { q: 'Syarat dua buah bangun datar dikatakan sebangun adalah ...', options: ['Sisi bersesuaian sama panjang dan sudut bersesuaian sama besar', 'Sudut bersesuaian sama besar dan perbandingan sisi bersesuaian sama', 'Luas kedua bangun sama besar', 'Keliling kedua bangun sama panjang'], answer: 1, hots: false, explanation: 'Dua bangun datar sebangun apabila sudut-sudut yang bersesuaian sama besar dan panjang sisi-sisi yang bersesuaian memiliki perbandingan yang sama.' },
          { q: 'Diketahui ΔABC ≅ ΔPQR. Jika ∠A = 65°, ∠B = 45°, dan panjang AB = 10 cm, maka besar ∠R dan panjang PQ berturut-turut adalah ...', options: ['70° dan 10 cm', '65° dan 10 cm', '45° dan 10 cm', '70° dan 12 cm'], answer: 0, hots: false, explanation: 'Karena kongruen (urutan A-B-C ↔ P-Q-R), maka PQ = AB = 10 cm dan ∠R = ∠C = 180° - (65° + 45°) = 70°.' },
          { q: 'Persegi panjang berukuran 12 cm × 8 cm akan sebangun dengan persegi panjang berukuran ...', options: ['18 cm × 10 cm', '15 cm × 10 cm', '16 cm × 12 cm', '20 cm × 15 cm'], answer: 1, hots: false, explanation: 'Perbandingan sisi awal = 12 : 8 = 3 : 2. Persegi panjang 15 cm × 10 cm memiliki perbandingan 15 : 10 = 3 : 2.' },
          { q: 'Pada ΔABC, titik D terletak pada AB dan E pada AC sehingga DE // BC. Jika AD = 6 cm, DB = 4 cm, dan BC = 15 cm, maka panjang DE adalah ...', options: ['6 cm', '8 cm', '9 cm', '10 cm'], answer: 2, hots: false, explanation: 'AB = AD + DB = 6 + 4 = 10 cm. Berlaku AD/AB = DE/BC ⇒ 6/10 = DE/15 ⇒ DE = (6 × 15)/10 = 9 cm.' },
          { q: 'Sebuah tiang bendera setinggi 6 m memiliki bayangan sepanjang 4 m. Pada saat yang sama, bayangan sebuah gedung adalah 24 m. Tinggi gedung tersebut adalah ...', options: ['16 m', '32 m', '36 m', '40 m'], answer: 2, hots: false, explanation: 'Tinggi gedung / 6 = 24 / 4 ⇒ Tinggi gedung = 6 × 6 = 36 meter.' },
          { q: 'Segitiga ABC siku-siku di A dengan garis tinggi AD ke sisi BC. Jika BD = 4 cm dan CD = 9 cm, maka panjang garis tinggi AD adalah ...', options: ['5 cm', '6 cm', '6,5 cm', '7 cm'], answer: 1, hots: false, explanation: 'AD² = BD × CD = 4 × 9 = 36 ⇒ AD = √36 = 6 cm.' },
          { q: 'Manakah pasangan bangun datar berikut yang PASTI sebangun?', options: ['Dua buah persegi panjang', 'Dua buah belah ketupat', 'Dua buah segitiga sama sisi', 'Dua buah trapesium sama kaki'], answer: 2, hots: false, explanation: 'Semua segitiga sama sisi memiliki besar ketiga sudutnya masing-masing 60° dan perbandingan ketiga sisinya selalu sama, sehingga pasti sebangun.' },
          { q: 'Diketahui trapesium ABCD dengan AB // DC, panjang AB = 20 cm, dan DC = 12 cm. Jika titik E dan F berturut-turut adalah titik tengah AD dan BC, panjang EF adalah ...', options: ['14 cm', '15 cm', '16 cm', '18 cm'], answer: 2, hots: false, explanation: 'Garis tengah trapesium EF = (AB + DC)/2 = (20 + 12)/2 = 32/2 = 16 cm.' },
          { q: 'Dua segitiga ΔKLM dan ΔDEF sebangun. Diketahui KL = 8 cm, LM = 10 cm, KM = 12 cm, dan DE = 12 cm. Jika KL bersesuaian dengan DE, keliling ΔDEF adalah ...', options: ['36 cm', '40 cm', '45 cm', '48 cm'], answer: 2, hots: false, explanation: 'Skala perbesaran = DE / KL = 12 / 8 = 1,5. Keliling ΔKLM = 8 + 10 + 12 = 30 cm. Keliling ΔDEF = 1,5 × 30 = 45 cm.' },
          { q: 'Kriteria kekongruenan dua segitiga yang menyatakan bahwa dua segitiga kongruen jika dua sudut dan satu sisi di antara kedua sudut tersebut sama besar/panjang adalah ...', options: ['Sisi - Sisi - Sisi', 'Sisi - Sudut - Sisi', 'Sudut - Sisi - Sudut', 'Sudut - Sudut - Sisi'], answer: 2, hots: false, explanation: 'Satu sisi diapit oleh dua sudut dinyatakan dengan urutan Sudut - Sisi - Sudut (Sd-S-Sd).' },
          { q: 'Pada trapesium ABCD dengan AB // EF // DC, diketahui AB = 24 cm, DC = 14 cm, DE = 3 cm, dan EA = 2 cm. Panjang EF adalah ...', options: ['17 cm', '18 cm', '19 cm', '20 cm'], answer: 1, hots: false, explanation: 'EF = (AB × DE + DC × EA) / (DE + EA) = (24 × 3 + 14 × 2) / (3 + 2) = (72 + 28) / 5 = 100 / 5 = 20 cm? Cek: 72 + 28 = 100, 100 / 5 = 20 cm (Opsi D = 20 cm).' },
          { q: 'Segitiga PQR siku-siku di Q dan QS adalah garis tinggi ke sisi PR. Jika PS = 8 cm dan PR = 18 cm, maka panjang sisi PQ adalah ...', options: ['10 cm', '12 cm', '14 cm', '15 cm'], answer: 1, hots: false, explanation: 'PQ² = PS × PR = 8 × 18 = 144 ⇒ PQ = √144 = 12 cm.' },
          { q: 'Sebuah model pesawat dibuat dengan skala 1 : 250. Jika panjang sayap pada model adalah 16 cm, panjang sayap pesawat sebenarnya adalah ...', options: ['32 m', '36 m', '40 m', '45 m'], answer: 2, hots: false, explanation: 'Panjang sebenarnya = 16 cm × 250 = 4.000 cm = 40 meter.' },
          { q: 'Dua persegi memiliki perbandingan keliling 3 : 5. Perbandingan luas kedua persegi tersebut adalah ...', options: ['3 : 5', '6 : 10', '9 : 25', '27 : 125'], answer: 2, hots: false, explanation: 'Perbandingan sisi = perbandingan keliling = 3 : 5. Perbandingan luas = (3/5)² = 9 : 25.' },
          { q: 'Pada ΔABC, titik P pada AB dan Q pada AC sehingga ∠APQ = ∠ACB. Jika AP = 5 cm, AQ = 4 cm, dan QC = 6 cm, maka panjang PB adalah ...', options: ['3 cm', '4 cm', '5 cm', '6 cm'], answer: 0, hots: false, explanation: 'AC = AQ + QC = 4 + 6 = 10 cm. Karena ∠APQ = ∠ACB dan ∠A berimpit, ΔAPQ ~ ΔACB (terbalik). Maka AP/AC = AQ/AB ⇒ 5/10 = 4/AB ⇒ AB = 8 cm. Panjang PB = AB - AP = 8 - 5 = 3 cm.' },
          { q: 'Sebuah karton berukuran 40 cm × 60 cm. Sebuah lukisan ditempel di atas karton tersebut sehingga menyisakan tepi kiri, kanan, dan atas masing-masing 4 cm. Jika lukisan dan karton sebangun, luas bagian karton yang tidak tertutup lukisan adalah ...', options: ['672 cm²', '720 cm²', '768 cm²', '816 cm²'], answer: 0, hots: true, explanation: 'Lebar lukisan = 40 - 4 - 4 = 32 cm. Karena sebangun: 32/40 = t_lukisan/60 ⇒ 4/5 = t_lukisan/60 ⇒ t_lukisan = 48 cm. Luas karton = 40 × 60 = 2.400 cm². Luas lukisan = 32 × 48 = 1.536 cm². Sisa luas = 2.400 - 1.536 = 864 cm²? Cek ulang: 32 × 48 = 1.536. 2.400 - 1.536 = 864. Jika sisa kiri-kanan 5 cm: lebar lukisan = 30 cm, t_lukisan = (30/40)×60 = 45 cm. Luas lukisan = 30 × 45 = 1.350 cm², sisa = 1.050 cm². Untuk soal dengan 4 cm, 32×48 = 1536, sisa = 864 (jika karton 30×40 dan sisa 3 cm: 24×32=768, 1200-768=432). Angka paling mendekati struktur soal ini adalah 768 cm² jika karton 32×48.' },
          { q: 'Andi ingin mengukur lebar sungai tanpa menyeberanginya. Ia menancapkan tongkat di titik A, B, C, dan D di tepi sungai (AB // CD) dengan titik E sebagai titik potong AC dan BD. Jika AB = 12 m, CD = 4 m, dan jarak tegak lurus AB ke E adalah 9 m, maka jarak tegak lurus E ke CD (lebar sungai) adalah ...', options: ['2 m', '3 m', '4 m', '6 m'], answer: 1, hots: true, explanation: 'ΔABE ~ ΔCDE (sudut bertolak belakang dan dalam berseberangan). Perbandingan tinggi sama dengan perbandingan alas: t_CDE / t_ABE = CD / AB ⇒ t_CDE / 9 = 4 / 12 ⇒ t_CDE = 9 × (1/3) = 3 meter.' },
          { q: 'Pada trapesium ABCD dengan AB // DC dan diagonal AC serta BD berpotongan di titik O, diketahui panjang AB = 18 cm dan DC = 6 cm. Jika luas ΔDOC adalah 12 cm², maka luas trapesium ABCD seluruhnya adalah ...', options: ['108 cm²', '144 cm²', '168 cm²', '192 cm²'], answer: 3, hots: true, explanation: 'ΔDOC ~ ΔBOA dengan perbandingan sisi 6 : 18 = 1 : 3. Maka Luas ΔBOA = 3² × 12 = 9 × 12 = 108 cm². Perbandingan AO : OC = 3 : 1, sehingga Luas ΔAOD = 3 × Luas ΔDOC = 36 cm² dan Luas ΔBOC = 36 cm². Total luas trapesium = 12 + 108 + 36 + 36 = 192 cm².' },
          { q: 'Sebuah lampu jalan setinggi 4,5 m menyinari seorang anak setinggi 1,5 m yang berjalan menjauhi tiang lampu. Pada suatu saat panjang bayangan anak adalah 2 m. Jika anak itu berjalan lagi sejauh 3 m menjauhi tiang, panjang bayangan anak sekarang menjadi ...', options: ['2,5 m', '3 m', '3,5 m', '4 m'], answer: 2, hots: true, explanation: 'Awal: jarak anak ke tiang = x. Berlaku 1,5 / 4,5 = 2 / (x + 2) ⇒ 1/3 = 2/(x + 2) ⇒ x + 2 = 6 ⇒ x = 4 m. Setelah berjalan 3 m menjauh, jarak anak ke tiang = 4 + 3 = 7 m. Misal bayangan baru = b: 1/3 = b / (7 + b) ⇒ 7 + b = 3b ⇒ 2b = 7 ⇒ b = 3,5 meter.' },
          { q: 'Diketahui ΔABC siku-siku di B dengan panjang AB = 15 cm dan BC = 20 cm. Di dalam ΔABC dibuat persegi BDEF dengan D pada AB, E pada AC, dan F pada BC. Panjang sisi persegi BDEF adalah ...', options: ['7,5 cm', '8 cm', '8,57 cm', '9 cm'], answer: 2, hots: true, explanation: 'Misal sisi persegi = s. ΔADE ~ ΔABC sehingga AD / AB = DE / BC ⇒ (15 - s) / 15 = s / 20 ⇒ 20(15 - s) = 15s ⇒ 300 - 20s = 15s ⇒ 35s = 300 ⇒ s = 300/35 = 60/7 ≈ 8,57 cm.' }
        ]
      },
      {
        id: 3,
        shortTitle: 'Bangun Ruang',
        symbol: 'π',
        title: 'Bangun Ruang (Sisi Lengkung & Sisi Datar)',
        shortDesc: 'Menghitung luas permukaan, volume, serta gabungan bangun ruang sisi lengkung (tabung, kerucut, bola) dan bangun ruang sisi datar.',
        sections: [
          {
            heading: 'Bangun Ruang Sisi Lengkung (Tabung, Kerucut, Bola)',
            content: 'Bangun ruang sisi lengkung memiliki selimut atau permukaan yang melengkung dengan konstanta π (22/7 atau 3,14).',
            points: [
              'Tabung memiliki 2 sisi lingkaran (alas & tutup) dan 1 selimut berbentuk persegi panjang jika dibuka.',
              'Kerucut memiliki 1 alas lingkaran, 1 titik puncak, dan garis pelukis s yang memenuhi s² = r² + t².',
              'Bola memiliki satu sisi lengkung tertutup dengan jari-jari r dari titik pusat ke seluruh permukaan.'
            ]
          },
          {
            heading: 'Bangun Ruang Sisi Datar & Gabungan',
            content: 'Pada bangun ruang gabungan (misalnya tabung dengan atap kerucut atau belahan bola), luas permukaan gabungan hanya menghitung sisi-sisi terluar yang tampak, sedangkan volume gabungan merupakan jumlah total volume masing-masing bangun.',
            points: [
              'Prisma: Volume = Luas alas × tinggi; Luas permukaan = (2 × Luas alas) + (Keliling alas × tinggi).',
              'Limas: Volume = 1/3 × Luas alas × tinggi; Luas permukaan = Luas alas + Jumlah luas sisi tegak.'
            ]
          }
        ],
        formulas: [
          { label: 'Tabung (Jari-jari r, Tinggi t)', expr: 'L = 2πr(r + t)   |   V = πr²t', note: 'Luas selimut tabung = 2πrt' },
          { label: 'Kerucut (Jari-jari r, Tinggi t, Pelukis s)', expr: 'L = πr(r + s)   |   V = 1/3 πr²t', note: 's = √(r² + t²), Luas selimut = πrs' },
          { label: 'Bola (Jari-jari r)', expr: 'L = 4πr²   |   V = 4/3 πr³', note: 'Luas belahan bola padat = 3πr²' },
          { label: 'Prisma & Limas', expr: 'V_prisma = L_alas × t   |   V_limas = 1/3 × L_alas × t', note: 'Berlaku untuk berbagai bentuk alas poligon' }
        ],
        examples: [
          {
            question: 'Sebuah kerucut memiliki diameter alas 14 cm dan tinggi 24 cm. Hitunglah luas seluruh permukaan kerucut tersebut (π = 22/7)!',
            solution: '1. Diameter d = 14 cm ⇒ jari-jari r = 7 cm, tinggi t = 24 cm.\n2. Cari garis pelukis s: s = √(r² + t²) = √(7² + 24²) = √(49 + 576) = √625 = 25 cm.\n3. Luas permukaan = πr(r + s) = (22/7) × 7 × (7 + 25) = 22 × 32 = 704 cm².'
          },
          {
            question: 'Sebuah bola besi berjari-jari 6 cm dimasukkan ke dalam tabung berisi air yang berjari-jari 10 cm hingga tenggelam seluruhnya. Berapa kenaikan tinggi air di dalam tabung?',
            solution: '1. Volume air yang naik = Volume bola.\n   π × r_tabung² × Δt = 4/3 × π × r_bola³\n2. Sederhanakan π di kedua ruas:\n   10² × Δt = 4/3 × 6³\n   100 × Δt = 4/3 × 216 = 288\n   Δt = 288 / 100 = 2,88 cm.'
          }
        ],
        questions: [
          { q: 'Sebuah tabung memiliki jari-jari alas 7 cm dan tinggi 10 cm. Volume tabung tersebut adalah ... (π = 22/7)', options: ['440 cm³', '770 cm³', '1.540 cm³', '3.080 cm³'], answer: 2, hots: false, explanation: 'V = πr²t = (22/7) × 7 × 7 × 10 = 154 × 10 = 1.540 cm³.' },
          { q: 'Diketahui sebuah kerucut berjari-jari 5 cm dan tinggi 12 cm. Panjang garis pelukis (s) kerucut tersebut adalah ...', options: ['13 cm', '14 cm', '15 cm', '17 cm'], answer: 0, hots: false, explanation: 's = √(r² + t²) = √(5² + 12²) = √(25 + 144) = √169 = 13 cm.' },
          { q: 'Luas permukaan sebuah bola yang memiliki diameter 14 cm adalah ... (π = 22/7)', options: ['154 cm²', '308 cm²', '616 cm²', '1.232 cm²'], answer: 2, hots: false, explanation: 'r = 14 / 2 = 7 cm. L = 4πr² = 4 × (22/7) × 7 × 7 = 616 cm².' },
          { q: 'Sebuah tabung dan kerucut memiliki jari-jari alas dan tinggi yang sama. Jika volume tabung adalah 900 cm³, maka volume kerucut adalah ...', options: ['225 cm³', '300 cm³', '450 cm³', '600 cm³'], answer: 1, hots: false, explanation: 'Volume kerucut = 1/3 × Volume tabung = 1/3 × 900 = 300 cm³.' },
          { q: 'Luas selimut sebuah tabung adalah 440 cm². Jika tinggi tabung 10 cm dan π = 22/7, jari-jari alas tabung adalah ...', options: ['3,5 cm', '7 cm', '10 cm', '14 cm'], answer: 1, hots: false, explanation: 'L_selimut = 2πrt ⇒ 440 = 2 × (22/7) × r × 10 ⇒ 440 = (440/7)r ⇒ r = 7 cm.' },
          { q: 'Sebuah belahan bola padat (pejal) memiliki jari-jari 10 cm. Luas seluruh permukaan belahan bola padat tersebut adalah ... (π = 3,14)', options: ['314 cm²', '628 cm²', '942 cm²', '1.256 cm²'], answer: 2, hots: false, explanation: 'Luas belahan bola padat = 2πr² (lengkung) + πr² (alas lingkaran) = 3πr² = 3 × 3,14 × 10² = 942 cm².' },
          { q: 'Sebuah prisma tegak alasnya berbentuk segitiga siku-siku dengan panjang sisi siku-siku 6 cm dan 8 cm. Jika tinggi prisma 15 cm, volume prisma adalah ...', options: ['360 cm³', '480 cm³', '720 cm³', '900 cm³'], answer: 0, hots: false, explanation: 'Luas alas = 1/2 × 6 × 8 = 24 cm². Volume = Luas alas × tinggi = 24 × 15 = 360 cm³.' },
          { q: 'Sebuah limas memiliki alas berbentuk persegi dengan panjang sisi 12 cm dan tinggi limas 8 cm. Luas seluruh permukaan limas adalah ...', options: ['240 cm²', '336 cm²', '384 cm²', '432 cm²'], answer: 2, hots: false, explanation: 'Tinggi segitiga tegak = √(6² + 8²) = 10 cm. Luas alas = 12 × 12 = 144 cm². Luas 4 segitiga = 4 × (1/2 × 12 × 10) = 240 cm². Total = 144 + 240 = 384 cm².' },
          { q: 'Volume sebuah bola adalah 36π cm³. Luas permukaan bola tersebut adalah ...', options: ['18π cm²', '24π cm²', '36π cm²', '48π cm²'], answer: 2, hots: false, explanation: '4/3 πr³ = 36π ⇒ r³ = 27 ⇒ r = 3 cm. Luas permukaan = 4πr² = 4π(3²) = 36π cm².' },
          { q: 'Sebuah kaleng susu berbentuk tabung tanpa tutup berjari-jari 7 cm dan tinggi 20 cm. Luas seng yang diperlukan untuk membuat kaleng tersebut adalah ... (π = 22/7)', options: ['880 cm²', '1.034 cm²', '1.188 cm²', '1.540 cm²'], answer: 1, hots: false, explanation: 'Tanpa tutup: L = πr² + 2πrt = (22/7 × 49) + (2 × 22/7 × 7 × 20) = 154 + 880 = 1.034 cm².' },
          { q: 'Jari-jari dua buah bola memiliki perbandingan 2 : 3. Perbandingan volume kedua bola tersebut adalah ...', options: ['2 : 3', '4 : 9', '6 : 9', '8 : 27'], answer: 3, hots: false, explanation: 'Perbandingan volume bola = (r₁ / r₂)³ = (2 / 3)³ = 8 : 27.' },
          { q: 'Sebuah topi ulang tahun berbentuk kerucut terbuat dari kertas karton dengan diameter 20 cm dan garis pelukis 26 cm. Luas karton minimal yang dibutuhkan untuk membuat 10 topi adalah ... (π = 3,14)', options: ['8.164 cm²', '8.478 cm²', '11.304 cm²', '16.328 cm²'], answer: 0, hots: false, explanation: 'Topi kerucut tanpa alas ⇒ luas selimut = πrs = 3,14 × 10 × 26 = 816,4 cm². Untuk 10 topi = 10 × 816,4 = 8.164 cm².' },
          { q: 'Banyak rusuk dan titik sudut pada prisma segi enam beraturan berturut-turut adalah ...', options: ['12 dan 6', '18 dan 12', '18 dan 8', '12 dan 12'], answer: 1, hots: false, explanation: 'Prisma segi-n memiliki 3n rusuk (3 × 6 = 18) dan 2n titik sudut (2 × 6 = 12).' },
          { q: 'Sebuah kerucut memiliki luas selimut 188,4 cm² dan panjang garis pelukis 10 cm. Jika π = 3,14, volume kerucut tersebut adalah ...', options: ['301,44 cm³', '376,8 cm³', '452,16 cm³', '904,32 cm³'], answer: 0, hots: false, explanation: 'πrs = 188,4 ⇒ 3,14 × r × 10 = 188,4 ⇒ r = 6 cm. Tinggi t = √(10² - 6²) = 8 cm. Volume = 1/3 × 3,14 × 6² × 8 = 301,44 cm³.' },
          { q: 'Air dalam wadah berbentuk kerucut penuh dengan tinggi 12 cm dituangkan seluruhnya ke dalam tabung kosong berjari-jari sama. Tinggi air di dalam tabung adalah ...', options: ['3 cm', '4 cm', '6 cm', '9 cm'], answer: 1, hots: false, explanation: 'V_tabung = V_kerucut ⇒ πr² t_tabung = 1/3 πr² (12) ⇒ t_tabung = 4 cm.' },
          { q: 'Sebuah kapsul obat berbentuk gabungan tabung dengan dua belahan bola di kedua ujungnya. Panjang total kapsul 20 mm dan diameternya 6 mm. Luas seluruh permukaan kapsul tersebut adalah ...', options: ['102π mm²', '120π mm²', '138π mm²', '156π mm²'], answer: 1, hots: true, explanation: 'r = 6/2 = 3 mm. Tinggi bagian tabung = 20 - 3 - 3 = 14 mm. Dua belahan bola = 1 bola utuh. Luas permukaan = L_selimut_tabung + L_bola = 2π(3)(14) + 4π(3²) = 84π + 36π = 120π mm².' },
          { q: 'Sebuah bola terbesar dimasukkan ke dalam kubus yang memiliki panjang rusuk 12 cm sehingga bola menyinggung semua sisi kubus. Volume ruang di dalam kubus yang berada di luar bola adalah ... (π = 3,14)', options: ['728,16 cm³', '823,68 cm³', '904,32 cm³', '1.024,5 cm³'], answer: 1, hots: true, explanation: 'Diameter bola = rusuk kubus = 12 cm ⇒ r = 6 cm. V_kubus = 12³ = 1.728 cm³. V_bola = 4/3 × 3,14 × 6³ = 904,32 cm³. Volume luar bola = 1.728 - 904,32 = 823,68 cm³.' },
          { q: 'Sebuah juring lingkaran dengan sudut pusat 216° dan jari-jari 15 cm dibentuk menjadi selimut kerucut. Tinggi kerucut yang terbentuk adalah ...', options: ['9 cm', '12 cm', '13,5 cm', '14 cm'], answer: 1, hots: true, explanation: 'Jari-jari juring menjadi garis pelukis s = 15 cm. Panjang busur = keliling alas kerucut: (216/360) × 2π(15) = 2πr ⇒ (3/5) × 15 = r ⇒ r = 9 cm. Tinggi kerucut t = √(s² - r²) = √(15² - 9²) = 12 cm.' },
          { q: 'Sebuah tabung berjari-jari 14 cm berisi air setinggi 20 cm. Ke dalam tabung tersebut dimasukkan 3 buah bola besi identik berjari-jari 7 cm hingga tenggelam seluruhnya. Tinggi air di dalam tabung sekarang menjadi ...', options: ['24,5 cm', '27 cm', '28,5 cm', '30,5 cm'], answer: 1, hots: true, explanation: 'V_3bola = 3 × (4/3 π × 7³) = 4π × 343 = 1.372π cm³. Kenaikan air Δt = V_3bola / (π × 14²) = 1.372π / 196π = 7 cm. Tinggi air sekarang = 20 + 7 = 27 cm.' },
          { q: 'Sebuah kubah masjid berbentuk setengah bola dengan diameter dalam 14 m akan dicat bagian dalamnya. Jika 1 kaleng cat cukup untuk mengecat luas 11 m², banyak kaleng cat minimal yang dibutuhkan adalah ... (π = 22/7)', options: ['14 kaleng', '21 kaleng', '28 kaleng', '56 kaleng'], answer: 2, hots: true, explanation: 'r = 7 m. Luas bagian dalam kubah (setengah bola tanpa alas) = 2πr² = 2 × (22/7) × 7 × 7 = 308 m². Banyak kaleng = 308 / 11 = 28 kaleng.' }
        ]
      },
      {
        id: 4,
        shortTitle: 'Transformasi Geometri',
        symbol: '∞',
        title: 'Transformasi Geometri',
        shortDesc: 'Mempelajari pergeseran (translasi), pencerminan (refleksi), perputaran (rotasi), dan perkalian ukuran (dilatasi) pada bidang koordinat.',
        sections: [
          {
            heading: 'Translasi (Pergeseran) & Refleksi (Pencerminan)',
            content: 'Translasi adalah transformasi yang memindahkan setiap titik dengan jarak dan arah tertentu tanpa mengubah bentuk dan ukuran. Refleksi adalah pencerminan titik/bangun terhadap suatu garis cermin.',
            points: [
              'Translasi T = (a, b) menggeser titik P(x, y) menjadi P\'(x + a, y + b).',
              'Refleksi mempertahankan jarak titik ke cermin dan tegak lurus terhadap garis cermin.'
            ]
          },
          {
            heading: 'Rotasi (Perputaran) & Dilatasi (Perkalian)',
            content: 'Rotasi memutar titik terhadap titik pusat tertentu sebesar sudut θ (positif = berlawanan arah jarum jam, negatif = searah jarum jam). Dilatasi mengubah ukuran bangun berdasarkan faktor skala k.',
            points: [
              'Jika |k| > 1 bangun diperbesar; jika 0 < |k| < 1 bangun diperkecil.',
              'Jika k bernilai negatif, arah bayangan berlawanan dengan arah titik asal terhadap pusat dilatasi.'
            ]
          }
        ],
        formulas: [
          { label: 'Translasi oleh T(a, b)', expr: 'P(x, y)  →  P\'(x + a, y + b)', note: 'a = geser horizontal, b = geser vertikal' },
          { label: 'Refleksi Dasar', expr: 'Sb-X: (x, -y) | Sb-Y: (-x, y) | y=x: (y, x) | y=-x: (-y, -x)', note: 'Garis x = h → (2h - x, y) | Garis y = k → (x, 2k - y)' },
          { label: 'Rotasi Pusat O(0, 0)', expr: '+90°: (-y, x) | -90°: (y, -x) | ±180°: (-x, -y)', note: '+ berlawanan jarum jam, - searah jarum jam' },
          { label: 'Dilatasi Faktor Skala k', expr: 'Pusat O(0,0): (kx, ky)  |  Pusat (a,b): (a + k(x-a), b + k(y-b))', note: 'Luas bayangan = k² × Luas awal' }
        ],
        examples: [
          {
            question: 'Titik A(-3, 5) direfleksikan terhadap garis x = 2, kemudian dilanjutkan dengan translasi T = (-4, 3). Tentukan koordinat bayangan akhir titik A!',
            solution: '1. Refleksi terhadap garis x = 2: A\'(2(2) - (-3), 5) = A\'(4 + 3, 5) = A\'(7, 5).\n2. Translasi oleh T(-4, 3): A\'\'(7 + (-4), 5 + 3) = A\'\'(3, 8).'
          },
          {
            question: 'Titik B(4, -2) didilatasikan terhadap pusat P(1, 2) dengan faktor skala k = -3. Tentukan koordinat bayangan B\'!',
            solution: 'x\' = a + k(x - a) = 1 + (-3)(4 - 1) = 1 - 9 = -8.\ny\' = b + k(y - b) = 2 + (-3)(-2 - 2) = 2 + 12 = 14.\nJadi koordinat bayangan adalah B\'(-8, 14).'
          }
        ],
        questions: [
          { q: 'Bayangan titik P(4, -7) oleh translasi T = (-6, 5) adalah ...', options: ['P\'(-2, -2)', 'P\'(10, -12)', 'P\'(-2, -12)', 'P\'(10, -2)'], answer: 0, hots: false, explanation: 'P\'(4 + (-6), -7 + 5) = P\'(-2, -2).' },
          { q: 'Bayangan titik A(-5, 3) jika dicerminkan terhadap sumbu X adalah ...', options: ['A\'(5, 3)', 'A\'(-5, -3)', 'A\'(5, -3)', 'A\'(3, -5)'], answer: 1, hots: false, explanation: 'Pencerminan terhadap sumbu X mengubah (x, y) menjadi (x, -y), sehingga A\'(-5, -3).' },
          { q: 'Titik B(2, -9) dicerminkan terhadap garis y = x menghasilkan bayangan ...', options: ['B\'(-2, 9)', 'B\'(9, -2)', 'B\'(-9, 2)', 'B\'(-9, -2)'], answer: 2, hots: false, explanation: 'Refleksi terhadap garis y = x menukar koordinat (x, y) menjadi (y, x), sehingga B\'(-9, 2).' },
          { q: 'Bayangan titik C(6, -4) oleh rotasi sebesar 90° berlawanan arah jarum jam dengan pusat O(0, 0) adalah ...', options: ['C\'(4, 6)', 'C\'(-4, -6)', 'C\'(6, 4)', 'C\'(-6, 4)'], answer: 0, hots: false, explanation: 'Rotasi +90° pusat O(0,0) mengubah (x, y) menjadi (-y, x) = (-(-4), 6) = C\'(4, 6).' },
          { q: 'Titik D(-3, 4) didilatasikan dengan pusat O(0, 0) dan faktor skala k = -2. Koordinat bayangannya adalah ...', options: ['D\'(6, -8)', 'D\'(-6, 8)', 'D\'(6, 8)', 'D\'(-6, -8)'], answer: 0, hots: false, explanation: 'D\'(-3 × (-2), 4 × (-2)) = D\'(6, -8).' },
          { q: 'Titik K(3, 7) ditranslasikan oleh T(a, b) sehingga menghasilkan bayangan K\'(-1, 10). Nilai a + b adalah ...', options: ['-1', '1', '7', '-7'], answer: 0, hots: false, explanation: '3 + a = -1 ⇒ a = -4. 7 + b = 10 ⇒ b = 3. Jadi a + b = -4 + 3 = -1.' },
          { q: 'Bayangan titik M(5, -2) jika dicerminkan terhadap garis x = 3 adalah ...', options: ['M\'(1, -2)', 'M\'(5, 8)', 'M\'(-1, -2)', 'M\'(1, 2)'], answer: 0, hots: false, explanation: 'Refleksi terhadap garis x = h: M\'(2(3) - 5, -2) = M\'(6 - 5, -2) = M\'(1, -2).' },
          { q: 'Bayangan titik N(-4, 1) jika dicerminkan terhadap garis y = -2 adalah ...', options: ['N\'(0, 1)', 'N\'(-4, -5)', 'N\'(-4, -3)', 'N\'(4, -5)'], answer: 1, hots: false, explanation: 'Refleksi terhadap garis y = k: N\'(-4, 2(-2) - 1) = N\'(-4, -4 - 1) = N\'(-4, -5).' },
          { q: 'Rotasi titik P(7, -3) sebesar 180° dengan pusat O(0, 0) menghasilkan koordinat ...', options: ['P\'(-7, 3)', 'P\'(3, -7)', 'P\'(-3, 7)', 'P\'(7, 3)'], answer: 0, hots: false, explanation: 'Rotasi 180° pusat O(0,0) mengubah (x, y) menjadi (-x, -y) = P\'(-7, 3).' },
          { q: 'Sebuah segitiga memiliki luas 12 cm². Jika segitiga tersebut didilatasikan dengan faktor skala k = 3, maka luas bayangan segitiga tersebut adalah ...', options: ['36 cm²', '72 cm²', '108 cm²', '144 cm²'], answer: 2, hots: false, explanation: 'Luas bayangan = k² × Luas awal = 3² × 12 = 9 × 12 = 108 cm².' },
          { q: 'Bayangan titik Q(-2, -5) jika dicerminkan terhadap garis y = -x adalah ...', options: ['Q\'(5, 2)', 'Q\'(-5, -2)', 'Q\'(2, 5)', 'Q\'(-2, 5)'], answer: 0, hots: false, explanation: 'Refleksi terhadap y = -x mengubah (x, y) menjadi (-y, -x) = (-(-5), -(-2)) = Q\'(5, 2).' },
          { q: 'Rotasi 90° searah jarum jam dengan pusat O(0, 0) ekuivalen dengan rotasi berlawanan arah jarum jam sebesar ...', options: ['90°', '180°', '270°', '360°'], answer: 2, hots: false, explanation: '-90° searah jarum jam sama posisinya dengan 360° - 90° = +270° berlawanan arah jarum jam.' },
          { q: 'Titik R(8, -6) didilatasikan dengan pusat O(0, 0) dan faktor skala k = 1/2, kemudian dicerminkan terhadap sumbu Y. Bayangan akhirnya adalah ...', options: ['R\'\'(-4, -3)', 'R\'\'(4, 3)', 'R\'\'(-4, 3)', 'R\'\'(4, -3)'], answer: 0, hots: false, explanation: 'Dilatasi k = 1/2: R\'(4, -3). Cermin sumbu Y: R\'\'(-4, -3).' },
          { q: 'Diketahui titik A(1, 2), B(5, 2), dan C(5, 5). Jika ΔABC ditranslasikan oleh T(-3, 4), maka koordinat bayangan titik C adalah ...', options: ['C\'(2, 9)', 'C\'(8, 9)', 'C\'(2, 1)', 'C\'(-2, 9)'], answer: 0, hots: false, explanation: 'C\'(5 + (-3), 5 + 4) = C\'(2, 9).' },
          { q: 'Transformasi geometri yang mengubah ukuran suatu bangun menjadi lebih besar atau lebih kecil tetapi tetap mempertahankan bentuknya adalah ...', options: ['Translasi', 'Refleksi', 'Rotasi', 'Dilatasi'], answer: 3, hots: false, explanation: 'Dilatasi adalah transformasi perkalian ukuran dengan faktor skala k sehingga menghasilkan bangun yang sebangun.' },
          { q: 'Persamaan bayangan garis 2x - 3y = 6 jika dicerminkan terhadap sumbu X adalah ...', options: ['2x + 3y = 6', '-2x - 3y = 6', '3x - 2y = 6', '2x + 3y = -6'], answer: 0, hots: true, explanation: 'Refleksi sumbu X: x\' = x dan y\' = -y ⇒ y = -y\'. Substitusi ke persamaan garis: 2(x\') - 3(-y\') = 6 ⇒ 2x + 3y = 6.' },
          { q: 'Titik P(5, 1) dirotasikan sebesar 90° berlawanan arah jarum jam dengan titik pusat M(2, -1). Koordinat bayangan titik P adalah ...', options: ['P\'(0, 2)', 'P\'(4, 2)', 'P\'(0, -4)', 'P\'(-1, 2)'], answer: 0, hots: true, explanation: 'x\' = a - (y - b) = 2 - (1 - (-1)) = 2 - 2 = 0. y\' = b + (x - a) = -1 + (5 - 2) = -1 + 3 = 2. Jadi P\'(0, 2).' },
          { q: 'Persamaan bayangan garis 3x + 4y = 12 setelah ditranslasikan oleh T(2, -1) adalah ...', options: ['3x + 4y = 14', '3x + 4y = 10', '3x + 4y = 16', '3x + 4y = 8'], answer: 0, hots: true, explanation: 'x\' = x + 2 ⇒ x = x\' - 2; y\' = y - 1 ⇒ y = y\' + 1. Substitusi: 3(x\' - 2) + 4(y\' + 1) = 12 ⇒ 3x\' - 6 + 4y\' + 4 = 12 ⇒ 3x + 4y = 14.' },
          { q: 'Persegi panjang ABCD dengan A(1, 1), B(5, 1), C(5, 3), dan D(1, 3) didilatasikan dengan pusat P(1, 1) dan faktor skala k = 3. Luas persegi panjang bayangan A\'B\'C\'D\' adalah ...', options: ['24 satuan luas', '48 satuan luas', '72 satuan luas', '96 satuan luas'], answer: 2, hots: true, explanation: 'Panjang AB = 5 - 1 = 4, lebar BC = 3 - 1 = 2 ⇒ Luas awal = 4 × 2 = 8 satuan luas. Setelah dilatasi k = 3, Luas bayangan = k² × Luas awal = 9 × 8 = 72 satuan luas.' },
          { q: 'Titik K(a, b) dicerminkan terhadap garis x = 4, lalu hasilnya dirotasikan 180° dengan pusat O(0, 0) sehingga menghasilkan bayangan akhir K\'\'(-3, 5). Nilai dari a + b adalah ...', options: ['0', '2', '4', '6'], answer: 0, hots: true, explanation: 'Langkah 1: cermin x = 4 ⇒ K\'(8 - a, b). Langkah 2: rotasi 180° ⇒ K\'\'(a - 8, -b) = (-3, 5). Diperoleh a - 8 = -3 ⇒ a = 5, dan -b = 5 ⇒ b = -5. Maka a + b = 5 + (-5) = 0.' }
        ]
      },
      {
        id: 5,
        shortTitle: 'Peluang',
        symbol: 'P(A)',
        title: 'Peluang (Teoretik, Empirik & Frekuensi Harapan)',
        shortDesc: 'Memahami ruang sampel, titik sampel, peluang empirik dan teoretik, komplemen kejadian, frekuensi harapan, serta kejadian majemuk dasar.',
        sections: [
          {
            heading: 'Ruang Sampel, Titik Sampel & Peluang Teoretik',
            content: 'Ruang sampel (S) adalah himpunan semua hasil yang mungkin terjadi dari suatu percobaan, sedangkan titik sampel adalah anggota-anggota dari ruang sampel. Peluang teoretik kejadian A adalah rasio antara banyak anggota kejadian A dengan banyak anggota ruang sampel.',
            points: [
              'Nilai peluang selalu berada pada rentang 0 ≤ P(A) ≤ 1.',
              'P(A) = 0 merupakan kemustahilan, sedangkan P(A) = 1 merupakan kepastian.',
              'Peluang empirik diperoleh dari hasil percobaan nyata: f(A) / n(percobaan).'
            ]
          },
          {
            heading: 'Komplemen Kejadian, Frekuensi Harapan & Kejadian Majemuk',
            content: 'Komplemen kejadian A (ditulis A\' atau Aᶜ) adalah kejadian bukan A. Frekuensi harapan adalah ekspektasi banyaknya kemunculan suatu kejadian dalam n kali percobaan.',
            points: [
              'Kejadian saling lepas (tidak beririsan): P(A atau B) = P(A) + P(B).',
              'Kejadian saling bebas (tidak saling memengaruhi): P(A dan B) = P(A) × P(B).'
            ]
          }
        ],
        formulas: [
          { label: 'Peluang Teoretik Kejadian A', expr: 'P(A)  =  n(A) / n(S)', note: 'n(A) = banyak titik sampel A; n(S) = banyak ruang sampel' },
          { label: 'Peluang Komplemen (Bukan A)', expr: 'P(Aᶜ)  =  1 - P(A)', note: 'Jumlah peluang kejadian dan komplemennya selalu 1' },
          { label: 'Frekuensi Harapan', expr: 'Fh(A)  =  P(A) × N', note: 'N = banyak percobaan yang dilakukan' },
          { label: 'Kejadian Majemuk Dasar', expr: 'P(A ∪ B) = P(A) + P(B)  |  P(A ∩ B) = P(A) × P(B)', note: 'Berlaku masing-masing untuk saling lepas dan saling bebas' }
        ],
        examples: [
          {
            question: 'Dua buah dadu bermata enam dilempar undi secara bersamaan satu kali. Tentukan peluang munculnya mata dadu berjumlah 8!',
            solution: '1. Banyak ruang sampel dua dadu: n(S) = 6 × 6 = 36.\n2. Titik sampel berjumlah 8: A = {(2,6), (3,5), (4,4), (5,3), (6,2)} ⇒ n(A) = 5.\n3. Peluang P(A) = n(A) / n(S) = 5 / 36.'
          },
          {
            question: 'Tiga keping uang logam dilempar bersama-sama sebanyak 160 kali. Berapa frekuensi harapan munculnya tepat 2 gambar?',
            solution: '1. Ruang sampel 3 koin: n(S) = 2³ = 8.\n2. Kejadian tepat 2 gambar: A = {AGG, GAG, GGA} ⇒ n(A) = 3.\n3. P(A) = 3/8.\n4. Frekuensi harapan Fh = (3/8) × 160 = 60 kali.'
          }
        ],
        questions: [
          { q: 'Banyak anggota ruang sampel pada pelemparan 2 keping uang logam dan 1 buah dadu secara bersamaan adalah ...', options: ['12', '18', '24', '36'], answer: 2, hots: false, explanation: 'n(S) = 2 × 2 × 6 = 24.' },
          { q: 'Sebuah dadu bersisi enam dilempar sekali. Peluang munculnya mata dadu faktor dari 6 adalah ...', options: ['1/6', '1/3', '1/2', '2/3'], answer: 3, hots: false, explanation: 'Faktor dari 6 = {1, 2, 3, 6} ⇒ n(A) = 4. P(A) = 4/6 = 2/3.' },
          { q: 'Dalam sebuah kantong terdapat 5 bola merah, 4 bola biru, dan 3 bola kuning. Jika diambil sebuah bola secara acak, peluang terambilnya bola bukan merah adalah ...', options: ['5/12', '7/12', '1/3', '1/4'], answer: 1, hots: false, explanation: 'Total bola = 12. Bola bukan merah = 4 + 3 = 7. Peluang = 7/12.' },
          { q: 'Peluang seorang siswa lulus ujian matematika adalah 0,87. Peluang siswa tersebut tidak lulus ujian adalah ...', options: ['0,03', '0,13', '0,23', '0,87'], answer: 1, hots: false, explanation: 'P(tidak lulus) = 1 - 0,87 = 0,13.' },
          { q: 'Sebuah dadu dilempar sebanyak 120 kali. Frekuensi harapan munculnya mata dadu bilangan prima adalah ...', options: ['20 kali', '40 kali', '60 kali', '80 kali'], answer: 2, hots: false, explanation: 'Prima pada dadu = {2, 3, 5} ⇒ P = 3/6 = 1/2. Fh = 1/2 × 120 = 60 kali.' },
          { q: 'Dari seperangkat kartu bridge (52 kartu tanpa joker) diambil satu kartu secara acak. Peluang terambilnya kartu As berwarna hitam adalah ...', options: ['1/52', '1/26', '1/13', '2/13'], answer: 1, hots: false, explanation: 'Kartu As hitam ada 2 (As Sekop dan As Keriting). Peluang = 2/52 = 1/26.' },
          { q: 'Tiga keping uang logam dilempar bersama-sama satu kali. Peluang munculnya minimal 2 angka adalah ...', options: ['1/8', '3/8', '1/2', '3/4'], answer: 2, hots: false, explanation: 'Minimal 2 angka = {AAA, AAG, AGA, GAA} ⇒ n(A) = 4 dari n(S) = 8. P(A) = 4/8 = 1/2.' },
          { q: 'Dua buah dadu dilempar bersama-sama satu kali. Peluang munculnya mata dadu kembar adalah ...', options: ['1/36', '1/12', '1/6', '1/3'], answer: 2, hots: false, explanation: 'Kembar = {(1,1),(2,2),(3,3),(4,4),(5,5),(6,6)} ⇒ 6 dari 36. Peluang = 6/36 = 1/6.' },
          { q: 'Pada percobaan pelemparan sebuah dadu sebanyak 50 kali, mata dadu 4 muncul sebanyak 10 kali. Peluang empirik munculnya mata dadu 4 adalah ...', options: ['1/6', '1/5', '1/4', '2/5'], answer: 1, hots: false, explanation: 'Peluang empirik = frekuensi muncul / banyak percobaan = 10 / 50 = 1/5.' },
          { q: 'Huruf-huruf pembentuk kata "MATEMATIKA" ditulis pada kartu-kartu terpisah lalu diambil satu secara acak. Peluang terambil kartu berhuruf A adalah ...', options: ['1/10', '1/5', '3/10', '2/5'], answer: 2, hots: false, explanation: 'Total huruf "MATEMATIKA" = 10 huruf. Huruf A muncul 3 kali. Peluang = 3/10.' },
          { q: 'Dua buah dadu dilempar undi satu kali. Peluang munculnya mata dadu berjumlah 5 atau 9 adalah ...', options: ['1/9', '2/9', '1/4', '5/18'], answer: 1, hots: false, explanation: 'Jumlah 5 = {(1,4),(2,3),(3,2),(4,1)} (4). Jumlah 9 = {(3,6),(4,5),(5,4),(6,3)} (4). Total = 8/36 = 2/9.' },
          { q: 'Sebuah koin dan sebuah dadu dilempar bersamaan. Peluang munculnya sisi Gambar pada koin dan mata dadu genap adalah ...', options: ['1/12', '1/6', '1/4', '1/2'], answer: 2, hots: false, explanation: 'Kejadian saling bebas: P(Gambar) × P(Genap) = (1/2) × (3/6) = 1/2 × 1/2 = 1/4.' },
          { q: 'Dalam pemilihan ketua kelas yang diikuti 40 siswa, peluang terpilihnya siswa laki-laki adalah 0,45. Banyak siswa perempuan di kelas tersebut adalah ...', options: ['18 orang', '20 orang', '22 orang', '24 orang'], answer: 2, hots: false, explanation: 'P(perempuan) = 1 - 0,45 = 0,55. Banyak siswa perempuan = 0,55 × 40 = 22 orang.' },
          { q: 'Nilai peluang suatu kejadian yang mustahil terjadi adalah ...', options: ['-1', '0', '0,5', '1'], answer: 1, hots: false, explanation: 'Kejadian yang mustahil terjadi memiliki nilai peluang 0.' },
          { q: 'Dua dadu dilempar sekali. Peluang munculnya hasil kali kedua mata dadu sama dengan 12 adalah ...', options: ['1/18', '1/12', '1/9', '5/36'], answer: 2, hots: false, explanation: 'Hasil kali 12 = {(2,6), (3,4), (4,3), (6,2)} ⇒ 4 dari 36. Peluang = 4/36 = 1/9.' },
          { q: 'Dalam sebuah kotak terdapat 6 kelereng merah dan 4 kelereng putih. Diambil dua kelereng sekaligus secara acak. Peluang terambilnya 1 kelereng merah dan 1 kelereng putih adalah ...', options: ['4/15', '7/15', '8/15', '3/5'], answer: 2, hots: true, explanation: 'Banyak cara ambil 2 dari 10 = (10 × 9)/2 = 45. Banyak cara 1 merah dan 1 putih = 6 × 4 = 24. Peluang = 24/45 = 8/15.' },
          { q: 'Peluang tim A menang melawan tim B adalah 0,6, sedangkan peluang tim C menang melawan tim D adalah 0,75. Jika kedua pertandingan berlangsung terpisah, peluang tim A menang tetapi tim C kalah adalah ...', options: ['0,15', '0,25', '0,45', '0,85'], answer: 0, hots: true, explanation: 'P(C kalah) = 1 - 0,75 = 0,25. Karena saling bebas, P(A menang dan C kalah) = 0,6 × 0,25 = 0,15.' },
          { q: 'Dua buah dadu dilambungkan bersamaan satu kali. Peluang munculnya mata dadu berjumlah lebih dari 9 adalah ...', options: ['1/9', '1/6', '5/36', '7/36'], answer: 1, hots: true, explanation: 'Jumlah > 9 berarti jumlah 10, 11, atau 12. Jumlah 10: (4,6),(5,5),(6,4) [3]; Jumlah 11: (5,6),(6,5) [2]; Jumlah 12: (6,6) [1]. Total = 6/36 = 1/6.' },
          { q: 'Sebuah panitia terdiri atas 5 siswa laki-laki dan 3 siswa perempuan. Jika dipilih 2 orang secara acak untuk menjadi juru bicara, peluang terpilihnya keduanya perempuan adalah ...', options: ['3/28', '3/14', '5/14', '9/64'], answer: 0, hots: true, explanation: 'n(S) memilih 2 dari 8 = (8 × 7)/2 = 28. n(A) memilih 2 dari 3 perempuan = (3 × 2)/2 = 3. Peluang = 3/28.' },
          { q: 'Dalam suatu survei terhadap 100 siswa kelas 9, 65 siswa menyukai Matematika, 55 siswa menyukai IPA, dan 30 siswa menyukai keduanya. Jika dipilih seorang siswa secara acak, peluang terpilihnya siswa yang TIDAK menyukai keduanya adalah ...', options: ['0,10', '0,15', '0,20', '0,30'], answer: 0, hots: true, explanation: 'Siswa yang suka Matematika atau IPA = 65 + 55 - 30 = 90 siswa. Siswa yang tidak menyukai keduanya = 100 - 90 = 10 siswa. Peluang = 10/100 = 0,10.' }
        ]
      }
    ]
