/* ==========================================================
   DATA.JS
   Semua "sumber data" website: daftar halaman/menu, kategori,
   produk, dan pesan ticker. File lain (nav.js, products.js,
   cart.js, wishlist.js, account.js) memakai variabel di file ini.
   Karena semua file dimuat sebagai <script> biasa (bukan module),
   variabel di sini otomatis bisa diakses dari file JS lain.
   ========================================================== */

/* ——— MENU HALAMAN ——— */
const PAGES = [
  { id:'beranda',  name:'Beranda',  e:'🏠' },
  { id:'belanja',  name:'Belanja',  e:'🛍️' },
  { id:'kategori', name:'Kategori', e:'🗂️' },
  { id:'favorit',  name:'Favorit',  e:'❤️' },
  { id:'tentang',  name:'Tentang',  e:'ℹ️' },
];

const TICKER_MSG = ['🔥 DISKON GILA SAMPAI 70%','🚚 GRATIS ONGKIR MIN. 100RB','⚡ FLASH SALE TIAP HARI','🔒 BAYAR AMAN 100%','↩️ RETUR 7 HARI NO RIBET'];

const CATS = [
  { id:'semua',      name:'Semua',      e:'shop' },
  { id:'fashion',    name:'Fashion',    e:'handbag' },
  { id:'elektronik', name:'Elektronik', e:'laptop' },
  { id:'makanan',    name:'Makanan',    e:'egg-fried' },
  { id:'kecantikan', name:'Kecantikan', e:'droplet' },
  { id:'olahraga',   name:'Olahraga',   e:'trophy' },
  { id:'rumah',      name:'Rumah',      e:'house-door' },
  { id:'buku',       name:'Buku',       e:'book' },
];

const PRODS = [
  { id:1,  name:'Jersey Bola Retro Edisi Kolektor',   cat:'fashion',    price:895000, was:980000, r:4.8, rv:234,  e:'award', label:'disc' },
  { id:2,  name:'Smartphone Flagship 256GB',          cat:'elektronik', price:8999000,was:9500000,r:4.7, rv:891,  e:'phone', label:'disc' },
  { id:3,  name:'Mie Goreng Bumbu Rempah Nusantara',  cat:'makanan',    price:155000, was:0,      r:4.9, rv:1203, e:'egg-fried', label:'' },
  { id:4,  name:'Serum Vitamin C Brightening',        cat:'kecantikan', price:99000,  was:150000, r:4.6, rv:567,  e:'droplet', label:'disc' },
  { id:5,  name:'Sepatu Lari Pro Ultra Ringan',        cat:'olahraga',   price:459000, was:0,      r:4.8, rv:445,  e:'lightning-charge', label:'new' },
  { id:6,  name:'Kursi Kerja Ergonomis Premium',       cat:'rumah',      price:1250000,was:1800000,r:4.5, rv:312,  e:'house-door', label:'disc' },
  { id:7,  name:'Novel Fiksi Terlaris 2025',           cat:'buku',       price:89000,  was:0,      r:4.9, rv:789,  e:'book', label:'new' },
  { id:8,  name:'Dress Casual Motif Bunga',            cat:'fashion',    price:215000, was:320000, r:4.7, rv:378,  e:'handbag', label:'disc' },
  { id:9,  name:'TWS Earbuds Noise Cancelling',        cat:'elektronik', price:399000, was:599000, r:4.6, rv:654,  e:'earbuds', label:'disc' },
  { id:10, name:'Kopi Arabika Single Origin',          cat:'makanan',    price:75000,  was:0,      r:5.0, rv:234,  e:'cup-hot', label:'new' },
  { id:11, name:'Maskara Waterproof Tahan Lama',       cat:'kecantikan', price:95000,  was:0,      r:4.4, rv:445,  e:'brush', label:'' },
  { id:12, name:'Dumbbell Set Adjustable 20kg',        cat:'olahraga',   price:875000, was:1200000,r:4.7, rv:198,  e:'activity', label:'disc' },
];

/* ——— HELPER FORMAT (dipakai products.js & cart.js) ——— */
const fmt = n => 'Rp ' + n.toLocaleString('id-ID');
const disc = (w,p) => w ? Math.round((1-p/w)*100) : 0;

/* ——— STATE GLOBAL (dipakai hampir semua file) ——— */
let cart = [], wishlist = [], activeCat = 'semua', shown = 8, list = [...PRODS];
let currentUser = null, nextProdId = 13;
let currentPage = 'beranda';
const ADMIN_PASS = 'admin123';
