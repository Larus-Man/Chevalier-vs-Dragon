'use strict';

/*************************************************************************************************/
/* **************************************** DONNÉES JEU **************************************** */
/*************************************************************************************************/

// Variable globale unique contenant l'état de la partie.
let partie;

const CHEVALIER = 'chevalier';
const DRAGON    = 'dragon';

const DIFF_FACILE    = 1;
const DIFF_NORMAL    = 2;
const DIFF_DIFFICILE = 3;

/*************************************************************************************************/
/* ************************************** FONCTIONS JEU **************************************** */
/*************************************************************************************************/

/**
 * Détermine qui attaque en premier via un jet d'initiative.
 * @returns {string} DRAGON|CHEVALIER
 */
function lancerInitiative()
{
    let initChevalier = throwDices(10, 6);
    let initDragon    = throwDices(10, 6);

    if (initChevalier > initDragon) {
        return CHEVALIER;
    }

    return DRAGON;
}

/**
 * Calcule les dégâts infligés par l'attaquant.
 * @returns {number} points de dégâts
 */
function calculerDegats(assaillant)
{
    let degats = throwDices(3, 6);

    switch (partie.difficulte) {
        case DIFF_FACILE:
            if (assaillant == DRAGON) {
                degats -= Math.round(degats * throwDices(2, 6) / 100);
            } else {
                degats += Math.round(degats * throwDices(2, 6) / 100);
            }
            break;

        case DIFF_DIFFICILE:
            if (assaillant == DRAGON) {
                degats += Math.round(degats * throwDices(1, 6) / 100);
            } else {
                degats -= Math.round(degats * throwDices(1, 6) / 100);
            }
            break;
    }

    return degats;
}

/**
 * Boucle principale — tourne jusqu'à ce qu'un combattant tombe à 0 PV.
 */
function boucleCombat()
{
    while (partie.pvDragon > 0 && partie.pvChevalier > 0) {

        let assaillant = lancerInitiative();
        let degats     = calculerDegats(assaillant);

        if (assaillant == DRAGON) {
            partie.pvChevalier -= degats;
        } else {
            partie.pvDragon -= degats;
        }

        afficherJournal(assaillant, degats);
        afficherEtat();

        partie.tour++;
    }
}

/**
 * Initialise l'objet de partie et les valeurs de départ.
 */
function initialiserPartie()
{
    partie            = new Object();
    partie.tour       = 1;

    partie.difficulte = requestInteger(
        'Choisissez la difficulté\n1. Facile - 2. Normal - 3. Difficile',
        1, 3
    );

    switch (partie.difficulte) {
        case DIFF_FACILE:
            partie.pvDragon    = 100 + throwDices(5, 10);
            partie.pvChevalier = 100 + throwDices(10, 10);
            break;

        case DIFF_NORMAL:
            partie.pvDragon    = 100 + throwDices(10, 10);
            partie.pvChevalier = 100 + throwDices(10, 10);
            break;

        case DIFF_DIFFICILE:
            partie.pvDragon    = 100 + throwDices(10, 10);
            partie.pvChevalier = 100 + throwDices(7, 10);
            break;
    }
}

/**
 * Affiche les PV actuels des deux combattants.
 */
function afficherEtat()
{
    const imgChevalier = 'knight.png';
    const imgDragon    = 'dragon.png';

    document.write('<li class="game-state">');

    document.write('<figure class="game-state_player">');
    document.write('<img src="images/' + imgChevalier + '" alt="Chevalier">');

    if (partie.pvChevalier > 0) {
        document.write('<figcaption>' + partie.pvChevalier + ' PV</figcaption>');
    } else {
        document.write('<figcaption>GAME OVER</figcaption>');
    }

    document.write('</figure>');

    document.write('<figure class="game-state_dragon">');
    document.write('<img src="images/' + imgDragon + '" alt="Dragon">');

    if (partie.pvDragon > 0) {
        document.write('<figcaption>' + partie.pvDragon + ' PV</figcaption>');
    } else {
        document.write('<figcaption>GAME OVER</figcaption>');
    }

    document.write('</figure>');
    document.write('</li>');
}

/**
 * Affiche le résumé du tour : qui a attaqué et les dégâts causés.
 * @param {string} assaillant - DRAGON ou CHEVALIER
 * @param {number} degats - points de dégâts infligés
 */
function afficherJournal(assaillant, degats)
{
    let alt;
    let img;
    let message;

    if (assaillant == DRAGON) {
        img     = 'dragon-winner.png';
        alt     = 'Dragon attaquant';
        message = 'Le dragon prend l\'initiative et vous inflige ' + degats + ' points de dégâts !';
    } else {
        img     = 'knight-winner.png';
        alt     = 'Chevalier attaquant';
        message = 'Vous frappez en premier et infligez ' + degats + ' points de dégâts au dragon !';
    }

    document.write('<h3>Tour n°' + partie.tour + '</h3>');
    document.write('<figure class="game-round">');
    document.write('<img src="images/' + img + '" alt="' + alt + '">');
    document.write('<figcaption>' + message + '</figcaption>');
    document.write('</figure>');
}

/**
 * Affiche le vainqueur en fin de partie.
 */
function afficherVainqueur()
{
    let img;
    let alt;
    let message;

    if (partie.pvDragon > 0) {
        img     = 'dragon-winner.png';
        alt     = 'Dragon vainqueur';
        message = 'Vous avez été vaincu — le dragon triomphe !';
    } else {
        img     = 'knight-winner.png';
        alt     = 'Chevalier vainqueur';
        message = 'Victoire ! Vous avez terrassé le dragon !';
    }

    document.write('<footer>');
    document.write('<h3>Fin de la partie</h3>');
    document.write('<figure>');
    document.write('<figcaption>' + message + '</figcaption>');
    document.write('<img src="images/' + img + '" alt="' + alt + '">');
    document.write('</figure>');
    document.write('</footer>');
}

/**
 * Point d'entrée — lance la partie.
 */
function lancerPartie()
{
    initialiserPartie();
    afficherEtat();
    boucleCombat();
    afficherVainqueur();
}

/*************************************************************************************************/
/* **************************************** CODE PRINCIPAL ************************************* */
/*************************************************************************************************/

lancerPartie();