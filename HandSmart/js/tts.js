const VoceTTS = (function() {
  let abilitato = true;
  let avviato = false;

  function alterna(bottone) {
    abilitato = !abilitato;
    if (abilitato) {
      bottone.textContent = "🔊 Voce";
      bottone.classList.add("attivo");
      bottone.setAttribute("aria-pressed", "true");
      parla("Lettura vocale attivata");
    } else {
      bottone.textContent = "🔇 Voce";
      bottone.classList.remove("attivo");
      bottone.setAttribute("aria-pressed", "false");
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }
  }

  function parla(testo) {
    if (!abilitato || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const frase = new SpeechSynthesisUtterance(testo);
    frase.lang = "it-IT";
    frase.rate = 0.95;
    window.speechSynthesis.speak(frase);
  }

  document.addEventListener("pointerdown", function() {
    if (avviato || !abilitato) return;
    avviato = true;
    const nome = document.getElementById("nome-contatto");
    const msg = nome ? "Benvenuto in HandSmart. Contatto: " + nome.textContent : "Benvenuto in HandSmart";
    parla(msg);
  }, { once: true });

  return { alterna: alterna, parla: parla };
})();
