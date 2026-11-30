document.addEventListener("DOMContentLoaded", function() {
  const didascalia = document.getElementById("didascalia");
  const dito = document.getElementById("cursore-dito");
  const btnAvvia = document.getElementById("btn-avvia");
  const btnStep = document.getElementById("btn-step");
  let passo = 0;
  let timer = null;

  function parla(testo) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(testo);
    u.lang = "it-IT";
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  }

  function mostraSchermo(wa) {
    document.getElementById("schermo-hs").setAttribute("visibility", wa ? "hidden" : "visible");
    document.getElementById("schermo-wa").setAttribute("visibility", wa ? "visible" : "hidden");
  }

  function eseguiPasso(n) {
    if (n === 0) {
      mostraSchermo(false);
      document.getElementById("anim-emoji").textContent = "🏠";
      document.getElementById("anim-nome").textContent = "Famiglia";
      dito.setAttribute("transform", "translate(0, 0)");
      didascalia.textContent = "1. Tocca GIÙ per cambiare contatto.";
    } else if (n === 1) {
      mostraSchermo(false);
      document.getElementById("anim-emoji").textContent = "🩺";
      document.getElementById("anim-nome").textContent = "Assistenza";
      dito.setAttribute("transform", "translate(0, -125)");
      didascalia.textContent = "2. Tocca CHIAMA per telefonare subito.";
    } else if (n === 2) {
      mostraSchermo(false);
      dito.setAttribute("transform", "translate(0, -85)");
      didascalia.textContent = "3. Oppure tocca APRI CHAT per WhatsApp.";
    } else if (n === 3) {
      mostraSchermo(true);
      document.getElementById("bolla-vocale").setAttribute("visibility", "hidden");
      document.getElementById("testo-vocale").setAttribute("visibility", "hidden");
      dito.setAttribute("transform", "translate(46, -82)");
      didascalia.textContent = "4. Su WhatsApp tocca il microfono verde per inviare un vocale.";
    } else if (n === 4) {
      mostraSchermo(true);
      document.getElementById("bolla-vocale").setAttribute("visibility", "visible");
      document.getElementById("testo-vocale").setAttribute("visibility", "visible");
      dito.setAttribute("transform", "translate(46, -16)");
      didascalia.textContent = "5. Tocca il tasto blu per ascoltare i vocali ricevuti.";
    } else {
      mostraSchermo(true);
      dito.setAttribute("transform", "translate(46, -148)");
      didascalia.textContent = "6. Tocca la casetta rossa in alto a destra per tornare a HandSmart.";
    }
    parla(didascalia.textContent);
  }

  function ferma() {
    if (timer) { clearInterval(timer); timer = null; }
    btnAvvia.textContent = "▶ AVVIA";
  }

  btnAvvia.addEventListener("click", function() {
    if (timer) { ferma(); return; }
    btnAvvia.textContent = "⏸ PAUSA";
    eseguiPasso(passo);
    timer = setInterval(function() {
      passo = (passo + 1) % 6;
      eseguiPasso(passo);
    }, 4500);
  });

  btnStep.addEventListener("click", function() {
    ferma();
    passo = (passo + 1) % 6;
    eseguiPasso(passo);
  });
});
