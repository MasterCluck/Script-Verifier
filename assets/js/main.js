document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation toggle
  const toggleBtn = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', String(!expanded));
      navLinks.classList.toggle('open');
    });
  }

  // Table of Contents active section highlight on legal pages
  const tocLinks = document.querySelectorAll('.toc a[href^="#"]');
  const sections = Array.from(tocLinks)
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (tocLinks.length > 0 && sections.length > 0) {
    const updateActiveToc = () => {
      const scrollPos = window.scrollY + 130;
      let currentId = sections[0].id;

      for (const section of sections) {
        if (section.offsetTop <= scrollPos) {
          currentId = section.id;
        }
      }

      tocLinks.forEach(link => {
        const isActive = link.getAttribute('href') === `#${currentId}`;
        link.classList.toggle('active', isActive);
      });
    };

    window.addEventListener('scroll', updateActiveToc, { passive: true });
    updateActiveToc();
  }

  // Copy clean extensionless URLs (e.g. https://<user>.github.io/script-verifier/privacy)
  document.querySelectorAll('[data-copy-page]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const targetPath = btn.getAttribute('data-copy-page');
      const fullUrl = new URL(targetPath, window.location.href).href.replace(/\/$/, '');
      try {
        await navigator.clipboard.writeText(fullUrl);
        const originalText = btn.textContent;
        btn.textContent = 'Copied URL!';
        setTimeout(() => {
          btn.textContent = originalText;
        }, 2000);
      } catch {
        window.prompt('Copy this URL:', fullUrl);
      }
    });
  });
});
