<!DOCTYPE html>
<html lang="<?php bloginfo('language') ?>">
<head>
    <meta charset="<?php bloginfo('charset') ?>">
    <script>
        // -> JavaScript ist aktiv: erst jetzt werden Inhalte für Animationen versteckt
        document.documentElement.classList.add('js');
        // -> Bei einem Seitenübergang (View Transition) den Kartenstapel nicht nochmals austeilen
        window.addEventListener('pagereveal', (event) => {
            if (event.viewTransition) {
                document.documentElement.classList.add('vt-arrival');
            }
        });
    </script>
    <link rel="stylesheet" href="<?= get_template_directory_uri() ?>/frontend/styles/main.css">
    <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover" />
    <title><?php bloginfo('name') ?></title>
    <?php wp_head(); ?>
</head>
<body>
