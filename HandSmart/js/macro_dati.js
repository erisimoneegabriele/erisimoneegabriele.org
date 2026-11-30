async function scaricaMacro() {
  const esito = document.getElementById("esito-macro");
  esito.textContent = "⏳ Preparazione file in corso...";
  try {
    const risp = await fetch("HandySmart_Macro.txt?v=1");
    if (!risp.ok) throw new Error("File non trovato");
    const testo = await risp.text();
    const blob = new Blob(Array.of(testo), { type: "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "HandySmart_Web1_macro291126.mdr";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    esito.textContent = "✅ File scaricato! Ora apri MacroDroid (Passo 4).";
  } catch (e) {
    esito.textContent = "⚠️ Controlla che HandySmart_Macro.txt sia sul server.";
  }
}
