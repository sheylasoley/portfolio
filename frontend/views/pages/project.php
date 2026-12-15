<?php
$project = get_project_by_id(get_the_ID());
?>

<main data-page="project">
    <section class="hero">
        <img class="image" src="<?= esc_url($project['image']['src']) ?>" alt="<?= esc_attr($project['image']['alt']) ?>" style="view-transition-name: project-<?= (int) get_the_ID() ?>">
        <p class="preline">Project</p>
        <h1 class="title"><?= esc_html($project['title']) ?></h1>
    </section>
    <section class="content">
        <p class="lead"><?= esc_html($project['lead']) ?></p>
        <div class="text"><?= wp_kses_post(wpautop($project['text'])) ?></div>
        <a class="back" href="<?= esc_url(home_url('/#work')) ?>"><span class="back-arrow" aria-hidden="true">&larr;</span> Zurück zu Work</a>
    </section>
</main>