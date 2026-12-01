document.addEventListener("DOMContentLoaded", () => {
  const statusEl = document.getElementById("status-operasional");
  if (!statusEl) return;

  const jamSekarang = new Date().getHours();
  // Jam operasional contoh: 06.30 - 21.00 WIB
  if (jamSekarang >= 6 && jamSekarang < 21) {
    statusEl.textContent = "Status Toko Saat Ini: BUKA (Jam Operasional 06.30 – 21.00 WIB)";
  } else {
    statusEl.textContent = "Status Toko Saat Ini: TUTUP (Buka kembali pukul 06.30 WIB)";
  }
});
