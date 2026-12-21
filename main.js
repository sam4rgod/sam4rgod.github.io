// FaithOps AI: menu, footer year and review form checks
{
  const toggle = document.querySelector('.toggle');
  const menu = document.getElementById('menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // The form posts to FormSubmit, which emails the request and any PDFs, then opens thanks.html.
  const form = document.getElementById('review-form');
  if (form) {
    const status = form.querySelector('.status');
    const submit = form.querySelector('button[type=submit]');
    form.addEventListener('submit', (e) => {
      if (!form.querySelector('#f-areas input:checked')) {
        e.preventDefault();
        status.textContent = 'Please choose at least one area to review.';
        status.className = 'status err';
        return;
      }
      for (const file of form.querySelector('#f-files').files) {
        if (file.type && file.type !== 'application/pdf') {
          e.preventDefault();
          status.textContent = `"${file.name}" is not a PDF. Please upload documents as PDFs.`;
          status.className = 'status err';
          return;
        }
      }
      status.textContent = '';
      submit.disabled = true;
      submit.textContent = 'Sending…';
    });
    addEventListener('pageshow', () => {
      submit.disabled = false;
      submit.textContent = 'Request my free review';
    });
  }
}
