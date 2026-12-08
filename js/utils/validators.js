const regleEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const regleMotDePasse = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

export const validerInscription = (donnees) => {
  const erreurs = {};

  if (donnees.prenom.trim().length < 2) {
    erreurs.prenom = "Le prénom doit avoir au moins 2 caractères.";
  }

  if (donnees.nom.trim().length < 2) {
    erreurs.nom = "Le nom doit avoir au moins 2 caractères.";
  }

  if (!regleEmail.test(donnees.email.trim())) {
    erreurs.email = "Adresse email invalide.";
  }

  if (!regleMotDePasse.test(donnees.motDePasse)) {
    erreurs.motDePasse = "8 caractères minimum, 1 majuscule et 1 chiffre.";
  }

  if (donnees.motDePasse !== donnees.confirmation) {
    erreurs.confirmation = "Les mots de passe ne correspondent pas.";
  }

  return erreurs;
};

export const validerProduit = (produit) => {
  const erreurs = {};

  if (produit.nom.trim().length < 2) {
    erreurs.nom = "Le nom doit avoir au moins 2 caractères.";
  }

  if (produit.categorie === "") {
    erreurs.categorie = "Choisissez une catégorie.";
  }

  if (!Number.isInteger(produit.prix) || produit.prix <= 0) {
    erreurs.prix = "Le prix doit être un nombre entier supérieur à 0.";
  }

  if (!Number.isInteger(produit.stock) || produit.stock < 0) {
    erreurs.stock = "Le stock doit être un nombre entier positif ou nul.";
  }

  if (!Number.isFinite(produit.note) || produit.note < 0 || produit.note > 5) {
    erreurs.note = "La note doit être entre 0 et 5.";
  }

  return erreurs;
};
