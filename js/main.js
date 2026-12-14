(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Destaca a página atual no menu
  const page = document.body.dataset.page;
  document.querySelectorAll('.main-nav a[data-nav]').forEach(function (link) {
    if (link.dataset.nav === page) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });

  // Menu mobile
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Formulário de contato (demonstração)
  const form = document.getElementById('contact-form');
  const note = document.getElementById('form-note');
  const message = document.getElementById('mensagem');

  // Pré-preenche a mensagem quando o visitante vem de um projeto do catálogo
  const params = new URLSearchParams(window.location.search);
  const project = params.get('projeto');
  if (message && !message.value && project) {
    message.value = 'Olá! Tenho interesse em um projeto parecido com "' + project + '". Podemos conversar sobre referências, medidas e prazo?';
  }

  if (form && note) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      note.textContent = 'Mensagem enviada! Vamos responder o mais rápido possível.';
      form.reset();
    });
  }
})();
