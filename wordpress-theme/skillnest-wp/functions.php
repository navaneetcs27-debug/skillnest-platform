<?php
if (!defined('ABSPATH')) {
  exit;
}

function skillnest_wp_setup() {
  add_theme_support('title-tag');
  add_theme_support('post-thumbnails');
  register_nav_menus(array(
    'primary' => __('Primary Navigation', 'skillnest-wp'),
  ));
}
add_action('after_setup_theme', 'skillnest_wp_setup');

function skillnest_wp_assets() {
  wp_enqueue_style('skillnest-wp-style', get_stylesheet_uri(), array(), '1.0.0');
}
add_action('wp_enqueue_scripts', 'skillnest_wp_assets');

function skillnest_wp_customize_register($wp_customize) {
  $wp_customize->add_section('skillnest_settings', array(
    'title' => __('SkillNest App Integration', 'skillnest-wp'),
    'priority' => 30,
  ));

  $wp_customize->add_setting('skillnest_mern_url', array(
    'default' => 'http://localhost:5173',
    'sanitize_callback' => 'esc_url_raw',
  ));

  $wp_customize->add_control('skillnest_mern_url', array(
    'label' => __('MERN Web App URL', 'skillnest-wp'),
    'section' => 'skillnest_settings',
    'type' => 'url',
  ));
}
add_action('customize_register', 'skillnest_wp_customize_register');

function skillnest_get_app_url($path = '') {
  $base = rtrim(get_theme_mod('skillnest_mern_url', 'http://localhost:5173'), '/');
  return esc_url($base . $path);
}

/**
 * Automatically create Home, About, Courses, and Contact pages, set static front page,
 * and build the Primary Navigation menu when the theme is activated on Hostinger.
 */
function skillnest_wp_auto_provision_pages() {
  $pages = array(
    array(
      'title'    => 'Home',
      'slug'     => 'home',
      'template' => '',
    ),
    array(
      'title'    => 'About',
      'slug'     => 'about',
      'template' => 'page-about.php',
    ),
    array(
      'title'    => 'Courses',
      'slug'     => 'courses',
      'template' => 'page-courses.php',
    ),
    array(
      'title'    => 'Contact',
      'slug'     => 'contact',
      'template' => 'page-contact.php',
    ),
  );

  $page_ids = array();

  foreach ($pages as $page) {
    $existing = get_page_by_path($page['slug']);
    if ($existing) {
      $page_id = $existing->ID;
    } else {
      $page_id = wp_insert_post(array(
        'post_title'   => $page['title'],
        'post_name'    => $page['slug'],
        'post_status'  => 'publish',
        'post_type'    => 'page',
        'post_content' => '',
      ));
    }

    if ($page_id && !is_wp_error($page_id)) {
      if (!empty($page['template'])) {
        update_post_meta($page_id, '_wp_page_template', $page['template']);
      }
      $page_ids[$page['slug']] = $page_id;
    }
  }

  if (!empty($page_ids['home'])) {
    update_option('show_on_front', 'page');
    update_option('page_on_front', $page_ids['home']);
  }

  $menu_name = 'SkillNest Primary';
  $menu_obj = wp_get_nav_menu_object($menu_name);
  if (!$menu_obj) {
    $menu_id = wp_create_nav_menu($menu_name);
    if (!is_wp_error($menu_id)) {
      foreach ($pages as $page) {
        if (!empty($page_ids[$page['slug']])) {
          wp_update_nav_menu_item($menu_id, 0, array(
            'menu-item-title'     => $page['title'],
            'menu-item-object'    => 'page',
            'menu-item-object-id' => $page_ids[$page['slug']],
            'menu-item-type'      => 'post_type',
            'menu-item-status'    => 'publish',
          ));
        }
      }
      $locations = get_theme_mod('nav_menu_locations', array());
      $locations['primary'] = $menu_id;
      set_theme_mod('nav_menu_locations', $locations);
    }
  }
}
add_action('after_switch_theme', 'skillnest_wp_auto_provision_pages');
