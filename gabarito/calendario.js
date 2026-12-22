/* Ímã calendário: foto em cima, mês embaixo. Usado no Gabarito e no site.
   As datas são sempre calculadas (valem para qualquer ano), nunca digitadas.
   Coordenadas 0–100 = frente visível do ímã. */
var CALENDARIO = (function () {
  'use strict';
  var MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  var SEMANA = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
  var CORES = {
    preto: { nome: 'Preto', mes: '#1F1A1C', domingo: '#C0182F' },
    vinho: { nome: 'Vinho', mes: '#A21F52', domingo: '#A21F52' },
    azul:  { nome: 'Azul',  mes: '#1F4E86', domingo: '#1F4E86' },
    verde: { nome: 'Verde', mes: '#1E6B46', domingo: '#1E6B46' },
    rosa:  { nome: 'Rosa',  mes: '#C2447A', domingo: '#C2447A' }
  };
  var FOTO = 47; // altura da foto

  // lista de { dia, col, linha } do mês (mes: 0 a 11; col 0 = domingo)
  function dias(ano, mes) {
    var ini = new Date(ano, mes, 1).getDay(), total = new Date(ano, mes + 1, 0).getDate(), out = [];
    for (var d = 1; d <= total; d++) out.push({ dia: d, col: (ini + d - 1) % 7, linha: Math.floor((ini + d - 1) / 7) });
    return out;
  }
  // textos no mesmo formato das molduras: [{ s, x, y, size, font, fill, rot, peso }]
  function textos(ano, mes, cor) {
    var C = CORES[cor] || CORES.preto, lista = dias(ano, mes), linhas = lista[lista.length - 1].linha + 1;
    var passo = linhas > 5 ? 6.1 : 7, y0 = 63.6, nome = MESES[mes].toUpperCase();
    function x(c) { return 29 + c * 10.6; }
    var out = [
      { s: nome, x: 14.5, y: 74, size: Math.min(9.4, 44 / (nome.length * .74)), font: 'serif', fill: C.mes, rot: -90 },
      { s: String(ano), x: 21, y: 74, size: 4.4, font: 'sans', fill: '#6B6367', rot: -90 }
    ];
    SEMANA.forEach(function (s, i) { out.push({ s: s, x: x(i), y: 56.4, size: 4.8, font: 'sans', peso: 700, fill: i ? '#1F1A1C' : C.domingo }); });
    lista.forEach(function (d) { out.push({ s: String(d.dia), x: x(d.col), y: y0 + d.linha * passo, size: 4.9, font: 'sans', peso: 500, fill: d.col ? '#1F1A1C' : C.domingo }); });
    return out;
  }
  // desenho completo em SVG (para o site). foto: { src, prop (largura/altura), foco (0 = topo, 1 = base) }
  function svg(ano, mes, foto, cor) {
    var FONTE = { serif: 'Lora, Georgia, serif', sans: "'DM Sans', sans-serif" };
    var p = foto.prop || 1, w = 100, h = 100 / p, foco = foto.foco === undefined ? .3 : foto.foco;
    if (h < FOTO) { h = FOTO; w = FOTO * p; }
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ímã calendário de ' + MESES[mes] + ' de ' + ano + '">' +
      '<rect width="100" height="100" fill="#fff"/><svg width="100" height="' + FOTO + '" viewBox="0 0 100 ' + FOTO + '">' +
      '<image href="' + foto.src + '" x="' + (100 - w) / 2 + '" y="' + (-(h - FOTO) * foco) + '" width="' + w + '" height="' + h + '" preserveAspectRatio="none"/></svg>' +
      textos(ano, mes, cor).map(function (t) {
        return '<text x="' + t.x + '" y="' + t.y + '" font-size="' + t.size + '" fill="' + t.fill + '" text-anchor="middle" font-family="' + FONTE[t.font] + '" font-weight="' + (t.peso || 500) + '"' +
          (t.rot ? ' transform="rotate(' + t.rot + ' ' + t.x + ' ' + t.y + ')"' : '') + '>' + t.s + '</text>';
      }).join('') + '</svg>';
  }
  // de setembro em diante o calendário que se vende é o do ano que vem
  function anoSugerido() { var h = new Date(); return h.getFullYear() + (h.getMonth() >= 8 ? 1 : 0); }

  return { MESES: MESES, CORES: CORES, FOTO: FOTO, dias: dias, textos: textos, svg: svg, anoSugerido: anoSugerido,
    moldura: { nome: 'Calendário (foto em cima, mês embaixo)', calendario: true, janela: { x: 0, y: 0, w: 100, h: FOTO, r: 0 },
      fundo: '<rect x="-60" y="-60" width="260" height="300" fill="#fff"/>', frente: '', textos: [] } };
})();
