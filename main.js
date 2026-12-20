/* =============================================
   FAITHOPS AI - SITE SCRIPT
   ============================================= */

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

links.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Free review form (FormSubmit). Submits as a normal POST so the
// documents go along as attachments; FormSubmit then redirects to thanks.html.
const form = document.getElementById('check-form');
const status = form.querySelector('.form-status');
const submit = form.querySelector('button[type=submit]');

form.addEventListener('submit', (e) => {
  if (!form.querySelector('.choices input:checked')) {
    e.preventDefault();
    status.textContent = 'Please choose at least one area to review.';
    status.className = 'form-status err';
    return;
  }

  const files = form.querySelector('#f-bills').files;
  for (const file of files) {
    if (file.type && file.type !== 'application/pdf') {
      e.preventDefault();
      status.textContent = `"${file.name}" is not a PDF. Please upload documents as PDFs.`;
      status.className = 'form-status err';
      return;
    }
  }

  status.textContent = '';
  submit.disabled = true;
  submit.textContent = 'Sending…';
});

// Re-enable the button if the visitor comes back with the browser's Back button
window.addEventListener('pageshow', () => {
  submit.disabled = false;
  submit.textContent = 'Start my free review';
});
