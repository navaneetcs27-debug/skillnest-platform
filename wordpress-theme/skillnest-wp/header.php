<!doctype html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<header class="sn-header">
  <div class="sn-container sn-nav-row">
    <a class="sn-brand" href="<?php echo esc_url(home_url('/')); ?>">
      <span class="sn-mark">SN</span>
      <span>SkillNest</span>
    </a>

    <nav aria-label="Primary">
      <?php
      if (has_nav_menu('primary')) {
        wp_nav_menu(array(
          'theme_location' => 'primary',
          'container' => false,
          'menu_class' => 'sn-menu',
        ));
      } else {
      ?>
        <ul class="sn-menu">
          <li><a href="<?php echo esc_url(home_url('/')); ?>">Home</a></li>
          <li><a href="<?php echo esc_url(home_url('/about/')); ?>">About</a></li>
          <li><a href="<?php echo esc_url(home_url('/courses/')); ?>">Courses</a></li>
          <li><a href="<?php echo esc_url(home_url('/contact/')); ?>">Contact</a></li>
        </ul>
      <?php } ?>
    </nav>

    <a class="sn-btn sn-btn-primary" href="<?php echo skillnest_get_app_url('/courses'); ?>">
      Open Student App
    </a>
  </div>
</header>
<main>
