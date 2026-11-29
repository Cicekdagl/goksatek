/* =========================================================
   GÖKSA TEK – Site betikleri (vanilla JS)
   ========================================================= */

/* ---------------------------------------------------------
   PROJELER – Kartları buradan düzenleyin.
   kategori : "kamu"  -> Kamu / MSB filtresinde görünür
              "ozel"  -> Özel Sektör filtresinde görünür
   gorsel   : assets/img/projeler/ klasörüne fotoğrafınızı koyup
              yolunu yazın (ör. "assets/img/projeler/kisla.jpg")
   Yeni proje eklemek için bir bloğu kopyalayıp listeye ekleyin.
   --------------------------------------------------------- */
const PROJELER = [
  {
    kategori: "kamu",
    baslik: "Askerî Kışla Binaları Elektrik Tesisatı Yenileme",
    konum: "Ankara · MSB",
    aciklama: "Yatakhane ve idari binalarda kuvvetli-zayıf akım tesisatının, dağıtım panolarının ve aydınlatma sisteminin komple yenilenmesi.",
    etiketler: ["Kuvvetli Akım", "Pano Revizyonu", "LED Aydınlatma"],
    gorsel: "assets/img/projeler/proje-1.svg"
  },
  {
    kategori: "kamu",
    baslik: "Garnizon Yerleşkesi Bakım-Onarım İşleri",
    konum: "İç Anadolu · MSB",
    aciklama: "Çatı ve cephe yenileme, ıslak hacim rehabilitasyonu, ince işler ve mekanik tesisat onarımlarını kapsayan kapsamlı bakım-onarım.",
    etiketler: ["Bakım-Onarım", "Çatı & Cephe", "İnce İşler"],
    gorsel: "assets/img/projeler/proje-2.svg"
  },
  {
    kategori: "kamu",
    baslik: "Kamu Hizmet Binası OG/AG Enerji Altyapısı",
    konum: "Ankara · Kamu Kurumu",
    aciklama: "Trafo bağlantısı, enerji nakil hattı, kompanzasyon ve jeneratör entegrasyonu ile kesintisiz enerji altyapısının kurulması.",
    etiketler: ["OG/AG", "Trafo", "Jeneratör"],
    gorsel: "assets/img/projeler/proje-3.svg"
  },
  {
    kategori: "ozel",
    baslik: "Ticari Plaza Anahtar Teslim Elektrik Taahhüdü",
    konum: "Ankara · Özel Sektör",
    aciklama: "Projelendirmeden kabule kadar; kuvvetli-zayıf akım, yangın algılama, CCTV ve data altyapısının anahtar teslim uygulanması.",
    etiketler: ["Anahtar Teslim", "Zayıf Akım", "Yangın Algılama"],
    gorsel: "assets/img/projeler/proje-4.svg"
  },
  {
    kategori: "ozel",
    baslik: "Sanayi Tesisi Aydınlatma ve Kompanzasyon Sistemi",
    konum: "Ankara OSB · Özel Sektör",
    aciklama: "Üretim holünde enerji verimli yüksek tavan aydınlatma, kompanzasyon panosu ve topraklama sisteminin kurulumu.",
    etiketler: ["Endüstriyel", "Kompanzasyon", "Topraklama"],
    gorsel: "assets/img/projeler/proje-5.svg"
  },
  {
    kategori: "ozel",
    baslik: "Konut Projesi Kaba ve İnce İnşaat İşleri",
    konum: "Ankara · Özel Sektör",
    aciklama: "Betonarme karkas imalatı, duvar, sıva, yalıtım ve ince işler ile elektrik tesisatının birlikte yürütüldüğü konut uygulaması.",
    etiketler: ["Betonarme", "İnce İşler", "Elektrik Tesisatı"],
    gorsel: "assets/img/projeler/proje-6.svg"
  }
];

/* --------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  // Yıl
  const y = $("#year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- Navbar: kaydırınca arka plan ---------- */
  const navbar = $("#navbar");
  const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobil menü ---------- */
  const menuBtn = $("#menuBtn");
  const mobileMenu = $("#mobileMenu");
  const menuIcon = $("#menuIcon");
  const setMenu = (open) => {
    mobileMenu.classList.toggle("hidden", !open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
    menuIcon.setAttribute("d", open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16");
    if (open) navbar.classList.add("scrolled"); else onScroll();
  };
  menuBtn.addEventListener("click", () => setMenu(mobileMenu.classList.contains("hidden")));
  $$("#mobileMenu a[href^='#']").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* ---------- Aktif menü bağlantısı ---------- */
  const sections = $$("main section[id]");
  const links = $$(".nav-link, .m-link");
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));

  /* ---------- Projeleri oluştur ---------- */
  const grid = $("#projectGrid");
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  grid.innerHTML = PROJELER.map((p) => `
    <article class="project-card" data-kategori="${esc(p.kategori)}">
      <div class="project-media">
        <img src="${esc(p.gorsel)}" alt="${esc(p.baslik)}" loading="lazy" />
        <span class="project-badge ${p.kategori === "kamu" ? "badge-kamu" : "badge-ozel"}">${p.kategori === "kamu" ? "Kamu / MSB" : "Özel Sektör"}</span>
      </div>
      <div class="project-body">
        <div class="project-meta">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>
          ${esc(p.konum)}
        </div>
        <h3>${esc(p.baslik)}</h3>
        <p>${esc(p.aciklama)}</p>
        <div class="project-tags">${(p.etiketler || []).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      </div>
    </article>`).join("");

  /* ---------- Filtre ---------- */
  const filterBtns = $$(".filter-btn");
  filterBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
      });
      $$(".project-card", grid).forEach((card) => {
        const show = f === "tumu" || card.dataset.kategori === f;
        card.classList.toggle("is-hidden", !show);
        card.classList.remove("fade-in");
        if (show) { void card.offsetWidth; card.classList.add("fade-in"); }
      });
    })
  );

  /* ---------- Görünür olunca animasyon ---------- */
  const revealEls = $$(".reveal, .project-card");
  revealEls.forEach((el) => el.classList.add("reveal"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      }),
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Sabit butonlar: bölüm seçici ---------- */
  const floatBtns = $$("[data-float]");
  const closeFloats = (except) => floatBtns.forEach((b) => {
    if (b === except) return;
    b.setAttribute("aria-expanded", "false");
    document.getElementById(b.dataset.float).hidden = true;
  });
  floatBtns.forEach((btn) => btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const menu = document.getElementById(btn.dataset.float);
    const open = menu.hidden;
    closeFloats(btn);
    menu.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
  }));
  document.addEventListener("click", (e) => { if (!e.target.closest(".float-wrap")) closeFloats(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeFloats(); });

  /* ---------- İletişim formu (Formspree AJAX) ---------- */
  const form = $("#contactForm");
  const statusBox = $("#formStatus");
  const submitBtn = $("#submitBtn");
  const btnText = $(".btn-text", submitBtn);
  const spinner = $(".spinner", submitBtn);

  const showStatus = (type, msg) => {
    statusBox.className = "mt-5 rounded-lg px-4 py-3 text-sm font-medium " + (type === "ok" ? "status-ok" : "status-err");
    statusBox.textContent = msg;
  };
  const setLoading = (on) => {
    submitBtn.disabled = on;
    spinner.classList.toggle("hidden", !on);
    btnText.textContent = on ? "Gönderiliyor..." : "Gönder";
  };

  $$(".form-input", form).forEach((el) => el.addEventListener("input", () => el.classList.remove("invalid")));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Basit doğrulama
    let firstInvalid = null;
    $$("[required]", form).forEach((el) => {
      const ok = el.type === "checkbox" ? el.checked : el.value.trim() !== "" && el.checkValidity();
      if (el.classList.contains("form-input")) el.classList.toggle("invalid", !ok);
      if (!ok && !firstInvalid) firstInvalid = el;
    });
    if (firstInvalid) {
      const kvkk = firstInvalid.id === "kvkk";
      showStatus("err", kvkk
        ? "Lütfen KVKK onay kutusunu işaretleyin."
        : "Lütfen zorunlu alanları eksiksiz ve doğru biçimde doldurun.");
      firstInvalid.focus();
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });
      if (res.ok) {
        form.reset();
        showStatus("ok", "Teşekkürler! Mesajınız başarıyla iletildi. En kısa sürede sizinle iletişime geçeceğiz.");
      } else {
        const data = await res.json().catch(() => ({}));
        const detay = data && data.errors ? " (" + data.errors.map((x) => x.message).join(", ") + ")" : "";
        showStatus("err", "Mesajınız gönderilemedi" + detay + ". Lütfen tekrar deneyin veya bizi arayın: İnşaat +90 533 365 05 40 · Elektrik +90 533 712 93 08.");
      }
    } catch (err) {
      showStatus("err", "Bağlantı hatası oluştu. İnternet bağlantınızı kontrol edip tekrar deneyin ya da e-posta gönderin: goksatekinsaat@gmail.com (İnşaat) · goksa.elektrik@hotmail.com (Elektrik).");
    } finally {
      setLoading(false);
    }
  });
});
