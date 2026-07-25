// Kenn Kikwanza — portfolio one-page
// Comportements : header sticky au scroll, année du footer.
// Aucune dépendance externe.

(function () {
  "use strict";

  // Affiche le mini-header sticky après avoir dépassé le hero.
  var header = document.getElementById("siteHeader");
  var hero = document.getElementById("top");

  if (header && hero) {
    var toggleHeader = function () {
      var heroBottom = hero.getBoundingClientRect().bottom;
      header.classList.toggle("is-visible", heroBottom < 0);
    };

    window.addEventListener("scroll", toggleHeader, { passive: true });
    toggleHeader();
  }

  // Année courante dans le footer.
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Dashboard : chargé uniquement au clic, pas affiché par défaut.
  var revealBtn = document.getElementById("dashboardRevealBtn");
  var cover = document.getElementById("dashboardCover");
  var viewport = document.getElementById("dashboardViewport");

  if (revealBtn && cover && viewport) {
    revealBtn.addEventListener("click", function () {
      var iframe = document.createElement("iframe");
      iframe.src = "dashboard.html";
      iframe.title = "Démo interactive du dashboard Congo Top Moderne";
      cover.replaceWith(iframe);
    });
  }
})();
