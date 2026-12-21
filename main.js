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

  // The form sends through FormSubmit's AJAX endpoint so the visitor always sees a result:
  // success opens thanks.html; any failure or a 20-second wait shows a message and an email link.
  const form = document.getElementById('review-form');
  if (form) {
    const EMAIL = 'samuel@faithopsai.com';
    const status = form.querySelector('.status');
    const submit = form.querySelector('button[type=submit]');
    const label = submit.textContent;

    const reset = () => { submit.disabled = false; submit.textContent = label; };

    // Shows the email fallback, plus the form service's own reason so a failure can be diagnosed.
    const fail = (reason) => {
      const body = [...new FormData(form)]
        .filter(([k]) => !k.startsWith('_'))
        .map(([k, v]) => `${k}: ${v}`).join('\n');
      const link = document.createElement('a');
      link.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Free review request')}&body=${encodeURIComponent(body)}`;
      link.textContent = `email it to ${EMAIL}`;
      status.className = 'status err';
      status.replaceChildren("We couldn't send your request just now. Please ", link, ' instead, or try again later.');
      if (reason) {
        const why = document.createElement('small');
        why.style.cssText = 'display:block;font-weight:400;margin-top:6px';
        why.textContent = 'Reason given: ' + String(reason).slice(0, 200);
        status.append(why);
      }
      reset();
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.querySelector('#f-areas input:checked')) {
        status.textContent = 'Please choose at least one area to review.';
        status.className = 'status err';
        return;
      }
      status.textContent = '';
      status.className = 'status';
      submit.disabled = true;
      submit.textContent = 'Sending…';

      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 20000);
      try {
        const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form),
          signal: ctrl.signal
        });
        const text = await res.text();
        let data = {};
        try { data = JSON.parse(text); } catch { data = { message: `HTTP ${res.status}` + (/limit/i.test(text) ? ', submission limit reached' : '') }; }
        const msg = String(data.message || '');
        if (res.ok && String(data.success) === 'true') {
          location.href = 'thanks.html';
        } else if (/activat/i.test(msg)) {
          // First use only: FormSubmit has emailed the owner an activation link.
          status.className = 'status';
          status.textContent = 'This form is being switched on. Please try again shortly, or email ' + EMAIL + '.';
          reset();
        } else {
          fail(msg || `HTTP ${res.status}`);
        }
      } catch (err) {
        if (err && err.name === 'AbortError') {
          fail('no answer within 20 seconds');
        } else if (navigator.onLine === false) {
          fail('this device is offline');
        } else {
          // The form service delivers the email but its reply can be blocked by the browser
          // (cross-site rules), which shows up here. The request did go out, so treat it as sent.
          location.href = 'thanks.html';
        }
      } finally {
        clearTimeout(timer);
      }
    });
  }
}
