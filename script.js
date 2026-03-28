const products = [
  {
    id: 1,
    nama: "Sofa Minimalis",
    harga: 3200000,
    diskon: 4500000,
    kategori: "Ruang Tamu",
    stok: 5,
    gambar: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80"
  },
  {
    id: 2,
    nama: "Meja Makan",
    harga: 2800000,
    diskon: 0,
    kategori: "Ruang Makan",
    stok: 3,
    gambar: "https://images.unsplash.com/photo-1604578762246-41134e37f9cc?w=400&q=80"
  },
  {
    id: 3,
    nama: "Lemari Pakaian",
    harga: 1950000,
    diskon: 2500000,
    kategori: "Kamar Tidur",
    stok: 0,
    gambar: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80"
  },
  {
    id: 4,
    nama: "Kursi Kerja",
    harga: 1200000,
    diskon: 0,
    kategori: "Ruang Kerja",
    stok: 8,
    gambar: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&q=80"
  }
];

function renderProducts() {
  const container = document.getElementById('product-container');
  container.innerHTML = "";

  products.forEach(function(product) {

    let badgeHTML = "";
    let priceHTML = "";

    if (product.diskon > 0) {
      badgeHTML = `<span class="badge">DISKON!</span>`;
      priceHTML = `
        <p class="harga-coret">Rp ${product.diskon.toLocaleString('id-ID')}</p>
        <p class="harga-jual">Rp ${product.harga.toLocaleString('id-ID')}</p>
      `;
    } else {
      priceHTML = `
        <p class="harga-jual">Rp ${product.harga.toLocaleString('id-ID')}</p>
      `;
    }

    let buttonHTML = "";

    if (product.stok > 0) {
      buttonHTML = `<button onclick="alert('${product.nama} ditambahkan ke keranjang!')">Beli Sekarang</button>`;
    } else {
      buttonHTML = `<button disabled>Stok Habis</button>`;
    }

    const productHTML = `
      <div class="product-card">
        <img src="${product.gambar}" alt="${product.nama}" />
        ${badgeHTML}
        <h3>${product.nama}</h3>
        <p style="font-size:12px; color:gray;">${product.kategori}</p>
        ${priceHTML}
        <p style="font-size:12px;">Stok: ${product.stok}</p>
        ${buttonHTML}
      </div>
    `;

    container.innerHTML += productHTML;
  });
}

document.addEventListener("DOMContentLoaded", renderProducts);