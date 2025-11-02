// Tu disposes d'un tableau nommé `eleves` dont chaque élément est un objet ayant la structure suivante :
// {
//   nom: string,      // Le nom de l'élève
//   notes: number[]   // Un tableau de notes (nombres) obtenues par l'élève
// }
//
// Écris une fonction `showStudentBulletin(eleves)` qui, pour chaque élève du tableau, retourne un bulletin scolaire contenant :
// - Son nom
// - Sa moyenne (calculée à partir de ses notes, arrondie à deux décimales)
// - Un commentaire basé sur la moyenne obtenue :
//     - Moyenne >= 16 : "Excellent"
//     - Moyenne >= 14 : "Très Bien"
//     - Moyenne >= 12 : "Bien"
//     - Moyenne >= 10 : "Passable"
//     - Moyenne < 10  : "À revoir"
// Dans le cas où l'élève n'a pas de notes, la moyenne doit être considérée comme 0 et le commentaire "À revoir".


function showStudentBulletin(eleves) {
    return eleves.map(ele => {
        // Calcul de la moyenne
        let moyenne = 0;
        if (ele.notes.length > 0) {
            const somme = ele.notes.reduce((acc, note) => acc + note, 0);
            moyenne = parseFloat((somme / ele.notes.length).toFixed(2));
        }

        // Détermination du commentaire
        let commentaire = "";
        if (moyenne >= 16) {
            commentaire = "Excellent";
        } else if (moyenne >= 14) {
            commentaire = "Très Bien";
        } else if (moyenne >= 12) {
            commentaire = "Bien";
        } else if (moyenne >= 10) {
            commentaire = "Passable";
        } else {
            commentaire = "À revoir";
        }

        // Retour du bulletin pour l'élève
        return {
            nom: ele.nom,
            moyenne: moyenne,
            commentaire: commentaire
        };
    });
}

// Exemple d'utilisation
const eleves = [
    { nom: "Alice", notes: [15, 17, 16] },
    { nom: "Bob", notes: [12, 13, 11] },
    { nom: "Charlie", notes: [] }
];

console.log(showStudentBulletin(eleves));

// Module export
module.exports = {
	showStudentBulletin,
};