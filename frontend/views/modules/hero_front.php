<?php
$data = $args['data'];
?>

<section id="hero" data-module="hero-front">
    <img class="image" src="<?= esc_url($data['image']['src']) ?>" alt="<?= esc_attr($data['image']['alt']) ?>">
    <h1 class="title"><?= esc_html($data['title']) ?></h1>
    <p class="subtitle"><?= esc_html($data['subtitle']) ?></p>
    <a class="scroll-down" href="#work" aria-label="Nach unten scrollen" data-scroll-down></a>
</section>