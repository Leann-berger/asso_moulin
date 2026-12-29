// MENU BURGER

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






//CARROUSSEL

// Récupération des galeries
const galleries = document.querySelectorAll('.gallery');

// Initialisation de chaque galerie
galleries.forEach((gallery) =>{

    // Récupération des éléments
    const slides = gallery.querySelectorAll('.slide');
    const prev = gallery.querySelector('.prev');
    const next = gallery.querySelector('.next');
    const status = gallery.querySelector('.sr');

    // Position de l'image actuelle
    let index = 0;

    // Vérification du nombre d'images
    if (slides.length <= 1) {
        return;
    }

    // Affichage des boutons
    prev.hidden = false;
    next.hidden = false;

    // Affichage de l'image actuelle
    function showSlide() {
        slides.forEach((slide, i) => {
            slide.hidden = i !== index;
        });

        status.textContent = `Image ${index + 1} sur ${slides.length}`;
    }

    // Image précédente
    prev.addEventListener('click',() =>{
        index--;

        if (index < 0) {
            index = slides.length - 1;
        }

        showSlide();
    });

    // Image suivante
    next.addEventListener('click',() =>{
        index++;

        if (index >= slides.length) {
            index = 0;
        }

        showSlide();
    });

    // Initialisation du carrousel
    showSlide();
});



// AGRANDISSEMENT DES IMAGE DU CAROUSSEL


// Récupération des éléments
const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const close = lightbox.querySelector('.close');

// Récupération des liens des galeries
const imageLinks = document.querySelectorAll('.gallery .slide');

// Ouverture de la fenêtre modale
imageLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();

        lightboxImage.src = link.href;
        lightboxImage.alt = link.querySelector('img').alt;

        lightbox.showModal();
    });
});

// Fermeture de la fenêtre
close.addEventListener('click', () => {
    lightbox.close();
});

// Fermeture lors d'un clic en dehors de l'image
lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
        lightbox.close();
    }
});




// Récupération du calendrier
const calendarElement = document.querySelector('#calendar');

// Vérification de la présence du calendrier
if (calendarElement) {

    // Configuration du calendrier
    const calendar = new FullCalendar.Calendar(calendarElement, {
        initialView: 'dayGridMonth',
        locale: 'fr',
        firstDay: 1,

        // Événements fictifs
        events: [
            {
                title: 'Sortie de résidence',
                start: '2026-12-29',
                url: '/evenement/1'
            },
            {
                title: 'Concert',
                start: '2026-12-30',
                url: '/evenement/2'
            },
            {
                title: 'Stage de théâtre',
                start: '2026-12-31',
                url: '/evenement/3'
            }
        ]
    });

    // Affichage du calendrier
    calendar.render();
}