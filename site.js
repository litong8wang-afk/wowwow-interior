(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? '開啟選單' : '關閉選單');
      nav.classList.toggle('is-open', !open);
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '開啟選單');
      nav.classList.remove('is-open');
    }));
  }
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
  const consultationForm = document.querySelector('#consultation-form');
  const formStatus = document.querySelector('#form-status');
  if (consultationForm && formStatus) {
    consultationForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const submitButton = consultationForm.querySelector('[type="submit"]');
      const originalText = submitButton.innerHTML;
      submitButton.disabled = true;
      submitButton.firstChild.textContent = '傳送中… ';
      formStatus.dataset.state = '';
      formStatus.textContent = '';
      try {
        const response = await fetch(consultationForm.action, {
          method: 'POST',
          body: new FormData(consultationForm),
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error('form submission failed');
        consultationForm.reset();
        formStatus.dataset.state = 'success';
        formStatus.textContent = '諮詢已送出，謝謝。窩窩會盡快回覆。';
        formStatus.focus();
      } catch (error) {
        formStatus.dataset.state = 'error';
        formStatus.textContent = '目前無法送出，請稍後再試，或直接使用 LINE 聯絡窩窩。';
      } finally {
        submitButton.disabled = false;
        submitButton.innerHTML = originalText;
      }
    });
  }})();
