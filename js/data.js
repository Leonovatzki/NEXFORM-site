window.NEXFORM_PRODUCTS = [
  {
    id: 'ironman',
    title: 'Homem de Ferro',
    tag: 'Action figure personalizada',
    category: 'action-figure',
    price: 189,
    image: 'imagens/ironman.jpg',
    model: 'modelos/ironman.glb',
    summary: 'Action figure personalizada inspirada no Homem de Ferro, com foco em pose, detalhes e preparo para impressão 3D.',
    description: 'Modelagem desenvolvida para destacar volumes, armadura e presença visual. Pode ser adaptada em escala, partes e acabamento conforme o objetivo do projeto.'
  },
  {
    id: 'gohan',
    title: 'Gohan',
    tag: 'Action figure personalizada',
    category: 'action-figure',
    price: 179,
    image: 'imagens/gohan.jpg',
    model: 'modelos/gohan.glb',
    summary: 'Action figure personalizada do Gohan, pensada para boa leitura visual e produção em 3D.',
    description: 'Projeto focado em caracterização, proporções e detalhes que funcionam bem na impressão. Pode ser ajustado em tamanho, pose e acabamento conforme sua necessidade.'
  },
  {
    id: 'bridao',
    title: 'Bridão',
    tag: 'Enfeites técnicos',
    category: 'enfeite-tecnico',
    price: 89,
    image: 'imagens/bridao.jpg',
    model: 'modelos/bridao.glb',
    summary: 'Peça técnica/enfeite desenvolvido com atenção à forma, aplicação e viabilidade de produção.',
    description: 'Modelo voltado para uso funcional/decorativo técnico, considerando dimensões, detalhes e o propósito da peça no projeto final.'
  },
  {
    id: 'medalhaside',
    title: 'Botão Iron Side',
    tag: 'Enfeites técnicos',
    category: 'enfeite-tecnico',
    price: 79,
    image: 'imagens/ironside.jpg',
    model: 'modelos/medalhaside.glb',
    summary: 'Peça técnica/enfeite personalizada (Botão Iron Side), desenvolvida para aplicação específica e produção sob medida.',
    description: 'Projeto com foco em detalhe, proporção e funcionalidade/estética do item. Pode ser adaptado conforme necessidade de uso, fixação ou acabamento.'
  },
  {
    id: 'miniatura-personalizada',
    title: 'Monte a sua miniatura',
    tag: 'Serviço personalizado',
    category: 'personalizado',
    price: 0,
    priceLabel: 'Sob consulta',
    storeOnly: true,
    image: 'imagens/gohan.jpg',
    model: 'modelos/gohan.glb',
    summary: 'Escolha referências, pose e detalhes para criar uma miniatura personalizada do seu jeito.',
    description: 'Conte quem ou o que você quer transformar em miniatura, envie referências e defina o tamanho desejado. A NEXFORM avalia a viabilidade, sugere ajustes e monta o projeto com você.'
  }
];

window.NEXFORM_getProduct = function (id) {
  const products = window.NEXFORM_PRODUCTS || [];
  return products.find(function (product) { return product.id === id; }) || products[0];
};
