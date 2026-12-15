<?php
$data = $args['data'];
?>

<section id="work" data-module="work">
    <h2 class="title"><?= esc_html($data['title']) ?></h2>
    <div class="slider-wrap">
        <button class="arrow prev" aria-label="Zurück" data-slider-prev>&lsaquo;</button>
        <div class="slider" data-slider>
            <?php foreach ($data['projects'] as $project) : ?>
                <a class="card" href="<?= esc_url($project['url']) ?>">
                    <img class="image" src="<?= esc_url($project['image']['src']) ?>" alt="<?= esc_attr($project['image']['alt']) ?>" style="view-transition-name: project-<?= (int) $project['id'] ?>">
                    <div class="info">
                        <h3 class="card-title"><?= esc_html($project['title']) ?></h3>
                        <p class="card-description"><?= esc_html($project['description']) ?></p>
                    </div>
                </a>
            <?php endforeach; ?>
        </div>
        <button class="arrow next" aria-label="Weiter" data-slider-next>&rsaquo;</button>
    </div>
    <div class="dots" data-slider-dots></div>
</section>