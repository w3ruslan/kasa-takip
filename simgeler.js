// ============================================================================
//  SIMGELER — Caisse / Prêts / Loyers ortak simge kitapligi
//  ik("banka")          -> satir ici SVG (yazi rengini alir)
//  ikRozet("banka", r)  -> renkli kare rozet icinde simge
//  <x data-ik="banka">  -> sayfa acilinca simge basina eklenir
// ============================================================================
const SIMGE = {
  // kasa / para
  kasa:      '<rect x="3" y="4" width="18" height="15" rx="2"/><circle cx="11" cy="11.5" r="3.2"/><path d="M11 8.3v1.2M11 13.5v1.2M7.8 11.5H9M13 11.5h1.2M18 9v5M6.5 19v2M17.5 19v2"/>',
  banka:     '<path d="M3 21h18M5 17.5h14M6 17.5v-6M10 17.5v-6M14 17.5v-6M18 17.5v-6M4 11.5h16L12 6z"/>',
  bankaGir:  '<path d="M3 21h18M5 17.5h14M6 17.5v-5M10 17.5v-5M14 17.5v-5M18 17.5v-5M4 12.5h16L12 8.5z"/><path d="M12 1.5v5M9.8 4.5 12 6.7l2.2-2.2"/>',
  bankaCik:  '<path d="M3 21h18M5 17.5h14M6 17.5v-5M10 17.5v-5M14 17.5v-5M18 17.5v-5M4 12.5h16L12 8.5z"/><path d="M12 6.7v-5M9.8 3.7 12 1.5l2.2 2.2"/>',
  nal:       '<path d="M5.4 21.5C3.7 17.5 3 14.3 3 11a9 9 0 0 1 18 0c0 3.3-.7 6.5-2.4 10.5h-3.5c1.5-3.9 2.1-6.9 2.1-10a5.2 5.2 0 0 0-10.4 0c0 3.1.6 6.1 2.1 10z"/><g fill="currentColor" stroke="none"><circle cx="5.4" cy="15.6" r=".85"/><circle cx="4.9" cy="10.6" r=".85"/><circle cx="7" cy="5.9" r=".85"/><circle cx="17" cy="5.9" r=".85"/><circle cx="19.1" cy="10.6" r=".85"/><circle cx="18.6" cy="15.6" r=".85"/></g>',
  transfer:  '<path d="M16 3l4 4-4 4M20 7H4M8 21l-4-4 4-4M4 17h16"/>',
  gecmis:    '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3.5 2"/>',
  grafik:    '<path d="M22 7l-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
  liste:     '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01"/>',
  cuzdan:    '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  terazi:    '<path d="M12 3v17M7.5 20.5h9M4.5 7h15M12 3 10.5 7M12 3l1.5 4M4.5 7 2 13a2.6 2.6 0 0 0 5 0zM19.5 7 17 13a2.6 2.6 0 0 0 5 0z"/>',
  takvim:    '<rect x="3" y="4.5" width="18" height="17" rx="2"/><path d="M16 2.5v4M8 2.5v4M3 10h18"/>',
  takvimArti:'<rect x="3" y="4.5" width="18" height="17" rx="2"/><path d="M16 2.5v4M8 2.5v4M3 10h18M12 13v5.5M9.2 15.8h5.6"/>',
  banknot:   '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 12h.01M18 12h.01"/>',
  bozuk:     '<circle cx="8" cy="8" r="6"/><path d="M18.1 10.4a6 6 0 1 1-7.7 7.7M7 6h1v4M16.7 13.9l.7.7-2.8 2.8"/>',
  kalem:     '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  sigma:     '<path d="M18 7V4H6l6 8-6 8h12v-3"/>',
  // eylemler
  arti:      '<path d="M12 5v14M5 12h14"/>',
  yukari:    '<path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/>',
  asagi:     '<path d="M12 5v14M5.5 12.5 12 19l6.5-6.5"/>',
  tamam:     '<path d="M20 6 9 17l-5-5"/>',
  excel:     '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8M11 11v8"/>',
  indir:     '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  yukle:     '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  senkron:   '<path d="M21 12a9 9 0 0 1-15 6.7L3 16M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5M3 21v-5h5"/>',
  anahtar:   '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.8-9.8M17 6l3 3M14.5 8.5l2 2"/>',
  cop:       '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"/>',
  kaydet:    '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
  kapat:     '<path d="M18 6 6 18M6 6l12 12"/>',
  // pret / loyer
  pret:      '<path d="M7 17 17 7M8 7h9v9"/>',
  fatura:    '<path d="M5 2v20l2.3-1.5L9.7 22l2.3-1.5 2.3 1.5 2.4-1.5L19 22V2l-2.3 1.5L14.3 2 12 3.5 9.7 2 7.3 3.5z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  geri:      '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  el:        '<path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17"/><path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 16 6 6"/><circle cx="16" cy="9" r="2.9"/><circle cx="6" cy="5" r="3"/>',
  ev:        '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v12h14V9"/><path d="M10 21v-6h4v6"/>',
  bina:      '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
  kisi:      '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  uyari:     '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  belge:     '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
  izgara:    '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  imza:      '<path d="M3 17c3-3 4-9 6-9s-1 9 1 9 3-4 4.5-4 .5 3 2 3 2-1 3.5-2"/><path d="M3 21h18"/>',
};

function ik(ad, sinif){
  const g = SIMGE[ad]; if (!g) return "";
  return `<svg class="ik${sinif ? " " + sinif : ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${g}</svg>`;
}
// renk: yazi/simge rengi, zemin: rozet zemini
function ikRozet(ad, renk, zemin, sinif){
  return `<span class="ikr${sinif ? " " + sinif : ""}" style="color:${renk};background:${zemin}">${ik(ad)}</span>`;
}

(function(){
  const st = document.createElement("style");
  st.textContent = `
.ik{width:1.15em;height:1.15em;flex:none;vertical-align:-.2em}
[data-ik]>.ik:first-child{margin-right:.4em}
.ikr{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:10px;flex:none}
.ikr .ik{width:19px;height:19px;vertical-align:0;margin:0!important}
.ikr.k{width:24px;height:24px;border-radius:7px}
.ikr.k .ik{width:14px;height:14px}
.ikr.b{width:46px;height:46px;border-radius:14px}
.ikr.b .ik{width:26px;height:26px}
.sekmeler a{display:inline-flex;align-items:center}
.sekmeler a .ik{width:18px;height:18px}
.araclar button .ik{width:15px;height:15px;margin-right:.3em;vertical-align:-.22em}
h2[data-ik] .ik,.etk[data-ik] .ik{width:15px;height:15px;vertical-align:-.25em}
`;
  document.head.appendChild(st);
  for (const el of document.querySelectorAll("[data-ik]")) el.insertAdjacentHTML("afterbegin", ik(el.dataset.ik));
})();
