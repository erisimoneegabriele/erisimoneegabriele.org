document.addEventListener("DOMContentLoaded", function() {
  let indice = 0;
  const sl = String.fromCharCode(47);
  const doppiaBarra = sl + sl;
  const rxNonCifre = new RegExp("\\D", "g");

  const defaultContatti = Array.of(
    { nome: "Famiglia", telefono: "393330000001", emoji: "🏠", foto: "" },
    { nome: "Assistenza", telefono: "393330000002", emoji: "🩺", foto: "" },
    { nome: "Simone Soria", telefono: "393338954485", emoji: "👨💻", foto: "" }
  );

  let lista = defaultContatti;
  try {
    const salvati = JSON.parse(localStorage.getItem("handsmart_rubrica") || "null");
    if (Array.isArray(salvati) && salvati.length > 0) lista = salvati;
  } catch (e) {}

  const elNome = document.getElementById("nome-contatto");
  const elAvatar = document.getElementById("avatar-box");
  const elStato = document.getElementById("stato-azione");
  const btnTts = document.getElementById("btn-tts");

  function prendiContatto(pos) {
    return Array.prototype.slice.call(lista, pos, pos + 1).pop();
  }

  function aggiornaScheda(leggi) {
    if (!lista || lista.length === 0) {
      elNome.textContent = "Rubrica vuota";
      return;
    }
    const c = prendiContatto(indice);
    elNome.textContent = c.nome;
    if (c.foto) {
      elAvatar.innerHTML = "<img src='" + c.foto + "' alt='' class='foto-contatto'>";
    } else {
      elAvatar.textContent = c.emoji || "👤";
    }
    elStato.textContent = "Pronto";
    if (leggi && typeof VoceTTS !== "undefined") VoceTTS.parla(c.nome);
  }

  function pulisciNumero(num) {
    let n = String(num).replace(rxNonCifre, "");
    if (n.length === 10 && n.charAt(0) === "3") n = "39" + n;
    return n;
  }

  document.getElementById("btn-autore").addEventListener("click", function(e) {
    e.preventDefault();
    window.open("https:" + doppiaBarra + "wa.me" + sl + "393338954485", "_blank");
  });

  btnTts.addEventListener("click", function() {
    if (typeof VoceTTS !== "undefined") VoceTTS.alterna(btnTts);
  });

  document.getElementById("btn-su").addEventListener("click", function() {
    if (lista.length === 0) return;
    indice = (indice - 1 + lista.length) % lista.length;
    aggiornaScheda(true);
  });

  document.getElementById("btn-giu").addEventListener("click", function() {
    if (lista.length === 0) return;
    indice = (indice + 1) % lista.length;
    aggiornaScheda(true);
  });

  document.getElementById("btn-chiama").addEventListener("click", function() {
    if (lista.length === 0) return;
    const c = prendiContatto(indice);
    const num = pulisciNumero(c.telefono);
    elStato.textContent = "Chiamata...";
    if (typeof VoceTTS !== "undefined") VoceTTS.parla("Chiamo " + c.nome);
    setTimeout(function() { window.location.href = "tel:+" + num; }, 1200);
  });

  document.getElementById("btn-vocale").addEventListener("click", function() {
    if (lista.length === 0) return;
    const c = prendiContatto(indice);
    const num = pulisciNumero(c.telefono);
    elStato.textContent = "Apro chat...";
    if (typeof VoceTTS !== "undefined") VoceTTS.parla("Apro chat con " + c.nome);
    setTimeout(function() {
      window.location.href = "https:" + doppiaBarra + "wa.me" + sl + num;
    }, 900);
  });

  aggiornaScheda(false);
});
