const CONTATTI_BASE = Array.of(
  { nome: "Famiglia", telefono: "393330000001", emoji: "🏠", foto: "" },
  { nome: "Assistenza", telefono: "393330000002", emoji: "🩺", foto: "" },
  { nome: "Simone Soria", telefono: "393338954485", emoji: "👨‍💻", foto: "" },
  { nome: "Amico", telefono: "393330000004", emoji: "😊", foto: "" }
);

function caricaRubrica() {
  try {
    const salvati = localStorage.getItem("handsmart_rubrica");
    if (salvati) {
      const lista = JSON.parse(salvati);
      if (Array.isArray(lista) && lista.length > 0) return lista;
    }
  } catch (e) {}
  return CONTATTI_BASE;
}

const CONTATTI = caricaRubrica();
