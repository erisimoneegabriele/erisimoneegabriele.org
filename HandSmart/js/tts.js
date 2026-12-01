const VoceTTS = (function() {
  let abilitato = true;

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
    }
  }

  function parla(testo) {
    if (!abilitato || !("speechSynthesis" in window)) return;
    const frase = new SpeechSynthesisUtterance(testo);
    frase.lang = "it-IT";
    frase.rate = 0.95;
    window.speechSynthesis.speak(frase);
  }

  return { alterna: alterna, parla: parla };
})();
