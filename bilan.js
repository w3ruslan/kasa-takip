// ============================================================================
//  BILAN — ortak pencere: Imprimer / Détail des mouvements / Fermer
//  Sayfa kendi bilan HTML'ini bilanGoster(html) ile verir. Veriye dokunmaz.
// ============================================================================
(function(){
  var perde, kagit, kutu;
  function kur(){
    if (perde) return;
    perde = document.createElement("div");
    perde.className = "bilanPerde"; perde.id = "bilanPerde";
    perde.innerHTML =
      '<div class="bilanAraclar">' +
        '<button type="button" class="ana" id="bilanYazdir">Imprimer</button>' +
        '<label><input type="checkbox" id="bilanAyrinti" checked> Détail des mouvements</label>' +
        '<button type="button" id="bilanKapat">Fermer</button>' +
      '</div><div class="bilanKagit" id="bilanKagit"></div>';
    document.body.appendChild(perde);
    kagit = document.getElementById("bilanKagit");
    kutu = document.getElementById("bilanAyrinti");
    document.getElementById("bilanYazdir").onclick = function(){ window.print(); };
    document.getElementById("bilanKapat").onclick = window.bilanKapat;
    kutu.onchange = function(){ kagit.classList.toggle("ayrintiYok", !kutu.checked); };
    perde.addEventListener("click", function(e){ if (e.target === perde) window.bilanKapat(); });
    document.addEventListener("keydown", function(e){ if (e.key === "Escape" && perde.classList.contains("acik")) window.bilanKapat(); });
  }
  window.bilanGoster = function(html){
    kur();
    kagit.innerHTML = html;
    kagit.classList.toggle("ayrintiYok", !kutu.checked);
    perde.classList.add("acik");
    document.body.classList.add("bilanAcik");
    perde.scrollTop = 0;
  };
  window.bilanKapat = function(){
    if (!perde) return;
    perde.classList.remove("acik");
    document.body.classList.remove("bilanAcik");
  };
  window.bilanBugun = function(){ return new Date().toLocaleDateString("fr-FR", { day:"numeric", month:"long", year:"numeric" }); };
})();
