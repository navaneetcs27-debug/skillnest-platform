<?php
/* Template Name: Courses Page */
get_header();

$offerings = array(
  array(
    'title' => 'UI/UX Prototyping Sprint with Figma',
    'category' => 'Design & UI/UX',
    'format' => 'Live Workshop · 4 Hours',
    'price' => '₹499',
    'summary' => 'Wireframe 5 core product screens and build clickable prototypes ready for handoff.'
  ),
  array(
    'title' => 'MERN Stack Launchpad: Build & Deploy',
    'category' => 'Web Development',
    'format' => 'Short Course · 3 Weeks',
    'price' => '₹1,299',
    'summary' => 'Architect Express APIs, MongoDB schemas, JWT auth, and responsive React dashboards.'
  ),
  array(
    'title' => 'Prompt Engineering & AI Workflows',
    'category' => 'Data & AI',
    'format' => 'Live Workshop · 2.5 Hours',
    'price' => 'Free',
    'summary' => 'Practical prompting patterns for study, debugging, and structured data tasks.'
  ),
  array(
    'title' => 'SQL & Data Analytics Fundamentals',
    'category' => 'Data & AI',
    'format' => 'Short Course · 2 Weeks',
    'price' => '₹799',
    'summary' => 'Write joins, CTEs, and cohort queries on realistic startup datasets.'
  ),
  array(
    'title' => 'Product Discovery & User Interviews',
    'category' => 'Product & Growth',
    'format' => 'Short Course · 10 Days',
    'price' => '₹699',
    'summary' => 'Validate product ideas, run customer interviews, and scope lean MVPs.'
  ),
  array(
    'title' => 'Git, GitHub & Open Source Readiness',
    'category' => 'Career Skills',
    'format' => 'Live Workshop · 90 Mins',
    'price' => 'Free',
    'summary' => 'Branching, pull requests, merge conflict resolution, and portfolio polish.'
  ),
);
?>

<section class="sn-section">
  <div class="sn-container">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:1rem;margin-bottom:1.75rem;">
      <div>
        <span class="sn-eyebrow">Catalog</span>
        <h1 style="font-size:2.1rem;margin:0;">Short Courses &amp; Workshops</h1>
      </div>
      <a class="sn-btn sn-btn-primary" href="<?php echo skillnest_get_app_url('/courses'); ?>">
        Browse Live Catalog &amp; Enroll
      </a>
    </div>

    <div class="sn-grid-3">
      <?php foreach ($offerings as $item) : ?>
        <article class="sn-card" style="display:flex;flex-direction:column;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.65rem;">
            <span class="sn-pill"><?php echo esc_html($item['category']); ?></span>
            <strong><?php echo esc_html($item['price']); ?></strong>
          </div>
          <h3 style="margin:0 0 0.45rem;"><?php echo esc_html($item['title']); ?></h3>
          <p style="color:var(--ink-2);font-size:0.9rem;margin:0 0 1rem;flex:1;">
            <?php echo esc_html($item['summary']); ?>
          </p>
          <div style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:0.85rem;">
            <?php echo esc_html($item['format']); ?>
          </div>
          <a class="sn-btn sn-btn-secondary" href="<?php echo skillnest_get_app_url('/courses'); ?>">
            View &amp; Enroll in App
          </a>
        </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<?php get_footer(); ?>
