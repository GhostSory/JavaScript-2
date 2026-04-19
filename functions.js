// ============================================================
//  FONCTIONS DE MANIPULATION DE CHAÎNES DE CARACTÈRES
// ============================================================

// 1. Inverser une chaîne de caractères
function inverserChaine(chaine) {
  return chaine.split("").reverse().join("");
}

// 2. Compter les caractères d'une chaîne
function compterCaracteres(chaine) {
  return chaine.length;
}

// 3. Mettre en majuscule la première lettre de chaque mot
function majusculeParMot(phrase) {
  return phrase
    .split(" ")
    .map(function (mot) {
      return mot.charAt(0).toUpperCase() + mot.slice(1).toLowerCase();
    })
    .join(" ");
}

// ============================================================
//  FONCTIONS DE TABLEAU
// ============================================================

// 4. Trouver la valeur maximale d'un tableau
function trouverMaximum(tableau) {
  return Math.max(...tableau);
}

// 5. Trouver la valeur minimale d'un tableau
function trouverMinimum(tableau) {
  return Math.min(...tableau);
}

// 6. Calculer la somme de tous les éléments d'un tableau
function sommeTableau(tableau) {
  return tableau.reduce(function (accumulateur, element) {
    return accumulateur + element;
  }, 0);
}

// 7. Filtrer un tableau selon une condition
//    La condition est passée en paramètre sous forme de fonction
function filtrerTableau(tableau, condition) {
  return tableau.filter(condition);
}

// ============================================================
//  FONCTIONS MATHÉMATIQUES
// ============================================================

// 8. Calculer la factorielle d'un nombre (n!)
function factorielle(n) {
  if (n < 0) return undefined; // factorielle non définie pour les négatifs
  if (n === 0 || n === 1) return 1;
  return n * factorielle(n - 1); // appel récursif
}

// 9. Vérifier si un nombre est premier
function estPremier(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// 10. Générer la suite de Fibonacci jusqu'à un nombre de termes donné
function fibonacci(nombreDeTermes) {
  if (nombreDeTermes <= 0) return [];
  if (nombreDeTermes === 1) return [0];

  const suite = [0, 1];
  for (let i = 2; i < nombreDeTermes; i++) {
    suite.push(suite[i - 1] + suite[i - 2]);
  }
  return suite;
}

// ============================================================
//  TESTS
// ============================================================

console.log("=== Chaînes de caractères ===");
console.log(inverserChaine("Bonjour"));           // ruojnoB
console.log(compterCaracteres("JavaScript"));     // 10
console.log(majusculeParMot("bonjour le monde")); // Bonjour Le Monde

console.log("\n=== Tableaux ===");
const nombres = [3, 7, 1, 9, 4, 6];
console.log(trouverMaximum(nombres));             // 9
console.log(trouverMinimum(nombres));             // 1
console.log(sommeTableau(nombres));               // 30
console.log(filtrerTableau(nombres, n => n > 4)); // [7, 9, 6]

console.log("\n=== Mathématiques ===");
console.log(factorielle(5));                      // 120
console.log(estPremier(17));                      // true
console.log(estPremier(12));                      // false
console.log(fibonacci(8));                        // [0, 1, 1, 2, 3, 5, 8, 13]
