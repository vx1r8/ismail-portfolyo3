// İsmail Hakkı Özlük - Dönem İçi Proje JS (Kısa & Temiz)
const PROJELER = {
  platinum: {
    baslik: "Platinum Launcher Arayüzü (WPF)", kategori: "WPF", yil: "2026",
    teknoloji: "C#, WPF, XAML", gorsel: "img/platinum.gif",
    ozet: "Minecraft launcher için C# ve WPF ile yaptığım koyu temalı arayüz. Sadece tasarım ve geçiş animasyonları yapıldı.",
    amac: "Klasik Windows penceresi yerine daha sade ve animasyonlu bir launcher menüsü denemek.",
    cozum: "Özel buton stilleri, sade menü yerleşimi ve ekran geçiş animasyonları kullandım."
  },
  odev1: {
    baslik: "Kişisel Web Sitesi (Ödev 1)", kategori: "Web", yil: "2026",
    teknoloji: "HTML, CSS", gorsel: "img/sitetasarim.gif",
    ozet: "İlk ödevde hazırladığım 3 sayfalık koyu temalı ve macOS pencere görünümlü kişisel web sitesi.",
    amac: "HTML ve CSS ile sade ve düzenli bir ilk site oluşturmak.",
    cozum: "Üstte 3 noktalı pencere çubuğu, koyu lacivert arka plan ve mavi vurgu rengi ile temel düzeni kurdum."
  },
  odev2: {
    baslik: "Logo ve Wireframe (Ödev 2)", kategori: "Tasarım", yil: "2026",
    teknoloji: "SVG, CSS, JS", gorsel: "wireframes/01_anasayfa_wireframe.svg",
    ozet: "Ödev 1'deki siteye İHÖ logosu, renk paleti, 5 SVG ekran taslağı ve telefon uyumu eklediğim çalışma.",
    amac: "Kodlamadan önce ekran yerleşimlerini çizmek ve siteyi mobilde düzgün açılır hale getirmek.",
    cozum: "5 HTML sayfası, SVG logolar, wireframe'ler ve temel JS etkileşimleri ekledim."
  }
};

const $ = (id) => document.getElementById(id);
let sonTetik = null, bildirimTimer;

function bildirim(metin) {
  const k = $("bildirim");
  if (!k) return;
  k.textContent = metin;
  k.classList.add("goster");
  clearTimeout(bildirimTimer);
  bildirimTimer = setTimeout(() => k.classList.remove("goster"), 2300);
}

// Mobil menü
function menuAc() {
  const menu = $("anaMenu"), btn = document.querySelector(".menu-btn");
  if (!menu) return;
  const acik = menu.classList.toggle("acik");
  if (btn) btn.setAttribute("aria-expanded", String(acik));
}

// Açık / koyu tema
function temaUygula(tema) {
  document.documentElement.setAttribute("data-theme", tema);
  const btn = $("temaBtn");
  if (btn) {
    btn.textContent = tema === "light" ? "Koyu" : "Açık";
    btn.setAttribute("aria-pressed", String(tema === "light"));
  }
}
function temaDegistir() {
  const yeni = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  temaUygula(yeni);
  try { localStorage.setItem("ismail-tema", yeni); } catch {}
}

// Proje kategori filtresi
function filtrele(kategori, buton) {
  document.querySelectorAll(".filtre-btn").forEach((b) => {
    b.classList.toggle("aktif", b === buton);
    b.setAttribute("aria-pressed", String(b === buton));
  });
  document.querySelectorAll(".proje-kart").forEach((k) => {
    k.style.display = kategori === "hepsi" || k.dataset.kategori === kategori ? "flex" : "none";
  });
}

// Proje detay penceresi
function detayAc(key, tetik) {
  const p = PROJELER[key], m = $("projeModal");
  if (!p || !m) return;
  sonTetik = tetik;
  $("modalBaslik").textContent = p.baslik;
  $("modalGorsel").src = p.gorsel;
  $("modalGorsel").alt = p.baslik;
  $("modalKategori").textContent = p.kategori;
  $("modalYil").textContent = p.yil;
  $("modalTeknoloji").textContent = p.teknoloji;
  $("modalOzet").textContent = p.ozet;
  $("modalAmac").textContent = p.amac;
  $("modalCozum").textContent = p.cozum;
  m.classList.add("acik");
  document.body.style.overflow = "hidden";
  $("modalKapat")?.focus();
}
function detayKapat() {
  const m = $("projeModal");
  if (!m?.classList.contains("acik")) return;
  m.classList.remove("acik");
  document.body.style.overflow = "";
  sonTetik?.focus();
}

// E-posta kopyalama
function mailKopyala(adres) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(adres).then(() => bildirim("Kopyalandı: " + adres));
  } else {
    bildirim(adres);
  }
}

// İletişim formu doğrulama
function formKontrol() {
  const ad = $("ad").value.trim(), email = $("email").value.trim(), mesaj = $("mesaj").value.trim(), kutu = $("formMesaj");
  if (!ad) return (kutu.className = "form-mesaj hata", kutu.textContent = "Lütfen ad soyad yazın.", false);
  if (!email.includes("@") || !email.includes(".")) return (kutu.className = "form-mesaj hata", kutu.textContent = "Geçerli bir e-posta girin.", false);
  if (mesaj.length < 10) return (kutu.className = "form-mesaj hata", kutu.textContent = "Mesaj en az 10 karakter olmalı.", false);
  kutu.className = "form-mesaj basarili";
  kutu.textContent = `Teşekkürler ${ad}, mesajınız alındı.`;
  $("iletisimForm").reset();
  return false;
}

// Başlatıcılar: tema, ESC, okuma çubuğu, kaydırma animasyonları
document.addEventListener("DOMContentLoaded", () => {
  try { temaUygula(localStorage.getItem("ismail-tema") === "light" ? "light" : "dark"); } catch {}

  const bar = document.createElement("div");
  bar.className = "okuma-cubugu";
  document.querySelector(".pencere-ust")?.appendChild(bar);
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = h > 0 ? Math.min(100, (window.scrollY / h) * 100) + "%" : "0%";
  }, { passive: true });

  $("projeModal")?.addEventListener("click", (e) => { if (e.target.id === "projeModal") detayKapat(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { detayKapat(); $("anaMenu")?.classList.remove("acik"); }
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      if (e.target.dataset.seviye) e.target.style.width = e.target.dataset.seviye + "%";
      else e.target.classList.add("gorundu");
      io.unobserve(e.target);
    }), { threshold: 0.12 });
    document.querySelectorAll(".gorun, .cubuk-dolu").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll(".gorun").forEach((el) => el.classList.add("gorundu"));
    document.querySelectorAll(".cubuk-dolu").forEach((el) => el.style.width = el.dataset.seviye + "%");
  }
});
