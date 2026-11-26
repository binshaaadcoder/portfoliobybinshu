/**
 * Binshad's Developer Portfolio - Interactive Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  // Update current year in footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* -------------------------------------------------------------------------
     1. Dynamic Typing Effect in Hero Section
     ------------------------------------------------------------------------- */
  const roles = [
    'Full-Stack Web Apps',
    'Modern React Frontends',
    'Scalable Node & Express APIs',
    'Python Backend Pipelines',
    'Fast, Responsive Websites'
  ];

  const typingTarget = document.getElementById('typingText');
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingDelay = 100;

  function typeEffect() {
    if (!typingTarget) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingTarget.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingDelay = 50;
    } else {
      typingTarget.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingDelay = 110;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      // Pause at complete word
      typingDelay = 2200;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingDelay = 400;
    }

    setTimeout(typeEffect, typingDelay);
  }

  typeEffect();

  /* -------------------------------------------------------------------------
     2. Dark / Light Theme Toggle
     ------------------------------------------------------------------------- */
  const themeToggle = document.getElementById('themeToggle');
  const htmlRoot = document.documentElement;

  // Check saved theme or default to dark
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  htmlRoot.setAttribute('data-theme', savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = htmlRoot.getAttribute('data-theme');
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlRoot.setAttribute('data-theme', nextTheme);
      localStorage.setItem('portfolio-theme', nextTheme);
      showToast(`Switched to ${nextTheme} theme`);
    });
  }

  /* -------------------------------------------------------------------------
     3. Mobile Navigation Menu Toggle
     ------------------------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when clicking any nav link
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  /* -------------------------------------------------------------------------
     4. ScrollSpy: Highlight active section in navigation
     ------------------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const allNavLinks = document.querySelectorAll('.nav-links .nav-link');

  function highlightNavOnScroll() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        allNavLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNavOnScroll);

  /* -------------------------------------------------------------------------
     5. Project Category Filtering
     ------------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category') || '';
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
        }
      });
    });
  });

  /* -------------------------------------------------------------------------
     6. FAQ Accordion Toggle
     ------------------------------------------------------------------------- */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        // Close others
        faqItems.forEach(otherItem => otherItem.classList.remove('active'));
        // Toggle current
        if (!isOpen) {
          item.classList.add('active');
        }
      });
    }
  });

  // Open first FAQ by default
  if (faqItems.length > 0) {
    faqItems[0].classList.add('active');
  }

  /* -------------------------------------------------------------------------
     7. Email Copy to Clipboard & Toast Notification
     ------------------------------------------------------------------------- */
  const copyEmailQuickBtn = document.getElementById('copyEmailQuickBtn');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const displayEmail = document.getElementById('displayEmail');
  const emailText = displayEmail ? displayEmail.textContent.trim() : 'binshuck@gmail.com';

  function copyToClipboard(text, customMessage) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(customMessage || 'Email copied to clipboard!');
    }).catch(() => {
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      showToast(customMessage || 'Email copied to clipboard!');
    });
  }

  if (copyEmailQuickBtn) {
    copyEmailQuickBtn.addEventListener('click', (e) => {
      e.preventDefault();
      copyToClipboard(emailText, 'Copied: ' + emailText);
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      copyToClipboard(emailText, 'Copied: ' + emailText);
    });
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    toast.classList.remove('hidden');

    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => {
      toast.classList.add('hidden');
    }, 3200);
  }

  /* -------------------------------------------------------------------------
     8. Client Project Inquiry Form (Mailto & WhatsApp Direct)
     ------------------------------------------------------------------------- */
  const contactForm = document.getElementById('projectContactForm');
  const formSuccessMessage = document.getElementById('formSuccessMessage');
  const whatsappDirectBtn = document.getElementById('whatsappDirectBtn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('clientName').value.trim();
      const email = document.getElementById('clientEmail').value.trim();
      const service = document.getElementById('projectType').value;
      const message = document.getElementById('projectMessage').value.trim();

      const subject = encodeURIComponent(`Project Inquiry: ${service} - From ${name}`);
      const body = encodeURIComponent(
        `Hi Binshad,\n\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Service Needed: ${service}\n\n` +
        `Project Details:\n${message}\n\n` +
        `Looking forward to hearing from you!`
      );

      // Open mail client
      window.location.href = `mailto:${emailText}?subject=${subject}&body=${body}`;

      // Show user feedback
      if (formSuccessMessage) {
        formSuccessMessage.classList.remove('hidden');
      }
      showToast('Opening your email client...');
    });
  }

  if (whatsappDirectBtn) {
    whatsappDirectBtn.addEventListener('click', () => {
      const name = document.getElementById('clientName') ? document.getElementById('clientName').value.trim() : '';
      const service = document.getElementById('projectType') ? document.getElementById('projectType').value : 'Web Development';
      const message = document.getElementById('projectMessage') ? document.getElementById('projectMessage').value.trim() : '';

      let text = `Hi Binshad! `;
      if (name) text += `I'm ${name}. `;
      text += `I'm interested in ${service}. `;
      if (message) text += `Project note: ${message}`;

      const whatsappUrl = `https://wa.me/918089503675?text=${encodeURIComponent(text)}`;
      window.open(whatsappUrl, '_blank');
      showToast('Redirecting to WhatsApp...');
    });
  }
});
