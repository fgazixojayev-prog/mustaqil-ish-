// ===== 1. Boshlang'ich ma'lumotlar =====

// Birinchi marta ochilganda ombordagi 8 ta mahsulot
var boshlangichMahsulotlar = [
  { nomi: "A4 qog'oz", miqdor: 124 },
  { nomi: "Ko'k ruchka", miqdor: 380 },
  { nomi: "Qora ruchka", miqdor: 256 },
  { nomi: "A5 daftar", miqdor: 92 },
  { nomi: "Fayl papka", miqdor: 145 },
  { nomi: "Stepler", miqdor: 28 },
  { nomi: "Skotch", miqdor: 64 },
  { nomi: "Marker", miqdor: 47 }
];

// Bosh sahifadagi 3 ta mahsulot kartasi
var tovarKartalari = [
  { nomi: "Guruch", tavsif: "Lazer — 50 kg", soni: 240 },
  { nomi: "Ichimlik suvi", tavsif: "1,5 L", soni: 180 },
  { nomi: "Kir yuvish kukuni", tavsif: "3 kg", soni: 64 }
];

// Akkauntlar: localStorage da bo'lsa o'shani, bo'lmasa test akkauntlarni olamiz
var hisoblar = JSON.parse(localStorage.getItem("hisoblar")) || [
  { login: "user", parol: "1234", rol: "user" },
  { login: "admin", parol: "1234", rol: "admin" }
];

// Akkauntlar ro'yxatini localStorage ga saqlash
function hisoblarniSaqla() {
  localStorage.setItem("hisoblar", JSON.stringify(hisoblar));
}

// Mahsulotlar ro'yxati (localStorage dan olinadi)
var mahsulotlar = mahsulotlarniOlish();


// ===== 2. Mahsulotlarni saqlash va olish =====

// localStorage dan mahsulotlarni olish. Yo'q bo'lsa, boshlang'ich ro'yxatni saqlaydi
function mahsulotlarniOlish() {
  var saqlangan = localStorage.getItem("mahsulotlar");
  if (saqlangan === null) {
    mahsulotlarniSaqla(boshlangichMahsulotlar);
    return JSON.parse(JSON.stringify(boshlangichMahsulotlar));
  }
  return JSON.parse(saqlangan);
}

// Mahsulotlar ro'yxatini localStorage ga yozish
function mahsulotlarniSaqla(royxat) {
  localStorage.setItem("mahsulotlar", JSON.stringify(royxat));
}


// ===== 3. Yordamchi funksiyalar =====

// Matndagi maxsus belgilarni xavfsiz qilish
function xavfsiz(matn) {
  return String(matn)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}


// ===== 4. Kirish, chiqish va rol tekshirish =====

// Hozirgi foydalanuvchi roli: "admin", "user" yoki null (kirmagan)
function rolniOl() {
  return localStorage.getItem("rol");
}

// Kirish tugmasi bosilganda login va parolni tekshiradi
function kirish() {
  var login = document.getElementById("login").value.trim();
  var parol = document.getElementById("parol").value;
  var xabar = document.getElementById("xabar");

  for (var i = 0; i < hisoblar.length; i++) {
    if (hisoblar[i].login === login && hisoblar[i].parol === parol) {
      // Rolni saqlaymiz
      localStorage.setItem("rol", hisoblar[i].rol);

      // Admin admin.html ga, oddiy foydalanuvchi mahsulotlar.html ga o'tadi
      if (hisoblar[i].rol === "admin") {
        window.location.href = "admin.html";
      } else {
        window.location.href = "mahsulotlar.html";
      }
      return;
    }
  }

  // Hech bir akkaunt mos kelmasa
  xabar.textContent = "Login yoki parol noto'g'ri!";
}

// Chiqish: rolni o'chirib, kirish sahifasiga o'tish
function chiqish() {
  localStorage.removeItem("rol");
  window.location.href = "kirish.html";
}

// Sahifaga kirish huquqini tekshirish.
// kerakli = "user" (har qanday kirgan foydalanuvchi) yoki "admin"
function tekshir(kerakli) {
  var rol = rolniOl();

  // Kirmagan bo'lsa kirish sahifasiga yuboramiz
  if (rol === null) {
    window.location.href = "kirish.html";
    return;
  }

  // Oddiy foydalanuvchi admin sahifasiga kira olmaydi
  if (kerakli === "admin" && rol !== "admin") {
    window.location.href = "mahsulotlar.html";
  }
}

// Chap menyudagi "Admin panel" havolasini faqat admin uchun ko'rsatish
// Yorliqda "Foydalanuvchi" yoki "Administrator" yozadi
function yorliqniQoy() {
  var rol = rolniOl();
  var yorliq = document.getElementById("yorliq");
  var adminHavola = document.getElementById("adminHavola");

  if (yorliq) {
    yorliq.textContent = (rol === "admin") ? "Administrator" : "Foydalanuvchi";
  }
  if (adminHavola) {
    adminHavola.style.display = (rol === "admin") ? "block" : "none";
  }
}


// ===== 5. Bosh sahifa: mahsulot kartalari va qidiruv =====

// Qidiruv matniga mos 3 ta kartani chizadi
function kartalarniChiz() {
  var qidiruvInput = document.getElementById("qidiruv");
  var kartalarBox = document.getElementById("kartalar");

  // Bu funksiya faqat bosh sahifada ishlaydi
  if (!qidiruvInput || !kartalarBox) {
    return;
  }

  var qidiruv = qidiruvInput.value.trim().toLowerCase();
  var html = "";

  for (var i = 0; i < tovarKartalari.length; i++) {
    var tovar = tovarKartalari[i];

    // Nomida qidiruv so'zi bo'lsa, kartani ko'rsatamiz
    if (tovar.nomi.toLowerCase().indexOf(qidiruv) !== -1) {
      html += '<div class="karta">' +
        '<h3>' + xavfsiz(tovar.nomi) + '</h3>' +
        '<div class="tavsif">' + xavfsiz(tovar.tavsif) + '</div>' +
        '<div class="son">' + tovar.soni + '</div>' +
        '<div>dona qoldi</div>' +
        '</div>';
    }
  }

  if (html === "") {
    html = "<p>Mahsulot topilmadi</p>";
  }

  kartalarBox.innerHTML = html;
}


// ===== 6. Mahsulotlar sahifasi (faqat ko'rish) =====

// Qidiruv bo'yicha jadvalni chizadi va jami sonini yozadi
function jadvalniChiz() {
  var qidiruvInput = document.getElementById("qidiruv");
  var jadval = document.getElementById("jadval");

  // Bu funksiya faqat mahsulotlar sahifasida ishlaydi
  if (!qidiruvInput || !jadval) {
    return;
  }

  var qidiruv = qidiruvInput.value.trim().toLowerCase();
  var html = "";

  for (var i = 0; i < mahsulotlar.length; i++) {
    if (mahsulotlar[i].nomi.toLowerCase().indexOf(qidiruv) !== -1) {
      html += "<tr><td>" + xavfsiz(mahsulotlar[i].nomi) + "</td><td>" +
        mahsulotlar[i].miqdor + "</td></tr>";
    }
  }

  if (html === "") {
    html = '<tr><td colspan="2">Mahsulot topilmadi</td></tr>';
  }
  jadval.innerHTML = html;

  // Jami mahsulot sonini yozamiz
  var jami = document.getElementById("jami");
  if (jami) {
    jami.textContent = "Jami: " + mahsulotlar.length + " ta mahsulot";
  }
}


// ===== 7. Admin panel: mahsulotlar =====

// Qaysi qator tahrirlanyapti (-1 = hech qaysi)
var tahrirIndex = -1;

// Admin jadvalini chizadi (tahrirlash rejimi bilan)
function adminJadvalniChiz() {
  var qidiruv = document.getElementById("qidiruv").value.trim().toLowerCase();
  var html = "";

  for (var i = 0; i < mahsulotlar.length; i++) {
    // Qidiruvga mos kelmasa o'tkazib yuboramiz
    if (mahsulotlar[i].nomi.toLowerCase().indexOf(qidiruv) === -1) {
      continue;
    }

    if (i === tahrirIndex) {
      // Tahrirlash rejimi: qator ichida inputlar va Saqlash / Bekor qilish
      html += '<tr>' +
        '<td><input id="yangiNom" value="' + xavfsiz(mahsulotlar[i].nomi) + '"></td>' +
        '<td><input id="yangiMiqdor" type="number" min="0" value="' + mahsulotlar[i].miqdor + '"></td>' +
        '<td><button class="btn btn-kichik" onclick="saqlashQator(' + i + ')">Saqlash</button> ' +
        '<button class="btn btn-kichik btn-ochiq" onclick="bekorQilish()">Bekor qilish</button></td>' +
        '</tr>';
    } else {
      html += '<tr>' +
        '<td>' + xavfsiz(mahsulotlar[i].nomi) + '</td>' +
        '<td>' + mahsulotlar[i].miqdor + '</td>' +
        '<td><button class="btn btn-kichik btn-ochiq" onclick="tahrirlash(' + i + ')">Tahrirlash</button> ' +
        '<button class="btn btn-kichik btn-qizil" onclick="ochirish(' + i + ')">O\'chirish</button></td>' +
        '</tr>';
    }
  }

  if (html === "") {
    html = '<tr><td colspan="3">Mahsulot topilmadi</td></tr>';
  }
  document.getElementById("jadval").innerHTML = html;

  var jami = document.getElementById("jami");
  if (jami) {
    jami.textContent = "Jami: " + mahsulotlar.length + " ta mahsulot";
  }
}

// "+ Qo'shish" tugmasi: yangi mahsulotni qo'shadi
function qoshish() {
  var nomi = document.getElementById("nomi").value.trim();
  var miqdorMatn = document.getElementById("miqdor").value.trim();
  var xabar = document.getElementById("xabar");

  if (nomi === "" || miqdorMatn === "") {
    xabar.textContent = "Nom va sonini kiriting!";
    return;
  }

  var miqdor = Number(miqdorMatn);
  if (isNaN(miqdor) || miqdor < 0) {
    xabar.textContent = "Soni 0 yoki undan katta bo'lsin!";
    return;
  }

  mahsulotlar.push({ nomi: nomi, miqdor: miqdor });
  mahsulotlarniSaqla(mahsulotlar);

  document.getElementById("nomi").value = "";
  document.getElementById("miqdor").value = "";
  xabar.textContent = "";
  adminJadvalniChiz();
}

// "Tahrirlash" tugmasi: shu qatorni tahrirlash rejimiga o'tkazadi
function tahrirlash(i) {
  tahrirIndex = i;
  adminJadvalniChiz();
}

// "Bekor qilish" tugmasi: tahrirlash rejimini yopadi
function bekorQilish() {
  tahrirIndex = -1;
  adminJadvalniChiz();
}

// "Saqlash" tugmasi: o'zgartirilgan nom va sonni saqlaydi
function saqlashQator(i) {
  var nomi = document.getElementById("yangiNom").value.trim();
  var miqdorMatn = document.getElementById("yangiMiqdor").value.trim();
  var miqdor = Number(miqdorMatn);

  if (nomi === "" || miqdorMatn === "" || isNaN(miqdor) || miqdor < 0) {
    alert("Nomni kiriting va soni 0 dan kichik bo'lmasin!");
    return;
  }

  mahsulotlar[i].nomi = nomi;
  mahsulotlar[i].miqdor = miqdor;
  mahsulotlarniSaqla(mahsulotlar);
  tahrirIndex = -1;
  adminJadvalniChiz();
}

// "O'chirish" tugmasi: mahsulotni ro'yxatdan olib tashlaydi
function ochirish(i) {
  if (confirm("Mahsulot o'chirilsinmi?")) {
    mahsulotlar.splice(i, 1);
    mahsulotlarniSaqla(mahsulotlar);
    tahrirIndex = -1;
    adminJadvalniChiz();
  }
}


// ===== 8. Admin panel: foydalanuvchilarni boshqarish =====

// Akkauntlar jadvalini chizadi
function foydalanuvchilarniChiz() {
  var html = "";

  for (var i = 0; i < hisoblar.length; i++) {
    html += "<tr><td>" + xavfsiz(hisoblar[i].login) + "</td><td>" +
      (hisoblar[i].rol === "admin" ? "Administrator" : "Foydalanuvchi") + "</td><td>";

    // Asosiy admin akkauntini o'chirib bo'lmaydi
    if (hisoblar[i].login !== "admin") {
      html += '<button class="btn btn-kichik btn-qizil" onclick="foydalanuvchiOchirish(' + i + ')">O\'chirish</button>';
    }
    html += "</td></tr>";
  }

  document.getElementById("foydalanuvchilarJadval").innerHTML = html;
}

// Yangi foydalanuvchi (yoki admin) qo'shish
function foydalanuvchiQoshish() {
  var login = document.getElementById("yangiLogin").value.trim();
  var parol = document.getElementById("yangiParol").value;
  var rol = document.getElementById("yangiRol").value;
  var xabar = document.getElementById("foydXabar");

  if (login === "" || parol === "") {
    xabar.textContent = "Login va parolni kiriting!";
    return;
  }

  // Bir xil login ikki marta bo'lmasin
  for (var i = 0; i < hisoblar.length; i++) {
    if (hisoblar[i].login === login) {
      xabar.textContent = "Bunday login allaqachon mavjud!";
      return;
    }
  }

  hisoblar.push({ login: login, parol: parol, rol: rol });
  hisoblarniSaqla();

  document.getElementById("yangiLogin").value = "";
  document.getElementById("yangiParol").value = "";
  xabar.textContent = "Foydalanuvchi qo'shildi.";
  foydalanuvchilarniChiz();
}

// Foydalanuvchini o'chirish
function foydalanuvchiOchirish(i) {
  if (hisoblar[i].login === "admin") {
    alert("Asosiy admin o'chirilmaydi!");
    return;
  }
  if (confirm("Foydalanuvchi o'chirilsinmi?")) {
    hisoblar.splice(i, 1);
    hisoblarniSaqla();
    foydalanuvchilarniChiz();
  }
}
