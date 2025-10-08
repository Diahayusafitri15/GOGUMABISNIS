// === Simpan produk ke localStorage saat beli ===
function beliProduk(nama, harga) {
    const pesanan = { nama, harga };
    localStorage.setItem("pesanan", JSON.stringify(pesanan));
    window.location.href = "checkout.html";
  }
  
  // === Kirim ke WhatsApp ===
  function kirimPesanan() {
    const nama = document.getElementById("nama").value;
    const alamat = document.getElementById("alamat").value;
    const pesanan = JSON.parse(localStorage.getItem("pesanan"));
  
    if (!nama || !alamat) {
      alert("Harap isi nama dan alamat!");
      return;
    }
  
    const noWa = "087891545344"; // GANTI dengan nomor WA kamu
    const pesan = `Halo Kak, saya ingin memesan:
  🍠 Produk: ${pesanan.nama}
  💰 Harga: Rp ${pesanan.harga}
  👤 Nama: ${nama}
  📍 Alamat: ${alamat}`;
  
    // Simpan ke localStorage untuk halaman admin
    const semuaPesanan = JSON.parse(localStorage.getItem("dataAdmin")) || [];
    semuaPesanan.push({
      nama,
      alamat,
      produk: pesanan.nama,
      harga: pesanan.harga,
      tanggal: new Date().toLocaleString()
    });
    localStorage.setItem("dataAdmin", JSON.stringify(semuaPesanan));
  
    // Kirim ke WhatsApp
    const url = `https://wa.me/${noWa}?text=${encodeURIComponent(pesan)}`;
    window.open(url, "_blank");
    alert("Pesanan berhasil dikirim ke WhatsApp!");
    localStorage.removeItem("pesanan");
  }
  
  // === Tampilkan data di halaman admin ===
  function tampilkanDataAdmin() {
    const data = JSON.parse(localStorage.getItem("dataAdmin")) || [];
    const tabel = document.getElementById("tabel-pesanan");
    tabel.innerHTML = "";
  
    data.forEach((item, i) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${i + 1}</td>
        <td>${item.produk}</td>
        <td>${item.harga}</td>
        <td>${item.nama}</td>
        <td>${item.alamat}</td>
        <td>${item.tanggal}</td>
      `;
      tabel.appendChild(tr);
    });
  }
  