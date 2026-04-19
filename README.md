# Exercices JavaScript – Fonctions

Ce projet contient une série de fonctions JavaScript couvrant trois domaines : la manipulation de chaînes de caractères, les opérations sur les tableaux et les calculs mathématiques.

---

## Structure du projet

```
📄 functions.js   → Toutes les fonctions + tests dans la console
📄 README.md      → Documentation du projet
```

---

## Fonctions implémentées

### Chaînes de caractères

| Fonction | Description | Exemple |
|---|---|---|
| `inverserChaine(chaine)` | Inverse une chaîne de caractères | `"Bonjour"` → `"ruojnoB"` |
| `compterCaracteres(chaine)` | Retourne le nombre de caractères | `"JavaScript"` → `10` |
| `majusculeParMot(phrase)` | Met en majuscule la 1ère lettre de chaque mot | `"bonjour le monde"` → `"Bonjour Le Monde"` |

### Tableaux

| Fonction | Description | Exemple |
|---|---|---|
| `trouverMaximum(tableau)` | Retourne la valeur maximale | `[3,7,1,9]` → `9` |
| `trouverMinimum(tableau)` | Retourne la valeur minimale | `[3,7,1,9]` → `1` |
| `sommeTableau(tableau)` | Calcule la somme de tous les éléments | `[3,7,1,9]` → `20` |
| `filtrerTableau(tableau, condition)` | Filtre selon une condition passée en paramètre | `filtrerTableau([3,7,1,9], n => n > 4)` → `[7,9]` |

### Mathématiques

| Fonction | Description | Exemple |
|---|---|---|
| `factorielle(n)` | Calcule la factorielle de n (récursif) | `factorielle(5)` → `120` |
| `estPremier(n)` | Vérifie si un nombre est premier | `estPremier(17)` → `true` |
| `fibonacci(nombreDeTermes)` | Génère la suite de Fibonacci | `fibonacci(8)` → `[0,1,1,2,3,5,8,13]` |



