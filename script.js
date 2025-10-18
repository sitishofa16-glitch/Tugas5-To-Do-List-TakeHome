// elemen dari HTML
const input = document.getElementById("inputTugas");
const tambahBtn = document.getElementById("tambahBtn");
const daftar = document.getElementById("daftar");

// Load data dari localStorage saat halaman dibuka
document.addEventListener("DOMContentLoaded", muatData);

// Event tombol tambah
tambahBtn.addEventListener("click", function () {
  const teks = input.value.trim();
  if (teks === "") return;

  tambahTugas(teks);
  input.value = "";
  simpanData();
});

// Fungsi untuk menambah tugas ke daftar
function tambahTugas(teks, selesai = false) {
  const li = document.createElement("li");
  li.textContent = teks;

  // Tandai selesai jika sudah
  if (selesai) {
    li.classList.add("selesai");
  }

  // Klik item = coret / belum coret
  li.addEventListener("click", function (e) {
    if (e.target.tagName === "BUTTON") return; // biar tombol tidak ikut
    li.classList.toggle("selesai");
    simpanData();
  });

  // Tombol edit
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "editBtn";
  editBtn.addEventListener("click", function () {
    const baru = prompt("Edit tugas:", li.firstChild.textContent);
    if (baru && baru.trim() !== "") {
      li.firstChild.textContent = baru.trim();
      simpanData();
    }
  });

  // Tombol hapus
  const hapusBtn = document.createElement("button");
  hapusBtn.textContent = "X";
  hapusBtn.className = "hapusBtn";
  hapusBtn.addEventListener("click", function (e) {
    e.stopPropagation(); // biar tidak ikut toggle selesai
    li.remove();
    simpanData();
  });

  // Tambahkan tombol ke li
  li.appendChild(editBtn);
  li.appendChild(hapusBtn);

  // Tambahkan li ke daftar
  daftar.appendChild(li);
}

// Fungsi simpan data ke localStorage
function simpanData() {
  const data = [];
  const semuaLi = daftar.getElementsByTagName("li");

  for (let i = 0; i < semuaLi.length; i++) {
    const item = semuaLi[i];
    data.push({
      teks: item.firstChild.textContent,
      selesai: item.classList.contains("selesai")
    });
  }

  localStorage.setItem("todoList", JSON.stringify(data));
}

// Fungsi ambil data dari localStorage
function muatData() {
  const data = JSON.parse(localStorage.getItem("todoList")) || [];
  for (let i = 0; i < data.length; i++) {
    tambahTugas(data[i].teks, data[i].selesai);
  }
}

