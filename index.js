// Ecrire un algorithme qui lit une phrase
let phrase = "je suis un étudiant en programmation.";

// Determons le nombre de caractere 
let nombreDeCaracteres = phrase.length;
let sumDesCaracteres = 0;
for (let i = 0; i < nombreDeCaracteres; i++) {
    sumDesCaracteres ++;
}
console.log("Le nombre de caractères dans la phrase est : " + nombreDeCaracteres);
console.log("La somme des caractères dans la phrase est : " + sumDesCaracteres);


// Determons le nombre de mots
let nombreDeMots = phrase.split(" ").length;
let sumDesMots = 0;

for( let i = 0; i < nombreDeMots; i++){
    sumDesMots++;
}
console.log("Le nombre de mots dans la phrase est : " + nombreDeMots);
console.log("La somme des mots dans la phrase est : " + sumDesMots)

// Determinos le nombre de voyelles
let nombreDeVoyelles = phrase.match(/[aeiouyAEIOUY]/g)?.length || 0;
let sumDesVoyelles = 0;

for ( let i = 0; i < nombreDeVoyelles; i++){
    sumDesVoyelles++;
}
console.log("Le nombre de voyelles dans la phrase est : " + nombreDeVoyelles);
console.log("La somme des voyelles dans la phrase est : " + sumDesVoyelles);