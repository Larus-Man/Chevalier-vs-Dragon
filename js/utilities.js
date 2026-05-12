'use strict';

/*************************************************************************************************/
/* *********************************** FONCTIONS UTILITAIRES *********************************** */
/*************************************************************************************************/

/**
 * Demande un entier entre deux bornes et le retourne.
 * @param {string} message Message affiché dans le prompt
 * @param {number} min Borne minimale
 * @param {number} max Borne maximale
 * @returns {number}
 */
function requestInteger(message, min, max)
{
    var valeur;

    do
    {
        valeur = parseInt(window.prompt(message));
    }
    while (isNaN(valeur) == true || valeur < min || valeur > max);

    return valeur;
}

/**
 * Retourne un entier aléatoire compris entre min et max inclus.
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
function nombreAleatoire(min, max)
{
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Simule le lancer de plusieurs dés et retourne la somme obtenue.
 * @param {number} dices Nombre de dés
 * @param {number} sides Nombre de faces par dé
 * @returns {number}
 */
function throwDices(dices, sides)
{
    var i;
    var total;

    total = 0;

    for (i = 0 ; i < dices ; i++) {
        total += nombreAleatoire(1, sides);
    }

    return total;
}