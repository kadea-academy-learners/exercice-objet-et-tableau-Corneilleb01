// Crée un tableau `notes` contenant 5 nombres
// Écrire une fonction averageNote avec `notes` comme parametre qui effectue les opérations suivantes :
// - Calcule la moyenne des notes
// - retourne un message "Réussi" si la moyenne est >= 10, sinon "Échoué"

// Tableau de 5 notes
const notes = [12, 8, 15, 9, 10];

/**
 * Calcule la moyenne des notes et renvoie un message selon le résultat.
 * 
 * @param {number[]} notes - Tableau contenant des nombres (notes)
 * @returns {string} "Réussi" si la moyenne >= 10, sinon "Échoué"
 */
function averageNote(notes) {
  // Vérification que le paramètre est bien un tableau de nombres
  if (!Array.isArray(notes) || notes.some(note => typeof note !== "number")) {
    throw new Error("Le paramètre doit être un tableau de nombres.");
  }

  // Calcul de la somme des notes
  const somme = notes.reduce((total, note) => total + note, 0);

  // Calcul de la moyenne
  const moyenne = somme / notes.length;

  // Retourne le message selon la moyenne
  return moyenne >= 10 ? "Réussi" : "Échoué";
}

// Exemple d'utilisation
const resultat = averageNote(notes);
console.log("Résultat :", resultat);

// Export pour utilisation dans d'autres fichiers
module.exports = { averageNote };




