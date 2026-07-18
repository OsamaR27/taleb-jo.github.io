// ============================================
//   TALEB — Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // ---------- Mobile Nav ----------
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
    });

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mobileNav.classList.remove('open'));
    });
  }

  // ---------- Navbar scroll effect ----------
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        navbar.style.boxShadow = '0 4px 24px rgba(0,0,0,0.2)';
      } else {
        navbar.style.boxShadow = 'none';
      }
    });
  }

  // ---------- Sign Up page logic ----------
  const choiceSection = document.getElementById('signup-choice');
  const studentSection = document.getElementById('student-form-section');
  const companySection = document.getElementById('company-form-section');

  function showStudentForm() {
    if (!choiceSection || !studentSection) return;
    choiceSection.style.display = 'none';
    companySection && (companySection.style.display = 'none');
    studentSection.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showCompanyForm() {
    if (!choiceSection || !companySection) return;
    choiceSection.style.display = 'none';
    studentSection && (studentSection.style.display = 'none');
    companySection.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showChoice() {
    if (!choiceSection) return;
    studentSection && (studentSection.style.display = 'none');
    companySection && (companySection.style.display = 'none');
    choiceSection.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Choice cards
  const studentChoiceBtn = document.getElementById('choose-student');
  const companyChoiceBtn = document.getElementById('choose-company');
  if (studentChoiceBtn) studentChoiceBtn.addEventListener('click', showStudentForm);
  if (companyChoiceBtn) companyChoiceBtn.addEventListener('click', showCompanyForm);

  // Back buttons
  document.querySelectorAll('.form-back').forEach(btn => {
    btn.addEventListener('click', showChoice);
  });

  // Check URL hash for direct linking (e.g. signup.html#student)
  if (window.location.hash === '#student') showStudentForm();
  if (window.location.hash === '#company') showCompanyForm();

  // ---------- Formspree form submissions ----------
  async function handleFormSubmit(formEl, successEl) {
    const submitBtn = formEl.querySelector('.form-submit');
    const originalText = submitBtn.textContent;

    submitBtn.textContent = 'Submitting...';
    submitBtn.disabled = true;

    const data = new FormData(formEl);

    try {
      const res = await fetch(formEl.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        formEl.style.display = 'none';
        successEl.style.display = 'block';
      } else {
        submitBtn.textContent = 'Something went wrong — try again';
        submitBtn.style.background = '#FC8181';
        submitBtn.disabled = false;
        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.style.background = '';
        }, 3000);
      }
    } catch (err) {
      submitBtn.textContent = 'Network error — try again';
      submitBtn.disabled = false;
      setTimeout(() => { submitBtn.textContent = originalText; }, 3000);
    }
  }

  const studentForm = document.getElementById('student-form');
  const studentSuccess = document.getElementById('student-success');
  if (studentForm && studentSuccess) {
    studentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleFormSubmit(studentForm, studentSuccess);
    });
  }

  const companyForm = document.getElementById('company-form');
  const companySuccess = document.getElementById('company-success');
  if (companyForm && companySuccess) {
    companyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleFormSubmit(companyForm, companySuccess);
    });
  }

  // ---------- Jobs page filter (UI only) ----------
  const categoryFilter = document.getElementById('filter-category');
  const searchFilter = document.getElementById('filter-search');
  const jobCards = document.querySelectorAll('.job-list-card');

  function filterJobs() {
    const cat = categoryFilter ? categoryFilter.value.toLowerCase() : '';
    const q = searchFilter ? searchFilter.value.toLowerCase() : '';

    jobCards.forEach(card => {
      const title = card.dataset.title || '';
      const category = card.dataset.category || '';
      const matchesCat = !cat || category === cat;
      const matchesQ = !q || title.includes(q) || category.includes(q);
      card.style.display = matchesCat && matchesQ ? '' : 'none';
    });
  }

  if (categoryFilter) categoryFilter.addEventListener('change', filterJobs);
  if (searchFilter) searchFilter.addEventListener('input', filterJobs);

  // ---------- Animate on scroll ----------
  const animateEls = document.querySelectorAll('.step-card, .job-card, .for-who-card, .testimonial-card, .job-list-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  animateEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

});
