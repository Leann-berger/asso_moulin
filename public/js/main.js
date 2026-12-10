// Récupération des éléments du menu
const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');

// Détection de la largeur de l'écran
const mobile = window.matchMedia('(max-width: 720px)');

// Adaptation du menu à la taille de l'écran
function updateMenu() {
    menu.hidden = !mobile.matches;
    navigation.hidden = mobile.matches;
    menu.setAttribute('aria-expanded', 'false');
}

// Ouverture et fermeture du menu
menu.addEventListener('click', function () {
    navigation.hidden = !navigation.hidden;
    menu.setAttribute('aria-expanded', String(!navigation.hidden));
});

// Détection du changement de taille de l'écran
mobile.addEventListener('change', updateMenu);

// Initialisation du menu
updateMenu();