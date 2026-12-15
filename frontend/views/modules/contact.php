<?php
$data = $args['data'];
$socials = get_globals_socials();
?>

<section id="contact" data-module="contact">
    <h2 class="title"><?= esc_html($data['title']) ?></h2>
    <p class="lead"><?= nl2br(esc_html($data['lead'])) ?></p>
    <div class="info">
        <div>
            <h3>Office</h3>
            <p><?= nl2br(esc_html($data['address'])) ?></p>
        </div>
        <div>
            <h3>Mobile</h3>
            <p><?= esc_html($data['phone']) ?></p>
        </div>
    </div>
    <h3>Socials</h3>
    <div class="socials">
        <?php foreach ($socials as $item) : ?>
            <a target="_blank" rel="noopener" href="<?= esc_url($item['link']) ?>" aria-label="Link zu <?= esc_attr($item['title']) ?>">
                <img src="<?= esc_url($item['icon']['src']) ?>" alt="<?= esc_attr($item['icon']['alt']) ?>">
            </a>
        <?php endforeach; ?>
    </div>
</section>