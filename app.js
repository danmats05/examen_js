function factorielleImpairs() {
  const resultats = {};
  for (let i = 1; i <= 20; i++) {
    if (i % 2 !== 0) {
      let fact = 1;
      for (let j = 1; j <= i; j++) {
        fact *= j;
      }
      resultats[i] = fact;
    }
  }
  return resultats;
}

function estPremier(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function maxPremiers() {
  let count = 0;
  for (let i = 1; i <= 1000; i++) {
    if (estPremier(i)) {
      count++;
    }
  }
  return count;
}

function estImpair(n) {
  return n % 2 !== 0;
}

/*
 * Utilise la fonction estPremier.
 */
function totalPremier() {
  let somme = 0;
  for (let i = 1; i <= 10000; i++) {
    if (estPremier(i)) {
      somme += i;
    }
  }
  return somme;
}

// Toujours l'export à la fin pour l'exécution dans testApp.html

window.appLogic = {
  factorielleImpairs,
  maxPremiers,
  estImpair,
  totalPremier,
  estPremier,
};
