<?php
$data = $args['data'];
?>

<section id="about" data-module="about">
    <h2 class="title"><?= esc_html($data['title']) ?></h2>
    <img class="image" src="<?= esc_url($data['image']['src']) ?>" alt="<?= esc_attr($data['image']['alt']) ?>">
    <div class="content">
        <?php if (!empty($data['lead'])) : ?>
            <p class="lead"><?= esc_html($data['lead']) ?></p>
        <?php endif; ?>
        <div class="text"><?= wp_kses_post(wpautop($data['text'])) ?></div>
    </div>
</section>