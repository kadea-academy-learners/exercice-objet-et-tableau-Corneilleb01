// 1. Crée un tableau nommé `baseDeDonnees` qui contiendra des objets représentant des utilisateurs.
//    Chaque utilisateur doit avoir les propriétés suivantes :
//    - id: number (identifiant unique)
//    - nom: string
//    - email: string
//    - password: string
//    - estConnecte: boolean (indique si l'utilisateur est connecté)
//    - estBloque: boolean (indique si l'utilisateur est bloqué)

// 2. Écris une fonction `signUp(nom, email, password, confirmPassword)` qui :
//    - Vérifie si l'email existe déjà dans `baseDeDonnees`. Si oui, retourne un message d'erreur.
//    - Vérifie si `password` et `confirmPassword` sont identiques. Si non, retourne un message d'erreur.
//    - Sinon, ajoute le nouvel utilisateur à `baseDeDonnees` (avec un id unique, estConnecte à false, estBloque à false) et retourne l'objet utilisateur créé.

// 3. Écris une fonction `login(email, password)` qui :
//    - Recherche l'utilisateur correspondant à l'email dans `baseDeDonnees`.
//    - Si l'utilisateur n'existe pas ou si le mot de passe est incorrect, retourne un message d'erreur.
//    - Si l'utilisateur est bloqué (`estBloque` à true), retourne un message d'erreur spécifique.
//    - Sinon, met à jour `estConnecte` à true pour cet utilisateur et retourne l'objet utilisateur connecté.

// 1. Création du tableau de base de données
const baseDeDonnees = [];

// Fonction pour générer un ID unique simple
let idCounter = 1;

// 2. Fonction d'inscription
function signUp(nom, email, password, confirmPassword) {
    // Vérifier si l'email existe déjà
    const existe = baseDeDonnees.some(user => user.email === email);
    if (existe) {
        return "Erreur: cet email existe déjà";
    }

    // Vérifier la correspondance des mots de passe
    if (password !== confirmPassword) {
        return "Erreur: les mots de passe ne correspondent pas";
    }

    // Création du nouvel utilisateur
    const nouvelUtilisateur = {
        id: idCounter++,
        nom: nom,
        email: email,
        password: password,
        estConnecte: false,
        estBloque: false
    };

    // Ajout à la base de données
    baseDeDonnees.push(nouvelUtilisateur);

    return nouvelUtilisateur;
}

// 3. Fonction de connexion
function login(email, password) {
    // Recherche de l'utilisateur
    const utilisateur = baseDeDonnees.find(user => user.email === email);

    if (!utilisateur || utilisateur.password !== password) {
        return "Erreur: mot de passe incorrect";
    }

    if (utilisateur.estBloque) {
        return "Erreur: utilisateur bloqué";
    }

    // Mettre à jour l'état de connexion
    utilisateur.estConnecte = true;

    return utilisateur;
}

// --- Exemple d'utilisation ---

// Inscription
console.log(signUp("Alice", "alice@example.com", "1234", "1234"));
console.log(signUp("Bob", "bob@example.com", "abcd", "abcd"));

// Tentative de connexion
console.log(login("alice@example.com", "1234")); // Réussi
console.log(login("bob@example.com", "wrong"));  // Erreur mot de passe
console.log(login("charlie@example.com", "123")); // Erreur utilisateur non trouvé

// Bloquer un utilisateur et tester la connexion
baseDeDonnees[1].estBloque = true;
console.log(login("bob@example.com", "abcd")); // Erreur utilisateur bloqué

// Module export
module.exports = { baseDeDonnees, signUp, login };
