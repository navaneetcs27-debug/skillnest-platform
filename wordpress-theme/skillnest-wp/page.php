<?php get_header(); ?>
<section class="sn-section">
  <div class="sn-container">
    <?php
    while (have_posts()) :
      the_post();
      ?>
      <article class="sn-card">
        <h1 style="margin-top:0;"><?php the_title(); ?></h1>
        <div><?php the_content(); ?></div>
      </article>
      <?php
    endwhile;
    ?>
  </div>
</section>
<?php get_footer(); ?>
