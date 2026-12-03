(function () {
  const grid = document.getElementById('catalog-grid');
  if (!grid) return;

  const products = (window.NEXFORM_PRODUCTS || []).filter(function (product) {
    return !product.storeOnly;
  });

  grid.innerHTML = products.map(function (product) {
    const href = 'produto.html?id=' + encodeURIComponent(product.id);
    return [
      '<article class="catalog-card interactive-card">',
      '  <a class="catalog-media" href="' + href + '" aria-label="Ver ' + product.title + '">',
      '    <img src="' + product.image + '" alt="' + product.title + '" loading="lazy">',
      '  </a>',
      '  <div class="catalog-body">',
      '    <p class="catalog-tag">' + product.tag + '</p>',
      '    <h2><a href="' + href + '">' + product.title + '</a></h2>',
      '  </div>',
      '</article>'
    ].join('');
  }).join('');
})();
