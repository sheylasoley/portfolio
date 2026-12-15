<?php
$data = $args['data'];
?>

<section id="about" data-module="about">
    <h2 class="title"><?= esc_html($data['title']) ?></h2>
    <img class="image" src="<?= esc_url($data['image']['src']) ?>" alt="<?= esc_attr($data['image']['alt']) ?>">
    <div class="text"><?= wp_kses_post(wpautop($data['text'])) ?></div>
</section>