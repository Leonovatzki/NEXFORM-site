(function () {
  const grid = document.getElementById('catalog-grid');
  if (!grid) return;

  const tabsEl = document.getElementById('catalog-tabs');
  const descEl = document.getElementById('catalog-tab-desc');
  const categories = window.NEXFORM_CATEGORIES || [];
  const products = window.NEXFORM_PRODUCTS || [];

  if (!categories.length) return;

  const params = new URLSearchParams(window.location.search);
  const requested = params.get('categoria');
  let active = categories.some(function (category) {
    return category.id === requested;
  }) ? requested : categories[0].id;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function productsFor(categoryId) {
    return products.filter(function (product) {
      return product.category === categoryId;
    });
  }

  function card(product) {
    const href = 'produto.html?id=' + encodeURIComponent(product.id);
    const title = escapeHtml(product.title);
    return [
      '<article class="catalog-card interactive-card">',
      '  <a class="catalog-media" href="' + href + '" aria-label="Ver ' + title + ' em 3D">',
      '    <img src="' + product.image + '" alt="' + title + '" loading="lazy">',
      '    <span class="catalog-media-badge">Ver em 3D</span>',
      '  </a>',
      '  <div class="catalog-body">',
      '    <p class="catalog-tag">' + escapeHtml(product.tag) + '</p>',
      '    <h2><a href="' + href + '">' + title + '</a></h2>',
      '  </div>',
      '</article>'
    ].join('');
  }

  function updateUrl() {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('categoria', active);
      window.history.replaceState(null, '', url);
    } catch (error) {
      // ignore history errors
    }
  }

  function renderTabState() {
    tabsEl.querySelectorAll('[data-category]').forEach(function (tab) {
      const isActive = tab.getAttribute('data-category') === active;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
      tab.tabIndex = isActive ? 0 : -1;
    });

    const category = categories.find(function (item) {
      return item.id === active;
    });

    if (descEl && category) {
      descEl.textContent = category.description;
    }

    grid.setAttribute('aria-labelledby', 'tab-' + active);

    const list = productsFor(active);
    if (!list.length) {
      if (active === 'personalizado') {
        grid.innerHTML = [
          '<article class="catalog-cta">',
          '  <p class="eyebrow">Projeto sob medida</p>',
          '  <h2>Monte o seu projeto com a LN Design.</h2>',
          '  <p>Envie referências, um rascunho ou fotos. A gente desenvolve a modelagem 3D do zero, com ajustes de detalhe, escala e viabilidade antes da produção.</p>',
          '  <a class="btn btn-primary" href="contato.html">Começar meu projeto</a>',
          '</article>'
        ].join('');
      } else {
        grid.innerHTML = '<p class="catalog-empty">Nenhum projeto nesta categoria por enquanto.</p>';
      }
      return;
    }

    grid.innerHTML = list.map(card).join('');
  }

  function activate(categoryId, moveFocus) {
    if (!categories.some(function (category) { return category.id === categoryId; })) return;
    active = categoryId;
    updateUrl();
    renderTabState();

    if (moveFocus && tabsEl) {
      const tab = tabsEl.querySelector('[data-category="' + categoryId + '"]');
      if (tab) tab.focus();
    }
  }

  function renderTabs() {
    if (!tabsEl) return;
    tabsEl.innerHTML = categories.map(function (category) {
      return [
        '<button class="catalog-tab" type="button" role="tab"',
        ' id="tab-' + category.id + '"',
        ' data-category="' + category.id + '"',
        ' aria-controls="catalog-grid" aria-selected="false" tabindex="-1">',
        escapeHtml(category.label),
        '</button>'
      ].join('');
    }).join('');

    tabsEl.addEventListener('click', function (event) {
      const tab = event.target.closest('[data-category]');
      if (!tab) return;
      activate(tab.getAttribute('data-category'), false);
    });

    tabsEl.addEventListener('keydown', function (event) {
      const tab = event.target.closest('[data-category]');
      if (!tab) return;

      const index = categories.findIndex(function (category) {
        return category.id === tab.getAttribute('data-category');
      });
      if (index === -1) return;

      let nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % categories.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + categories.length) % categories.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = categories.length - 1;
      if (nextIndex === null) return;

      event.preventDefault();
      activate(categories[nextIndex].id, true);
    });
  }

  renderTabs();
  renderTabState();
})();
