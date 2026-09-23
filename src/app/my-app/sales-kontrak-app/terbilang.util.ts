// terbilang.util.ts

const SATUAN: string[] = [
  '', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima',
  'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh',
  'Sebelas', 'Dua Belas', 'Tiga Belas', 'Empat Belas', 'Lima Belas',
  'Enam Belas', 'Tujuh Belas', 'Delapan Belas', 'Sembilan Belas'
];

const PULUHAN: string[] = [
  '', '', 'Dua Puluh', 'Tiga Puluh', 'Empat Puluh', 'Lima Puluh',
  'Enam Puluh', 'Tujuh Puluh', 'Delapan Puluh', 'Sembilan Puluh'
];

/**
 * Konversi angka di bawah 1000 menjadi kata
 */
function ratusan(n: number): string {
  if (n === 0) return '';

  let result = '';

  if (n >= 100) {
    const r = Math.floor(n / 100);
    result += (r === 1 ? 'Seratus' : SATUAN[r] + ' Ratus');
    n = n % 100;
    if (n > 0) result += ' ';
  }

  if (n >= 20) {
    result += PULUHAN[Math.floor(n / 10)];
    const sisa = n % 10;
    if (sisa > 0) result += ' ' + SATUAN[sisa];
  } else if (n > 0) {
    result += SATUAN[n];
  }

  return result.trim();
}

/**
 * Konversi angka menjadi terbilang Bahasa Indonesia
 * @param angka - Nilai numerik (maksimal hingga ratusan triliun)
 * @returns string terbilang
 */
export function terbilang(angka: number): string {
  if (angka === 0) return 'Nol Rupiah';
  if (isNaN(angka) || !isFinite(angka)) return '';

  // Pisahkan bagian desimal jika ada
  const isNegative = angka < 0;
  angka = Math.abs(angka);

  const bulat = Math.floor(angka);
  const desimal = Math.round((angka - bulat) * 100); // sen

  const KELOMPOK: { nilai: number; nama: string }[] = [
    { nilai: 1_000_000_000_000, nama: 'Triliun' },
    { nilai: 1_000_000_000,     nama: 'Miliar'  },
    { nilai: 1_000_000,         nama: 'Juta'    },
    { nilai: 1_000,             nama: 'Ribu'    },
    { nilai: 1,                 nama: ''        },
  ];

  let sisa = bulat;
  const bagian: string[] = [];

  for (const kelompok of KELOMPOK) {
    if (sisa >= kelompok.nilai) {
      const jumlah = Math.floor(sisa / kelompok.nilai);
      sisa = sisa % kelompok.nilai;

      let kata: string;

      // Khusus "Seribu" bukan "Satu Ribu"
      if (jumlah === 1 && kelompok.nama === 'Ribu') {
        kata = 'Seribu';
      } else {
        kata = ratusan(jumlah);
        if (kelompok.nama) {
          kata += ' ' + kelompok.nama;
        }
      }

      bagian.push(kata.trim());
    }
  }

  let hasil = bagian.join(' ').trim();

  if (isNegative) {
    hasil = 'Minus ' + hasil;
  }

  // Tambahkan sen jika ada
  if (desimal > 0) {
    hasil += ' Koma ' + ratusan(desimal) + ' Sen';
  }

  return hasil + ' Rupiah';
}
