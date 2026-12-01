document.addEventListener("DOMContentLoaded", function() {
  const badge = document.getElementById("badge-agg");
  if (badge) {
    badge.textContent = "Agg. 01/12 v7 - Caricato: " + new Date().toLocaleTimeString("it-IT");
  }
  const box = document.getElementById("lista-moduli");
  const esito = document.getElementById("esito-salva");
  const totale = 7;
  const fotoTemp = Array.of("", "", "", "", "", "", "");

  function prendi(arr, idx) {
    return Array.prototype.slice.call(arr, idx, idx + 1).pop();
  }

  function impostaFoto(idx, val) {
    fotoTemp.splice(idx, 1, val);
    const prev = document.getElementById("prev-" + idx);
    prev.innerHTML = val ? "<img src='" + val + "' class='anteprima'>" : "👤";
  }

  function ridimensiona(file, idx) {
    const lettore = new FileReader();
    lettore.onload = function(ev) {
      const img = new Image();
      img.onload = function() {
        const c = document.createElement("canvas");
        c.width = 160;
        c.height = 160;
        c.getContext("2d").drawImage(img, 0, 0, 160, 160);
        impostaFoto(idx, c.toDataURL("image/jpeg", 0.75));
      };
      img.src = ev.target.result;
    };
    lettore.readAsDataURL(file);
  }

  for (let i = 0; i < totale; i++) {
    const c = prendi(CONTATTI, i) || { nome: "", telefono: "", emoji: "👤", foto: "" };
    const sec = document.createElement("section");
    sec.className = "scheda";
    sec.innerHTML = "<h2>Contatto " + (i + 1) + "</h2>" +
      "<button type='button' class='btn-tel' data-i='" + i + "'>📱 Scegli dal telefono</button>" +
      "<input id='nome-" + i + "' class='campo' placeholder='Nome' value='" + c.nome + "'>" +
      "<input id='tel-" + i + "' class='campo' type='tel' placeholder='Numero cellulare' value='" + c.telefono + "'>" +
      "<div class='riga-foto'><div id='prev-" + i + "' class='anteprima'>" + (c.emoji || "👤") + "</div>" +
      "<label class='lbl-foto'>📷 Scegli Foto<input type='file' accept='image/*' data-f='" + i + "' hidden></label></div>";
    box.appendChild(sec);
    if (c.foto) impostaFoto(i, c.foto);
  }

  box.addEventListener("change", function(e) {
    const idx = e.target.getAttribute("data-f");
    if (idx !== null && e.target.files.length > 0) ridimensiona(e.target.files.item(0), Number(idx));
  });

  box.addEventListener("click", async function(e) {
    const idx = e.target.getAttribute("data-i");
    if (idx === null) return;
    if (!("contacts" in navigator)) {
      esito.textContent = "Rubrica telefono non supportata qui: scrivi nei campi.";
      return;
    }
    try {
      const scelti = await navigator.contacts.select(Array.of("name", "tel"), { multiple: false });
      if (scelti.length > 0) {
        const p = prendi(scelti, 0);
        if (p.name && p.name.length > 0) document.getElementById("nome-" + idx).value = prendi(p.name, 0);
        if (p.tel && p.tel.length > 0) document.getElementById("tel-" + idx).value = prendi(p.tel, 0);
      }
    } catch (err) {}
  });

  document.getElementById("btn-salva").addEventListener("click", function() {
    const nuova = Array.of();
    for (let i = 0; i < totale; i++) {
      const n = document.getElementById("nome-" + i).value.trim();
      const t = document.getElementById("tel-" + i).value.trim();
      if (n && t) nuova.push({ nome: n, telefono: t, emoji: "👤", foto: prendi(fotoTemp, i) });
    }
    if (nuova.length === 0) { esito.textContent = "Inserisci almeno un contatto!"; return; }
    localStorage.setItem("handsmart_rubrica", JSON.stringify(nuova));
    esito.textContent = "✅ Rubrica salvata! Torna a HandSmart con 🏠";
  });
});
