(function () {
  if (typeof window.NEXFORM_getProduct !== 'function') return;

  const params = new URLSearchParams(window.location.search);
  const product = window.NEXFORM_getProduct(params.get('id') || 'homem-de-ferro');
  if (!product) return;

  const titleEl = document.getElementById('product-title');
  const summaryEl = document.getElementById('product-summary');
  const tagEl = document.getElementById('product-tag');
  const priceEl = document.getElementById('product-price');
  const descEl = document.getElementById('product-description');
  const linkEl = document.getElementById('project-contact-link');
  const addEl = document.getElementById('product-add');
  const viewerEl = document.getElementById('product-viewer');

  if (titleEl) titleEl.textContent = product.title;
  if (summaryEl) summaryEl.textContent = product.summary;
  if (tagEl) tagEl.textContent = product.tag;
  if (descEl) descEl.textContent = product.description;
  if (document.title) document.title = product.title + ' | NEXFORM';

  if (priceEl) {
    priceEl.textContent = product.priceLabel
      ? product.priceLabel
      : Number(product.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  if (addEl) {
    addEl.setAttribute('data-add-to-cart', product.id);
  }

  if (viewerEl) {
    viewerEl.setAttribute('src', product.model);
    viewerEl.setAttribute('alt', product.title + ' em visualização 3D');
  }

  const backEl = document.querySelector('.back-link');
  if (backEl && product.category) {
    backEl.href = 'catalogo.html?categoria=' + encodeURIComponent(product.category);
  }

  if (linkEl) {
    linkEl.href = 'contato.html';
    linkEl.addEventListener('click', function () {
      try {
        sessionStorage.setItem('nexformProjectInterest', product.title);
      } catch (error) {
        // ignore storage errors
      }
    });
  }
})();
