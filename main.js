// ============================================================================
//  RÉGLAGES DU SITE : à remplir (voir docs/lancement_boutiko.md)
//  Tant qu'une valeur est vide, le bouton renvoie vers WhatsApp ou affiche
//  un message au lieu d'un lien cassé.
// ============================================================================
const CONFIG = {
  // Numéro WhatsApp du support, format international sans « + » ni espaces.
  whatsapp: "22897813331",
  // Liens d'achat Chariow, un par formule.
  buy: {
    month: "https://gxitgslc.mychariow.market/prd_tkio23mp",
    quarter: "https://gxitgslc.mychariow.market/prd_yqyrri5o",
    year: "https://gxitgslc.mychariow.market/prd_3majay1g",
  },
};
// Le lien de téléchargement de l'APK est lu dans version.json (champ apk_url),
// le même fichier que l'application consulte pour proposer les mises à jour.
// ============================================================================

document.documentElement.classList.remove("no-js");

function waLink(text) {
  if (!CONFIG.whatsapp) return null;
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
}

// Liens WhatsApp
document.querySelectorAll(".js-whatsapp").forEach((a) => {
  const url = waLink(a.dataset.text || "Bonjour, j'ai une question sur Boutiko.");
  if (url) {
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
  } else {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      alert("Le support WhatsApp ouvre très bientôt.");
    });
  }
});

// Boutons d'achat : lien Chariow s'il est configuré, sinon section téléchargement
document.querySelectorAll(".js-buy").forEach((a) => {
  const url = CONFIG.buy[a.dataset.plan];
  if (url) {
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
  }
});

// Téléchargement : dernière version annoncée dans version.json
const dl = document.querySelectorAll(".js-download");
fetch("version.json", { cache: "no-store" })
  .then((r) => (r.ok ? r.json() : null))
  .then((v) => {
    if (!v || !v.apk_url) throw new Error("pas d'APK");
    dl.forEach((a) => {
      a.href = v.apk_url;
      a.setAttribute("download", "");
    });
    document.querySelectorAll(".js-version").forEach((s) => (s.textContent = `v${v.version}`));
    if (v.apk_size_mb) {
      document.querySelectorAll(".js-size").forEach(
        (s) => (s.textContent = `Android 7 ou plus récent · ${v.apk_size_mb} Mo`)
      );
    }
  })
  .catch(() => {
    dl.forEach((a) =>
      a.addEventListener("click", (e) => {
        if (a.getAttribute("href") !== "#") return;
        e.preventDefault();
        const wa = waLink("Bonjour, je veux télécharger Boutiko.");
        if (wa) window.open(wa, "_blank", "noopener");
        else alert(a.dataset.missing || "Téléchargement bientôt disponible.");
      })
    );
  });

// Année du pied de page
document.querySelectorAll(".js-year").forEach((s) => (s.textContent = new Date().getFullYear()));

// Barre de navigation : bordure après défilement
const nav = document.querySelector(".nav");
const sticky = document.querySelector(".sticky-cta");
const hero = document.querySelector(".hero");
const download = document.querySelector("#telecharger");
function onScroll() {
  const y = window.scrollY;
  nav && nav.classList.toggle("scrolled", y > 8);
  if (sticky && hero && download) {
    const pastHero = y > hero.offsetHeight * 0.7;
    const r = download.getBoundingClientRect();
    const atDownload = r.top < window.innerHeight && r.bottom > 0;
    sticky.classList.toggle("show", pastHero && !atDownload);
  }
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Apparition progressive des blocs
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
}
