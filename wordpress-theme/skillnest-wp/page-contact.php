<?php
/* Template Name: Contact Page */
get_header();

$submitted = false;
$error_msg = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['skillnest_contact_nonce'])) {
  if (!wp_verify_nonce($_POST['skillnest_contact_nonce'], 'skillnest_contact_submit')) {
    $error_msg = 'Security verification failed. Please try again.';
  } else {
    $name = sanitize_text_field($_POST['sender_name'] ?? '');
    $email = sanitize_email($_POST['sender_email'] ?? '');
    $message = sanitize_textarea_field($_POST['sender_message'] ?? '');

    if (empty($name) || !is_email($email) || empty($message)) {
      $error_msg = 'Please enter your name, a valid email address, and your message.';
    } else {
      $admin_email = get_option('admin_email');
      wp_mail($admin_email, 'SkillNest Inquiry from ' . $name, $message, array('Reply-To: ' . $email));
      $submitted = true;
    }
  }
}
?>

<section class="sn-section">
  <div class="sn-container sn-grid-2">
    <div>
      <span class="sn-eyebrow">Contact</span>
      <h1 style="font-size:2.1rem;margin:0 0 0.75rem;">Questions about a workshop or cohort?</h1>
      <p style="color:var(--ink-2);margin-bottom:1.5rem;">
        Reach out for student group discounts, mentor applications, or curriculum questions.
      </p>
      <div class="sn-card">
        <p style="margin:0 0 0.5rem;"><strong>Email:</strong> hello@skillnest.edu</p>
        <p style="margin:0 0 0.5rem;"><strong>Student Support Hours:</strong> Mon–Sat, 10:00 AM – 6:30 PM IST</p>
        <p style="margin:0;"><strong>Student Portal:</strong> <a style="color:var(--brand);font-weight:600;" href="<?php echo skillnest_get_app_url('/login'); ?>">Sign in to Dashboard</a></p>
      </div>
    </div>

    <div class="sn-card">
      <?php if ($submitted) : ?>
        <div style="padding:0.9rem;border-radius:8px;background:#f0fdf4;color:#15803d;border:1px solid #bbf7d0;margin-bottom:1rem;">
          Thanks for reaching out. Your inquiry has been received.
        </div>
      <?php endif; ?>

      <?php if ($error_msg) : ?>
        <div style="padding:0.9rem;border-radius:8px;background:#fef2f2;color:#dc2626;border:1px solid #fecaca;margin-bottom:1rem;">
          <?php echo esc_html($error_msg); ?>
        </div>
      <?php endif; ?>

      <form method="post">
        <?php wp_nonce_field('skillnest_contact_submit', 'skillnest_contact_nonce'); ?>
        <div style="margin-bottom:1rem;">
          <label for="sender_name"><strong>Your Name</strong></label>
          <input class="sn-input" id="sender_name" name="sender_name" type="text" required>
        </div>
        <div style="margin-bottom:1rem;">
          <label for="sender_email"><strong>Email Address</strong></label>
          <input class="sn-input" id="sender_email" name="sender_email" type="email" required>
        </div>
        <div style="margin-bottom:1.1rem;">
          <label for="sender_message"><strong>Message</strong></label>
          <textarea class="sn-textarea" id="sender_message" name="sender_message" rows="4" required></textarea>
        </div>
        <button class="sn-btn sn-btn-primary" type="submit" style="width:100%;">Send Message</button>
      </form>
    </div>
  </div>
</section>

<?php get_footer(); ?>
