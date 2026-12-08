import { initialiserDonnees } from "./services/seed.js";
import { getSession, deconnecter } from "./services/auth.js";
import { renderNavbar } from "./ui/navbar.js";
import { afficherProduits } from "./ui/produitsView.js";
import { afficherCategories } from "./ui/categoriesView.js";
import { afficherUtilisateurs } from "./ui/usersView.js";
import { afficherConnexion, afficherInscription } from "./ui/authView.js";
import { toast } from "./utils/helpers.js";

// Cette liste relie chaque adresse à la fonction qui affiche la page.
const routes = {
  "#/produits": afficherProduits,
  "#/categories": afficherCategories,
  "#/utilisateurs": afficherUtilisateurs,
  "#/connexion": afficherConnexion,
  "#/inscription": afficherInscription,
};

const naviguer = () => {
  const session = getSession();
  let adresse = location.hash;

  if (!routes[adresse]) {
    adresse = "#/produits";
  }

  // Une personne déjà connectée retourne au catalogue.
  if (session && (adresse === "#/connexion" || adresse === "#/inscription")) {
    location.hash = "#/produits";
    return;
  }

  if (adresse === "#/utilisateurs" && (!session || session.role !== "admin")) {
    location.hash = "#/produits";
    return;
  }

  renderNavbar(session);
  const page = routes[adresse];
  page(document.querySelector("#app"), session);
};

// Le bouton est recréé quand la barre de navigation est affichée.
// On écoute donc les clics sur son élément parent.
document.querySelector("#compte-connecte").addEventListener("click", (event) => {
  if (event.target.id === "btn-deconnexion") {
    deconnecter();
    location.hash = "#/produits";
    naviguer();
    toast("Vous êtes déconnecté.");
  }
});

window.addEventListener("hashchange", naviguer);
initialiserDonnees();

if (!location.hash) {
  location.hash = "#/produits";
}

naviguer();
