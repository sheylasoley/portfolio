<?php
$menu = get_menu_by_slug('legals');
?>

<footer data-layout="footer">
    <nav class="nav-container">
        <ul class="nav">
            <?php foreach ($menu as $item) : ?>
                <li class="nav-item">
                    <a target="<?= esc_attr($item['target']) ?>" href="<?= esc_url($item['url']) ?>">
                        <?= esc_html($item['title']) ?>
                    </a>
                </li>
            <?php endforeach; ?>
        </ul>
    </nav>
    <p class="copyright">© <?= date('Y') ?> All Rights Reserved</p>
</footer>