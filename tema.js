// ============================================================================
//  TEMA — "Archives" (arsiv fisleri) / "Dossier" (sari dosya) / "Ingénieur" (muhendis defteri)
//  Secim bu cihazda saklanir (localStorage "kasaTema"). Veriye dokunmaz.
//  <div class="temaSec"></div> olan her yere secim dugmeleri konur.
// ============================================================================
(function(){
  var TEMALAR = [["archives", "Archives"], ["dossier", "Dossier"], ["ingenieur", "Ingénieur"]];
  var t = "archives";
  try { t = localStorage.getItem("kasaTema") || "archives"; } catch(e){}
  if (!TEMALAR.some(function(x){ return x[0] === t; })) t = "archives";
  document.documentElement.setAttribute("data-tema", t);

  function ciz(){
    var su = document.documentElement.getAttribute("data-tema");
    document.querySelectorAll(".temaSec").forEach(function(el){
      el.innerHTML = '<span class="temaEtk">Thème</span>' + TEMALAR.map(function(x){
        return '<button type="button" data-t="' + x[0] + '" class="' + (x[0] === su ? "aktif" : "") + '">' + x[1] + '</button>';
      }).join("");
      el.querySelectorAll("button").forEach(function(b){ b.onclick = function(){ window.temaDegis(b.getAttribute("data-t")); }; });
    });
  }
  window.temaDegis = function(y){
    document.documentElement.setAttribute("data-tema", y);
    try { localStorage.setItem("kasaTema", y); } catch(e){}
    ciz();
    if (typeof window.temaDegisti === "function") window.temaDegisti(y);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ciz); else ciz();
})();
