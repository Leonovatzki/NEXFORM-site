(function () {
  const projects = {
    ironman: {
      title: 'Homem de Ferro',
      tag: 'Action figure personalizada',
      summary: 'Action figure personalizada inspirada no Homem de Ferro, com foco em pose, detalhes e preparo para impressão 3D.',
      description: 'Modelagem desenvolvida para destacar volumes, armadura e presença visual. Pode ser adaptada em escala, partes e acabamento conforme o objetivo do projeto.',
      points: [
        'Escala e pose definidas no briefing',
        'Ajustes de detalhes para impressão',
        'Opções de partes, base e acabamento conforme necessidade'
      ],
      image: 'imagens/ironman.jpg',
      modelSrc: 'modelos/ironman.glb'
    },
    gohan: {
      title: 'Gohan',
      tag: 'Action figure personalizada',
      summary: 'Action figure personalizada do Gohan, pensada para boa leitura visual e produção em 3D.',
      description: 'Projeto focado em caracterização, proporções e detalhes que funcionam bem na impressão. Pode ser ajustado em tamanho, pose e acabamento conforme sua necessidade.',
      points: [
        'Escala e pose definidas no briefing',
        'Detalhes ajustados para melhor resultado na impressão',
        'Opções de montagem e acabamento sob alinhamento'
      ],
      image: 'imagens/gohan.jpg',
      modelSrc: 'modelos/gohan.glb'
    },
    bridao: {
      title: 'Bridão',
      tag: 'Enfeites técnicos',
      summary: 'Peça técnica/enfeite desenvolvido com atenção à forma, aplicação e viabilidade de produção.',
      description: 'Modelo voltado para uso funcional/decorativo técnico, considerando dimensões, detalhes e o propósito da peça no projeto final.',
      points: [
        'Ajuste de medidas conforme aplicação',
        'Revisão de detalhes para produção',
        'Orientação sobre acabamento e uso'
      ],
      image: 'imagens/bridao.jpg',
      modelSrc: 'modelos/bridao.glb'
    },
    medalhaside: {
      title: 'Botão Iron Side',
      tag: 'Enfeites técnicos',
      summary: 'Peça técnica/enfeite personalizada (Botão Iron Side), desenvolvida para aplicação específica e produção sob medida.',
      description: 'Projeto com foco em detalhe, proporção e funcionalidade/estética do item. Pode ser adaptado conforme necessidade de uso, fixação ou acabamento.',
      points: [
        'Personalização conforme aplicação',
        'Ajustes para impressão e uso final',
        'Definição de detalhes no alinhamento do projeto'
      ],
      image: 'imagens/ironside.jpg',
      modelSrc: 'modelos/medalhaside.glb'
    }
  };

  const params = new URLSearchParams(window.location.search);
  const projectId = params.get('id') || 'ironman';
  const project = projects[projectId] || projects['ironman'];

  const titleEl = document.getElementById('product-title');
  const summaryEl = document.getElementById('product-summary');
  const tagEl = document.getElementById('product-tag');
  const descEl = document.getElementById('product-description');
  const pointsEl = document.getElementById('product-points');
  const linkEl = document.getElementById('project-contact-link');
  const loadBtn = document.getElementById('load-model-btn');
  const stageEl = document.getElementById('model-stage');
  const imageEl = document.getElementById('product-image');

  if (titleEl) titleEl.textContent = project.title;
  if (summaryEl) summaryEl.textContent = project.summary;
  if (tagEl) tagEl.textContent = project.tag;
  if (descEl) descEl.textContent = project.description;
  if (imageEl && project.image) {
    imageEl.src = project.image;
    imageEl.alt = 'Imagem do projeto ' + project.title;
  }

  if (pointsEl) {
    pointsEl.innerHTML = '';
    project.points.forEach(function (point) {
      const li = document.createElement('li');
      li.textContent = point;
      pointsEl.appendChild(li);
    });
  }

  if (linkEl) {
    linkEl.href = 'index.html#contato';
    linkEl.addEventListener('click', function () {
      try {
        sessionStorage.setItem('nexformProjectInterest', project.title);
      } catch (error) {
        // ignore storage errors
      }
    });
  }

  if (loadBtn && stageEl) {
    loadBtn.addEventListener('click', function () {
      stageEl.innerHTML = '';
      const viewer = document.createElement('model-viewer');
      viewer.setAttribute('src', project.modelSrc);
      viewer.setAttribute('alt', project.title + ' em visualização 3D');
      viewer.setAttribute('camera-controls', '');
      viewer.setAttribute('touch-action', 'pan-y');
      viewer.setAttribute('auto-rotate', '');
      viewer.setAttribute('shadow-intensity', '1');
      viewer.setAttribute('environment-image', 'neutral');
      viewer.setAttribute('exposure', '1.1');
      stageEl.appendChild(viewer);
      loadBtn.textContent = 'Modelo carregado';
      loadBtn.disabled = true;
    });
  }
})();