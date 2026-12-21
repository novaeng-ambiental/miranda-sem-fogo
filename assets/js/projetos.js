/* Ações de educação ambiental de Miranda/MS (fichas técnicas NOVAeng, 2026).
   Para ligar o site de uma ação, preencha "url" com o endereço dele. */
(function () {
  'use strict';
  var PROJETOS = [
    { acao: '03', tipo: 'Campanha', titulo: 'Miranda Sem Fogo', tema: 'Prevenção a queimadas e proteção das Unidades de Conservação e Terras Indígenas.', url: '#inicio', atual: true },
    { acao: '10', tipo: 'Projeto', titulo: 'Guardiões da Biodiversidade', tema: 'Unidades de Conservação e aves de Miranda, em sala de aula.', url: 'https://novaeng-ambiental.github.io/guardioes-da-biodiversidade/' },
  ];
  var ul = document.getElementById('projetos');
  if (!ul) return;
  ul.innerHTML = PROJETOS.map(function (p) {
    var rodape = p.atual
      ? '<span class="projeto__status projeto__status--aqui">Você está aqui</span>'
      : p.url
        ? '<a class="projeto__link" href="' + p.url + '" target="_blank" rel="noopener">Abrir o site ›</a>'
        : '<span class="projeto__status">Site em breve</span>';
    return '<li class="projeto' + (p.atual ? ' projeto--atual' : '') + '">' +
      '<p class="projeto__meta"><span>Ação ' + p.acao + '</span><span>' + p.tipo + '</span></p>' +
      '<h3>' + p.titulo + '</h3><p class="projeto__tema">' + p.tema + '</p>' + rodape + '</li>';
  }).join('');
})();
