const flavorButtons = [...document.querySelectorAll('[data-flavor]')];
const currentFlavor = document.querySelector('[data-request-flavour]');
if (flavorButtons.length) {
  flavorButtons.forEach((button) => button.addEventListener('click', () => {
    flavorButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('is-selected', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    document.querySelectorAll('[data-pouch-flavour]').forEach((item) => { item.textContent = button.dataset.flavor.toUpperCase(); });
    if (currentFlavor) currentFlavor.textContent = button.dataset.flavor;
  }));
}

const requestDialog = document.querySelector('[data-request-dialog]');
const requestForm = document.querySelector('[data-request-form]');
const openRequest = document.querySelector('[data-request-open]');
const closeRequest = document.querySelector('[data-request-close]');
if (requestDialog && openRequest) {
  openRequest.addEventListener('click', () => {
    requestDialog.showModal();
    requestDialog.querySelector('input[type="email"]').focus();
  });
  closeRequest?.addEventListener('click', () => requestDialog.close());
  requestDialog.addEventListener('click', (event) => {
    if (event.target === requestDialog) requestDialog.close();
  });
}

if (requestForm) {
  requestForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!requestForm.reportValidity()) return;
    const success = requestForm.querySelector('[data-request-success]');
    success.hidden = false;
    requestForm.querySelector('button[type="submit"]').disabled = true;
    requestForm.querySelector('button[type="submit"]').textContent = 'Request noted';
  });
}
