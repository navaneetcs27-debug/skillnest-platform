<?php get_header(); ?>

<section class="sn-hero">
  <div class="sn-container sn-hero-grid">
    <div>
      <span class="sn-eyebrow">SkillNest · Student Learning Hub</span>
      <h1 style="font-size:2.6rem;line-height:1.15;margin:0 0 1rem;">
        Short courses &amp; weekend workshops built for busy students.
      </h1>
      <p style="color:var(--ink-2);margin:0 0 1.5rem;max-width:540px;">
        Skip bloated 6-month theory tracks. Join focused 2-hour live workshops and 2–3 week cohorts
        led by working designers, engineers, and analysts.
      </p>
      <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
        <a class="sn-btn sn-btn-primary" href="<?php echo esc_url(home_url('/courses/')); ?>">
          Explore Courses
        </a>
        <a class="sn-btn sn-btn-secondary" href="<?php echo skillnest_get_app_url('/dashboard'); ?>">
          Student Dashboard
        </a>
      </div>
    </div>

    <div class="sn-card" style="background:var(--bg);">
      <strong style="display:block;margin-bottom:0.85rem;">Upcoming Weekend Sessions</strong>
      <div class="sn-card" style="padding:0.85rem;margin-bottom:0.65rem;">
        <div style="font-weight:700;">UI/UX Prototyping Sprint with Figma</div>
        <div style="font-size:0.84rem;color:var(--ink-muted);">Sat, 11:00 AM IST · 4 Hours Live · ₹499</div>
      </div>
      <div class="sn-card" style="padding:0.85rem;margin-bottom:0.65rem;">
        <div style="font-weight:700;">Prompt Engineering &amp; AI Workflows</div>
        <div style="font-size:0.84rem;color:var(--ink-muted);">Sun, 5:00 PM IST · 2.5 Hours Live · Free</div>
      </div>
      <div class="sn-card" style="padding:0.85rem;">
        <div style="font-weight:700;">Git, GitHub &amp; Open Source Readiness</div>
        <div style="font-size:0.84rem;color:var(--ink-muted);">Fri, 8:00 PM IST · 90 Mins Live · Free</div>
      </div>
    </div>
  </div>
</section>

<section class="sn-section">
  <div class="sn-container">
    <h2 style="margin-top:0;">Core Tracks</h2>
    <div class="sn-grid-3">
      <div class="sn-card">
        <span class="sn-pill">Design &amp; UI/UX</span>
        <h3 style="margin:0.6rem 0 0.4rem;">Wireframing &amp; Prototyping</h3>
        <p style="color:var(--ink-2);margin:0;">Learn user flows, Figma components, and responsive web layouts in hands-on sprints.</p>
      </div>
      <div class="sn-card">
        <span class="sn-pill">Web Development</span>
        <h3 style="margin:0.6rem 0 0.4rem;">React &amp; MERN Stack</h3>
        <p style="color:var(--ink-2);margin:0;">Build full-stack dashboards with REST APIs, MongoDB schemas, and JWT authentication.</p>
      </div>
      <div class="sn-card">
        <span class="sn-pill">Data &amp; Career</span>
        <h3 style="margin:0.6rem 0 0.4rem;">SQL, AI &amp; Git Readiness</h3>
        <p style="color:var(--ink-2);margin:0;">Sharpen practical interview and internship tools in focused evening workshops.</p>
      </div>
    </div>
  </div>
</section>

<?php get_footer(); ?>
