// Crée une fonction whoIsAdmin qui affiche les noms des utilisateurs qui sont admin qui prends en paramètre un tableau d'objet d'utilisateurs .
// Chaque objet utilisateur a les propriétés suivantes :
// - nom (string)
// - age (number)
// - estAdmin (boolean)
// La fonction doit retourner un tableau contenant les noms des utilisateurs qui sont admin.

function whoIsAdmin(utilisateurs) {
    // On filtre pour ne garder que les utilisateurs dont estAdmin est true
    const admins = utilisateurs.filter(user => user.estAdmin);

    // On extrait uniquement leurs noms
    const nomsAdmins = admins.map(user => user.nom);

    return nomsAdmins;
}

// Exemple d’utilisation
const users = [
    { nom: "Alice", age: 25, estAdmin: true },
    { nom: "Bob", age: 30, estAdmin: false },
    { nom: "Charlie", age: 28, estAdmin: true },
    { nom: "Diane", age: 22, estAdmin: false }
];

console.log(whoIsAdmin(users)); 
// Résultat attendu : ["Alice", "Charlie"]

// Export si nécessaire
module.exports = { whoIsAdmin };


