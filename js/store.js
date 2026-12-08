(function () {
  const CART_KEY = 'nexformCart';
  const USER_KEY = 'nexformUser';
  const LEGACY_IDS = {
    ironman: 'homem-de-ferro',
    ironside: 'medalha-iron-side',
    medalhabaron: 'medalha-barao',
    medalhaegito: 'medalha-egito',
    medalhasnake: 'medalha-snake',
    sorigor: 'sor-igor'
  };

  function products() {
    return window.NEXFORM_PRODUCTS || [];
  }

  function findProduct(id) {
    return products().find(function (product) {
      return product.id === id;
    });
  }

  function formatMoney(value) {
    return Number(value).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }

  function priceLabel(product) {
    if (product.priceLabel) return product.priceLabel;
    return formatMoney(product.price);
  }

  function isQuote(product) {
    return Boolean(product.priceLabel) || !product.price;
  }

  function readCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      if (!Array.isArray(raw)) return [];
      const merged = [];
      raw.forEach(function (entry) {
        const id = LEGACY_IDS[entry.id] || entry.id;
        if (!id) return;
        const existing = merged.find(function (item) {
          return item.id === id;
        });
        if (existing) {
          existing.qty = (Number(existing.qty) || 0) + (Number(entry.qty) || 0);
        } else {
          merged.push({ id: id, qty: Number(entry.qty) || 0 });
        }
      });
      return merged;
    } catch (error) {
      return [];
    }
  }

  function writeCart(cart) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      // ignore storage errors
    }
    updateCount();
  }

  function countItems(cart) {
    return cart.reduce(function (sum, item) {
      return sum + (Number(item.qty) || 0);
    }, 0);
  }

  function updateCount() {
    const total = countItems(readCart());
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.textContent = String(total);
    });
  }

  function addItem(id, qty) {
    const quantity = qty || 1;
    const cart = readCart();
    const item = cart.find(function (entry) {
      return entry.id === id;
    });

    if (item) {
      item.qty = (Number(item.qty) || 0) + quantity;
    } else {
      cart.push({ id: id, qty: quantity });
    }

    writeCart(cart);
  }

  function changeQty(id, delta) {
    const cart = readCart();
    const item = cart.find(function (entry) {
      return entry.id === id;
    });
    if (!item) return;

    item.qty = (Number(item.qty) || 0) + delta;
    const next = cart.filter(function (entry) {
      return Number(entry.qty) > 0;
    });
    writeCart(next);
    renderCartPage();
  }

  function removeItem(id) {
    writeCart(readCart().filter(function (entry) {
      return entry.id !== id;
    }));
    renderCartPage();
  }

  /* ---------- Loja ---------- */

  function storeCard(product) {
    const href = 'produto.html?id=' + encodeURIComponent(product.id);
    return [
      '<article class="store-card interactive-card">',
      '  <a class="store-media" href="' + href + '" aria-label="Ver ' + product.title + '">',
      '    <img src="' + product.image + '" alt="' + product.title + '" loading="lazy">',
      '  </a>',
      '  <div class="store-body">',
      '    <p class="catalog-tag">' + product.tag + '</p>',
      '    <h2><a href="' + href + '">' + product.title + '</a></h2>',
      '    <p class="store-price">' + priceLabel(product) + '</p>',
      '    <p class="store-summary">' + product.summary + '</p>',
      '    <div class="store-actions">',
      '      <button class="btn btn-primary btn-small" type="button" data-add-to-cart="' + product.id + '">Adicionar</button>',
      '      <a class="btn btn-secondary btn-small" href="' + href + '">Ver 3D</a>',
      '    </div>',
      '  </div>',
      '</article>'
    ].join('');
  }

  function renderStore() {
    const grid = document.getElementById('store-grid');
    if (!grid) return;
    grid.innerHTML = products().map(storeCard).join('');
  }

  /* ---------- Carrinho ---------- */

  function cartItem(product, item) {
    const quantity = Number(item.qty) || 1;
    const subtotal = isQuote(product) ? 'Sob consulta' : formatMoney(product.price * quantity);

    return [
      '<article class="cart-item">',
      '  <img src="' + product.image + '" alt="' + product.title + '">',
      '  <div class="cart-item-info">',
      '    <h3>' + product.title + '</h3>',
      '    <p class="cart-item-price">' + priceLabel(product) + ' · Subtotal: ' + subtotal + '</p>',
      '    <div class="qty-controls">',
      '      <button class="qty-btn" type="button" data-qty="down" data-id="' + product.id + '" aria-label="Diminuir quantidade">−</button>',
      '      <span class="qty-value">' + quantity + '</span>',
      '      <button class="qty-btn" type="button" data-qty="up" data-id="' + product.id + '" aria-label="Aumentar quantidade">+</button>',
      '    </div>',
      '  </div>',
      '  <div class="cart-item-actions">',
      '    <span>' + subtotal + '</span>',
      '    <button class="remove-btn" type="button" data-remove="' + product.id + '">Remover</button>',
      '  </div>',
      '</article>'
    ].join('');
  }

  function renderCartPage() {
    const root = document.getElementById('cart-root');
    if (!root) return;

    const cart = readCart();
    const valid = cart
      .map(function (item) {
        return { item: item, product: findProduct(item.id) };
      })
      .filter(function (entry) {
        return entry.product;
      });

    if (!valid.length) {
      root.innerHTML = [
        '<div class="empty-state">',
        '  <p>Seu carrinho está vazio.</p>',
        '  <a class="btn btn-primary" href="loja.html">Ir para a loja</a>',
        '</div>'
      ].join('');
      return;
    }

    let total = 0;
    let hasQuote = false;

    const itemsHtml = valid.map(function (entry) {
      if (isQuote(entry.product)) {
        hasQuote = true;
      } else {
        total += entry.product.price * (Number(entry.item.qty) || 1);
      }
      return cartItem(entry.product, entry.item);
    }).join('');

    root.innerHTML = [
      '<div class="cart-layout">',
      '  <div class="cart-list">' + itemsHtml + '</div>',
      '  <aside class="cart-summary">',
      '    <h2>Resumo</h2>',
      '    <div class="summary-row"><span>Itens</span><span>' + countItems(readCart()) + '</span></div>',
      '    <div class="summary-row"><span>Frete</span><span>A combinar</span></div>',
      '    <div class="summary-total"><span>Total</span><span>' + (hasQuote && total === 0 ? 'Sob consulta' : formatMoney(total)) + '</span></div>',
      hasQuote ? '    <p class="cart-note">Itens com valor “Sob consulta” serão orçados separadamente pela equipe.</p>' : '',
      '    <button class="btn btn-primary" type="button" data-checkout>Finalizar pedido</button>',
      '    <p class="cart-message" id="cart-message"></p>',
      '  </aside>',
      '</div>'
    ].join('');
  }

  /* ---------- Login ---------- */

  function readUser() {
    try {
      const raw = JSON.parse(localStorage.getItem(USER_KEY) || 'null');
      return raw && raw.name ? raw : null;
    } catch (error) {
      return null;
    }
  }

  function setupLogin() {
    const form = document.getElementById('login-form');
    if (!form) return;

    const status = document.getElementById('login-status');
    const logoutBtn = document.getElementById('logout-btn');
    const user = readUser();

    if (status && user) {
      status.textContent = 'Você está conectado como ' + user.name + ' (' + user.email + ').';
      status.hidden = false;
    }

    if (logoutBtn) {
      logoutBtn.hidden = !user;
      logoutBtn.addEventListener('click', function () {
        try {
          localStorage.removeItem(USER_KEY);
        } catch (error) {
          // ignore storage errors
        }
        window.location.reload();
      });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const name = form.elements.nome.value.trim();
      const email = form.elements.email.value.trim();
      if (!name || !email) return;

      try {
        localStorage.setItem(USER_KEY, JSON.stringify({ name: name, email: email }));
      } catch (error) {
        // ignore storage errors
      }

      const params = new URLSearchParams(window.location.search);
      const next = params.get('next');
      const destination = next && /^(carrinho|loja)\.html$/.test(next) ? next : 'loja.html';
      window.location.href = destination;
    });
  }

  /* ---------- Eventos ---------- */

  document.addEventListener('click', function (event) {
    const addBtn = event.target.closest('[data-add-to-cart]');
    if (addBtn) {
      const id = addBtn.getAttribute('data-add-to-cart');
      if (!id) return;

      addItem(id, 1);

      const original = addBtn.textContent;
      addBtn.textContent = 'Adicionado!';
      addBtn.disabled = true;
      window.setTimeout(function () {
        addBtn.textContent = original;
        addBtn.disabled = false;
      }, 1200);
      return;
    }

    const qtyBtn = event.target.closest('[data-qty]');
    if (qtyBtn) {
      const id = qtyBtn.getAttribute('data-id');
      const direction = qtyBtn.getAttribute('data-qty');
      if (id) changeQty(id, direction === 'up' ? 1 : -1);
      return;
    }

    const removeBtn = event.target.closest('[data-remove]');
    if (removeBtn) {
      const id = removeBtn.getAttribute('data-remove');
      if (id) removeItem(id);
      return;
    }

    const checkoutBtn = event.target.closest('[data-checkout]');
    if (checkoutBtn) {
      if (!readUser()) {
        window.location.href = 'login.html?next=carrinho.html';
        return;
      }
      const message = document.getElementById('cart-message');
      if (message) {
        message.textContent = 'Pedido registrado como demonstração. Entraremos em contato para confirmar valores, frete e pagamento.';
      }
    }
  });

  // Inicialização
  updateCount();
  renderStore();
  renderCartPage();
  setupLogin();
})();
