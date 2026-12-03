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

  function readStorage(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value === null ? fallback : value;
    } catch (error) {
      return fallback;
    }
  }

  // Contador do carrinho
  const cart = readStorage('nexformCart', []);
  const count = Array.isArray(cart)
    ? cart.reduce(function (sum, item) {
        return sum + (Number(item.qty) || 0);
      }, 0)
    : 0;

  document.querySelectorAll('[data-cart-count]').forEach(function (el) {
    el.textContent = String(count);
  });

  // Nome do cliente logado
  const user = readStorage('nexformUser', null);
  const userLink = document.querySelector('[data-user-link]');
  if (userLink && user && user.name) {
    userLink.textContent = String(user.name).split(' ')[0];
    userLink.classList.add('is-logged');
    userLink.title = 'Conta de ' + user.name;
  }

  // Formulário de contato (demonstração)
  const form = document.getElementById('contact-form');
  const note = document.getElementById('form-note');
  if (form && note) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      note.textContent = 'Mensagem enviada! Vamos responder o mais rápido possível.';
      form.reset();
    });
  }
})();
