const form = document.querySelector('#quote');
document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => { form.elements.Service.value = link.dataset.service; }));
form.addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#summary').value = [...new FormData(form)].map(([key,value]) => `${key}: ${value}`).join('\n');
  document.querySelector('#result').hidden = false;
  document.querySelector('#summary').focus();
});
