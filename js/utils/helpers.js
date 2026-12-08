export const nextId = (liste) => {
  const identifiants = liste.map(({ id }) => id);
  return Math.max(0, ...identifiants) + 1;
};

export const slugify = (texte) => {
  return texte.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
};

export const escapeHtml = (texte) => {
  return String(texte)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
};

export const formatPrix = (montant) => {
  const prixFormate = new Intl.NumberFormat("fr-FR").format(montant);
  return prixFormate + " FCFA";
};

export const toast = (message) => {
  const boite = document.querySelector("#toasts");
  const notification = document.createElement("div");

  notification.className = "toast";
  notification.textContent = message;
  boite.append(notification);

  setTimeout(() => {
    notification.remove();
  }, 3000);
};

export const afficherModele = (idModele, conteneur) => {
  const modele = document.querySelector("#" + idModele);
  const contenu = modele.content.cloneNode(true);
  conteneur.replaceChildren(contenu);
};
