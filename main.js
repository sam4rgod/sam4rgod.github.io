// FaithOps AI: menu, footer year and review form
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

  // The form posts straight to FormSubmit, which emails the request and then opens thanks.html.
  // This script only checks that an area is ticked and shows that sending is under way.
  const form = document.getElementById('review-form');
  if (form) {
    const status = form.querySelector('.status');
    const submit = form.querySelector('button[type=submit]');
    const label = submit.textContent;

    form.addEventListener('submit', (e) => {
      if (!form.querySelector('#f-areas input:checked')) {
        e.preventDefault();
        status.textContent = 'Please choose at least one area to review.';
        status.className = 'status err';
        return;
      }
      status.className = 'status';
      status.textContent = 'Sending. This can take up to a minute, please keep this page open.';
      submit.textContent = 'Sending…';
    });

    addEventListener('pageshow', () => {
      submit.textContent = label;
      status.textContent = '';
    });
  }
}
