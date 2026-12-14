<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Association du Moulin à Avèze : résidences artistiques, événements et lieu de création.">
    <title>Accueil | Le Moulin</title>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap">
    <link rel="stylesheet" href="/css/style.css">
    <script src="/js/main.js" defer></script>
</head>

<body>

    <!-- Lien d'évitement -->
    <a class="skip" href="#main">Aller au contenu</a>

    <!-- header -->
    <?php include __DIR__ . '/component/header.php'; ?>

    <!-- Contenu principal -->
    <main id="main">
        <?php include __DIR__ . '/template_accueil.php'; ?>
    </main>

    <!-- footer -->
    <?php include __DIR__ . '/component/footer.php'; ?>

    <!-- Fenetre agrandissement des images du carrousel-->
    <dialog class="lightbox">
        <button class="close" type="button" aria-label="Fermer l'image">✕</button>
        <img alt="">
    </dialog>

</body>

</html>