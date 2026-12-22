/* Desenhos de Natal do Gabarito FotoGrude (arte original, feita em SVG).
   MOLDURAS = molduras para os ímãs (coordenadas 0–100 = frente visível do ímã).
   CARTOES  = cartões de 10 x 14 cm (coordenadas em mm, 100 x 140).
   Cada modelo tem: fundo (SVG embaixo da foto), frente (SVG por cima), janela (onde vai a foto)
   e textos (desenhados à parte para usar as fontes do site também na imagem 300 dpi). */
var NATAL = (function () {
  'use strict';
  var LEAF = 'M0,0 C1.5,-2.2 2.2,-2.6 3,-1.4 C3.6,-3 4.6,-3.2 5.2,-1.6 C6,-3.2 7,-3 7.4,-1.4 C8.4,-2.4 9.4,-1.6 10,0 C9.4,1.6 8.4,2.4 7.4,1.4 C7,3 6,3.2 5.2,1.6 C4.6,3.2 3.6,3 3,1.4 C2.2,2.6 1.5,2.2 0,0Z';
  function n(v) { return Math.round(v * 100) / 100; }

  function folha(x, y, ang, s, cor) {
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') rotate(' + n(ang) + ') scale(' + n(s) + ')">' +
      '<path d="' + LEAF + '" fill="' + (cor || '#1E6B3A') + '"/>' +
      '<path d="M0.6 0 L9.2 0" stroke="#4FA36A" stroke-width=".35" fill="none"/></g>';
  }
  function baga(x, y, r) {
    return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="#C8102E"/>' +
      '<circle cx="' + n(x - r * .35) + '" cy="' + n(y - r * .35) + '" r="' + n(r * .32) + '" fill="#fff" opacity=".55"/>';
  }
  function azevinho(x, y, ang, s) {
    return folha(x, y, ang - 32, s) + folha(x, y, ang + 32, s, '#17573A') + folha(x, y, ang + 180, s * .85) +
      baga(x - 1.1 * s, y - .6 * s, 1.25 * s) + baga(x + 1.2 * s, y - .4 * s, 1.25 * s) + baga(x, y + 1 * s, 1.25 * s);
  }
  function bola(x, y, r, cor, fio) {
    var s = '';
    if (fio) s += '<path d="M' + n(x) + ' ' + n(y - r) + ' L' + n(x) + ' ' + n(y - r - fio) + '" stroke="#C9A24A" stroke-width="' + n(r * .1) + '"/>';
    s += '<rect x="' + n(x - r * .3) + '" y="' + n(y - r * 1.2) + '" width="' + n(r * .6) + '" height="' + n(r * .38) + '" rx="' + n(r * .08) + '" fill="#D4A63A"/>';
    s += '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="' + cor + '"/>';
    s += '<path d="M' + n(x - r) + ' ' + n(y + r * .1) + ' Q' + n(x) + ' ' + n(y + r * .45) + ' ' + n(x + r) + ' ' + n(y + r * .1) + '" stroke="#F3D98B" stroke-width="' + n(r * .12) + '" fill="none" opacity=".8"/>';
    s += '<ellipse cx="' + n(x - r * .38) + '" cy="' + n(y - r * .38) + '" rx="' + n(r * .28) + '" ry="' + n(r * .17) + '" transform="rotate(-35 ' + n(x - r * .38) + ' ' + n(y - r * .38) + ')" fill="#fff" opacity=".5"/>';
    return s;
  }
  function estrela(x, y, r, cor, ang) {
    var p = [], a0 = (ang || -90) * Math.PI / 180;
    for (var i = 0; i < 10; i++) {
      var rr = i % 2 ? r * .45 : r, a = a0 + i * Math.PI / 5;
      p.push(n(x + Math.cos(a) * rr) + ',' + n(y + Math.sin(a) * rr));
    }
    return '<polygon points="' + p.join(' ') + '" fill="' + cor + '"/>';
  }
  function brilho(x, y, r, cor) {
    return '<path d="M' + n(x) + ' ' + n(y - r) + ' Q' + n(x + r * .18) + ' ' + n(y - r * .18) + ' ' + n(x + r) + ' ' + n(y) +
      ' Q' + n(x + r * .18) + ' ' + n(y + r * .18) + ' ' + n(x) + ' ' + n(y + r) + ' Q' + n(x - r * .18) + ' ' + n(y + r * .18) + ' ' + n(x - r) + ' ' + n(y) +
      ' Q' + n(x - r * .18) + ' ' + n(y - r * .18) + ' ' + n(x) + ' ' + n(y - r) + 'Z" fill="' + cor + '"/>';
  }
  function floco(x, y, r, cor, sw) {
    var s = '<g stroke="' + cor + '" stroke-width="' + n(sw || r * .14) + '" stroke-linecap="round" fill="none">';
    for (var i = 0; i < 3; i++) {
      var a = i * Math.PI / 3, dx = Math.cos(a) * r, dy = Math.sin(a) * r;
      s += '<path d="M' + n(x - dx) + ' ' + n(y - dy) + ' L' + n(x + dx) + ' ' + n(y + dy) + '"/>';
      [1, -1].forEach(function (k) {
        var ex = x + dx * k * .62, ey = y + dy * k * .62, b = r * .3;
        var a1 = a + (k > 0 ? 0 : Math.PI);
        s += '<path d="M' + n(ex + Math.cos(a1 + 2.4) * b) + ' ' + n(ey + Math.sin(a1 + 2.4) * b) + ' L' + n(ex) + ' ' + n(ey) +
          ' L' + n(ex + Math.cos(a1 - 2.4) * b) + ' ' + n(ey + Math.sin(a1 - 2.4) * b) + '"/>';
      });
    }
    return s + '</g>';
  }
  function laco(x, y, s, cor, escuro) {
    cor = cor || '#C8102E';
    var esc = escuro || '#8E0B21';
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + n(s) + ')">' +
      '<path d="M-1,1 L-6,12 L-3.6,10.6 L-2.6,13 L1,2Z" fill="' + esc + '"/>' +
      '<path d="M1,1 L6,12 L3.6,10.6 L2.6,13 L-1,2Z" fill="' + cor + '"/>' +
      '<path d="M0,0 C-5,-7 -12,-4 -11,0.5 C-10,5 -4,3 0,0Z" fill="' + cor + '"/>' +
      '<path d="M0,0 C5,-7 12,-4 11,0.5 C10,5 4,3 0,0Z" fill="' + cor + '"/>' +
      '<path d="M-1,-.4 C-4,-4 -8.5,-3 -9,0" stroke="' + esc + '" stroke-width=".6" fill="none"/>' +
      '<path d="M1,-.4 C4,-4 8.5,-3 9,0" stroke="' + esc + '" stroke-width=".6" fill="none"/>' +
      '<ellipse cx="0" cy=".3" rx="2.2" ry="2" fill="' + esc + '"/><ellipse cx="-.4" cy="-.1" rx="1.2" ry=".9" fill="' + cor + '"/></g>';
  }
  function galho(x, y, ang, len, s, cor) {
    cor = cor || '#1F5E3B';
    var r = '<g transform="translate(' + n(x) + ' ' + n(y) + ') rotate(' + n(ang) + ')" stroke="' + cor + '" stroke-width="' + n(.5 * s) + '" stroke-linecap="round" fill="none">';
    r += '<path d="M0 0 L' + n(len) + ' 0" stroke="#4A3A22" stroke-width="' + n(.45 * s) + '"/>';
    for (var d = 1; d < len; d += 1.1 * s) {
      var l = 2.6 * s * (1 - d / len * .45);
      r += '<path d="M' + n(d) + ' 0 L' + n(d + l * .75) + ' ' + n(-l * .65) + '"/>';
      r += '<path d="M' + n(d) + ' 0 L' + n(d + l * .75) + ' ' + n(l * .65) + '"/>';
    }
    return r + '</g>';
  }
  function pinha(x, y, ang, s) {
    var g = '<g transform="translate(' + n(x) + ' ' + n(y) + ') rotate(' + n(ang) + ') scale(' + n(s) + ')">' +
      '<ellipse cx="0" cy="0" rx="2.4" ry="3.6" fill="#8B5A2B"/>';
    for (var i = -2; i <= 2; i++) g += '<path d="M-2.2 ' + n(i * 1.3) + ' Q0 ' + n(i * 1.3 + 1.1) + ' 2.2 ' + n(i * 1.3) + '" stroke="#5E3A17" stroke-width=".35" fill="none"/>';
    return g + '<path d="M0 -3.6 L0 -4.6" stroke="#5E3A17" stroke-width=".5"/></g>';
  }
  // cacho de canto: galhos ao longo das bordas + pinha + bolas + azevinho
  function canto(x, y, sx, sy, s, comBola) {
    var a = sx > 0 ? 0 : 180, b = sy > 0 ? 90 : -90, o = '';
    o += galho(x, y, a + sx * sy * 8, 26 * s, s) + galho(x, y, b - sx * sy * 8, 26 * s, s);
    o += galho(x, y, (a + b) / 2 + (sx < 0 && sy < 0 ? 180 : 0) * 0, 16 * s, s, '#2C7A4B');
    o += pinha(x + sx * 9 * s, y + sy * 4 * s, sx * sy * 30, .9 * s) + pinha(x + sx * 4 * s, y + sy * 10 * s, -sx * sy * 20, .8 * s);
    if (comBola) o += bola(x + sx * 15 * s, y + sy * 7 * s, 2.6 * s, '#C8102E') + bola(x + sx * 7 * s, y + sy * 15 * s, 2.2 * s, '#D4A63A');
    o += azevinho(x + sx * 5 * s, y + sy * 5 * s, 45, .95 * s);
    return o;
  }
  function listra(x, y, w, h, t) {
    // borda de bengala doce (listras vermelhas sobre branco)
    var id = 'bengala' + Math.round(t * 10);
    return '<defs><pattern id="' + id + '" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
      '<rect width="4" height="4" fill="#fff"/><rect width="2" height="4" fill="#D21F3C"/></pattern></defs>' +
      '<path fill-rule="evenodd" fill="url(#' + id + ')" d="M' + x + ' ' + y + 'h' + w + 'v' + h + 'h-' + w + 'Z M' + (x + t) + ' ' + (y + t) + 'v' + (h - 2 * t) + 'h' + (w - 2 * t) + 'v-' + (h - 2 * t) + 'Z"/>';
  }
  function bg(cor) { return '<rect x="-60" y="-60" width="260" height="300" fill="' + cor + '"/>'; }
  var POS_ESTRELAS = [[5, 6], [94, 5], [4, 50], [96, 46], [6, 80], [95, 82], [30, 4], [70, 4], [50, 3], [18, 96], [82, 97]];

  var MOLDURAS = {
    nenhuma: { nome: 'Sem moldura (foto inteira)' },
    classica: {
      nome: 'Natal clássico (verde e dourado)',
      janela: { x: 9, y: 8, w: 82, h: 67, r: 4 },
      fundo: bg('#12372A') + POS_ESTRELAS.map(function (p, i) { return i % 3 ? brilho(p[0], p[1], 2.2, '#E9C46A') : estrela(p[0], p[1], 2, '#E9C46A'); }).join('') +
        '<rect x="2.5" y="2.5" width="95" height="95" rx="5" fill="none" stroke="#E9C46A" stroke-width=".5" stroke-dasharray="1.2 1.2"/>',
      frente: '<rect x="9" y="8" width="82" height="67" rx="4" fill="none" stroke="#fff" stroke-width="1"/>' + azevinho(11, 10, 45, .85) + azevinho(89, 73, 225, .75),
      textos: [{ campo: 'texto', x: 50, y: 92, size: 16, font: 'script', fill: '#E9C46A' }]
    },
    vermelha: {
      nome: 'Natal vermelho com neve',
      janela: { x: 8, y: 8, w: 84, h: 68, r: 5 },
      fundo: bg('#B3122E') + [[5, 5, 3], [95, 8, 2.4], [4, 40, 2], [96, 60, 2.6], [8, 95, 2.4], [93, 93, 3], [28, 97, 1.6], [72, 96, 1.8]].map(function (p) { return floco(p[0], p[1], p[2], '#fff'); }).join(''),
      frente: '<rect x="8" y="8" width="84" height="68" rx="5" fill="none" stroke="#fff" stroke-width="1.4"/>' + bola(88, 12, 3.2, '#E9C46A', 4),
      textos: [{ campo: 'texto', x: 50, y: 93, size: 16, font: 'script', fill: '#fff' }]
    },
    lateral: {
      nome: 'Foto ao lado e texto (bengala doce)',
      janela: { x: 8, y: 8, w: 52, h: 84, r: 3 },
      fundo: bg('#FFF8EE') + listra(0, 0, 100, 100, 3.2) + estrela(90, 12, 2, '#E0A72E') + brilho(72, 15, 1.8, '#E0A72E') + estrela(89, 91, 1.6, '#E0A72E'),
      frente: '<rect x="8" y="8" width="52" height="84" rx="3" fill="none" stroke="#D21F3C" stroke-width=".9"/>' + azevinho(79, 80, 0, 1) + bola(79, 66, 2.8, '#C8102E'),
      textos: [
        { campo: 'texto', linha: 0, x: 78, y: 38, size: 12.5, font: 'script', fill: '#C8102E', rot: -8 },
        { campo: 'texto', linha: 1, x: 79, y: 52, size: 12.5, font: 'script', fill: '#C8102E', rot: -8 }
      ]
    },
    polaroid: {
      nome: 'Polaroid de Natal (fundo branco)',
      janela: { x: 7, y: 7, w: 86, h: 70, r: 2 },
      fundo: bg('#FFFFFF'),
      frente: azevinho(10, 88, 20, .7) + azevinho(90, 88, 160, .7),
      textos: [{ campo: 'texto', x: 50, y: 92, size: 12.5, font: 'script', fill: '#B3122E' }]
    },
    // Molduras redondas: anel em volta da foto e faixa embaixo para o texto
    redondaVerde: molduraRedonda('Natal redondo (verde e dourado)', '#12372A', '#E9C46A', '#E9C46A',
      azevinho(24, 74, 20, .7) + azevinho(76, 74, 160, .7) + brilho(50, 95, 1.6, '#E9C46A')),
    redondaVermelha: molduraRedonda('Natal redondo (vermelho com neve)', '#B3122E', '#FFFFFF', '#FFFFFF',
      floco(23, 76, 2.6, '#fff') + floco(77, 76, 2.6, '#fff') + floco(50, 95, 1.8, '#fff')),
    redondaBranca: molduraRedonda('Faixa branca com texto (qualquer data)', '#FFFFFF', '#A21F52', '#A21F52', ''),
    redondaRosa: molduraRedonda('Faixa rosa com texto (qualquer data)', '#A21F52', '#FCE3EC', '#FFFFFF', '')
  };
  function molduraRedonda(nome, cor, fio, letra, enfeite) {
    return {
      nome: nome, redonda: true,
      janela: { x: 6, y: 6, w: 88, h: 88, r: 44 },
      fundo: bg(cor),
      frente: '<path d="M-60 74 L6 74 Q50 65 94 74 L160 74 V200 H-60 Z" fill="' + cor + '"/>' +
        '<path d="M12.6 72.8 Q50 65.6 87.4 72.8" fill="none" stroke="' + fio + '" stroke-width=".9"/>' +
        '<path d="M12.6 72.8 A44 44 0 1 1 87.4 72.8" fill="none" stroke="' + fio + '" stroke-width=".9"/>' + enfeite,
      textos: [{ campo: 'texto', x: 50, y: 86, size: 14, font: 'script', fill: letra, cabe: 12 }]
    };
  }

  // ---------- Cartões (100 x 140 mm) ----------
  function cantosCartao(s, bolas) {
    return canto(3, 3, 1, 1, s, bolas) + canto(97, 3, -1, 1, s, bolas) + canto(3, 137, 1, -1, s, bolas) + canto(97, 137, -1, -1, s, bolas);
  }
  var CARTOES = {
    guirlanda: {
      nome: 'Guirlanda (creme, verde e vermelho)',
      fundo: '<rect width="100" height="140" fill="#FFF9F0"/>' +
        '<rect x="5" y="5" width="90" height="130" rx="2" fill="none" stroke="#D4A63A" stroke-width=".5"/>' +
        '<rect x="6.5" y="6.5" width="87" height="127" rx="1.5" fill="none" stroke="#D4A63A" stroke-width=".25"/>' +
        cantosCartao(.95, true) + laco(50, 7, .95) +
        brilho(18, 44, 1.6, '#D4A63A') + brilho(82, 44, 1.6, '#D4A63A') + estrela(14, 98, 1.4, '#D4A63A') + estrela(86, 98, 1.4, '#D4A63A'),
      textos: [
        { campo: 'titulo', x: 50, y: 33, size: 15, font: 'script', fill: '#B3122E' },
        { campo: 'frase1', x: 50, y: 41.5, size: 3.9, font: 'serif', italic: true, fill: '#4A3A2A' },
        { campo: 'frase2', x: 50, y: 114, size: 4, font: 'serif', italic: true, fill: '#4A3A2A', max: 40 },
        { campo: 'assinatura', x: 50, y: 127, size: 6.5, font: 'script', fill: '#1E6B3A' }
      ],
      vaga: { cor: '#D4A63A', fundo: '#FFFFFF' }
    },
    dourado: {
      nome: 'Vermelho e dourado',
      fundo: '<rect width="100" height="140" fill="#8E0E22"/>' +
        '<rect x="4" y="4" width="92" height="132" rx="2" fill="none" stroke="#E9C46A" stroke-width=".8"/>' +
        '<rect x="6" y="6" width="88" height="128" rx="1.5" fill="none" stroke="#E9C46A" stroke-width=".3"/>' +
        [[14, 14], [86, 12], [12, 60], [88, 72], [16, 120], [84, 124], [32, 10], [66, 10]].map(function (p, i) { return i % 2 ? estrela(p[0], p[1], 1.7, '#E9C46A') : brilho(p[0], p[1], 2, '#F3D98B'); }).join('') +
        bola(22, 22, 3.6, '#E9C46A', 12) + bola(76, 20, 3, '#C8102E', 9) + bola(86, 22, 2.4, '#E9C46A', 10) +
        azevinho(50, 126, 0, 1.1),
      textos: [
        { campo: 'titulo', x: 50, y: 37, size: 15, font: 'script', fill: '#F3D98B' },
        { campo: 'frase1', x: 50, y: 45, size: 3.9, font: 'serif', italic: true, fill: '#FCEBD0' },
        { campo: 'frase2', x: 50, y: 113, size: 4, font: 'serif', italic: true, fill: '#FCEBD0', max: 40 },
        { campo: 'assinatura', x: 50, y: 121.5, size: 6, font: 'script', fill: '#F3D98B' }
      ],
      vaga: { cor: '#E9C46A', fundo: 'rgba(255,255,255,.08)' }
    },
    neve: {
      nome: 'Noite de neve (azul)',
      fundo: '<rect width="100" height="140" fill="#14284A"/>' +
        [[10, 12, 2.4], [66, 6, 1.4], [24, 22, 1.4], [76, 26, 1.8], [8, 52, 2], [92, 58, 2.4], [12, 92, 1.6], [90, 96, 2], [50, 8, 1.6], [36, 12, 1.2], [64, 15, 1.2]].map(function (p) { return floco(p[0], p[1], p[2], '#DCE8FF'); }).join('') +
        estrela(84, 18, 0, '#fff') +
        '<circle cx="80" cy="14" r="5.5" fill="#FFF6D8"/><circle cx="82.6" cy="12.6" r="5" fill="#14284A"/>' +
        '<path d="M-2 127 Q22 118 50 125 Q78 133 102 121 L102 142 L-2 142Z" fill="#EAF2FF"/>' +
        '<path d="M-2 132 Q30 126 60 133 Q84 138 102 130 L102 142 L-2 142Z" fill="#FFFFFF"/>' +
        [[12, 125, 6], [21, 127, 4.2], [88, 123, 6.5], [79, 127, 4.5]].map(function (t) { return '<path d="M' + t[0] + ' ' + (t[1] - t[2] * 1.6) + ' L' + (t[0] + t[2] * .6) + ' ' + t[1] + ' L' + (t[0] - t[2] * .6) + ' ' + t[1] + 'Z" fill="#1F6B45"/><rect x="' + (t[0] - .6) + '" y="' + t[1] + '" width="1.2" height="1.6" fill="#5B3A1E"/>'; }).join(''),
      textos: [
        { campo: 'titulo', x: 50, y: 36, size: 15, font: 'script', fill: '#FFFFFF' },
        { campo: 'frase1', x: 50, y: 44, size: 3.9, font: 'serif', italic: true, fill: '#DCE8FF' },
        { campo: 'frase2', x: 50, y: 111, size: 4, font: 'serif', italic: true, fill: '#DCE8FF', max: 40 },
        { campo: 'assinatura', x: 50, y: 136, size: 6, font: 'script', fill: '#14284A' }
      ],
      vaga: { cor: '#FFFFFF', fundo: 'rgba(255,255,255,.08)' }
    }
  };

  // ---------- Cartões em forma de geladeira (o ímã vai colado na porta) ----------
  function coracao(x, y, s, cor) {
    return '<path transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + n(s) + ')" d="M0,3 C-4.2,0 -3.6,-3.2 -1.6,-3.2 C-.6,-3.2 0,-2.3 0,-1.8 C0,-2.3 .6,-3.2 1.6,-3.2 C3.6,-3.2 4.2,0 0,3Z" fill="' + cor + '"/>';
  }
  function puxador(y, h) {
    return '<rect x="14.6" y="' + (y + .5) + '" width="3" height="' + h + '" rx="1.5" fill="#000" opacity=".16"/>' +
      '<rect x="14" y="' + y + '" width="3" height="' + h + '" rx="1.5" fill="#C9D0D6"/>' +
      '<rect x="14.6" y="' + (y + 1) + '" width=".9" height="' + (h - 2) + '" rx=".45" fill="#fff" opacity=".9"/>' +
      '<circle cx="15.5" cy="' + (y + 2) + '" r=".6" fill="#8D979E"/><circle cx="15.5" cy="' + (y + h - 2) + '" r=".6" fill="#8D979E"/>';
  }
  // c: cores { id, corpo (moldura), clara, porta, lado (borda direita da porta) }
  function geladeira(c) {
    return '<defs><linearGradient id="gel-' + c.id + '" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="' + c.clara + '"/><stop offset=".55" stop-color="' + c.porta + '"/><stop offset="1" stop-color="' + c.lado + '"/></linearGradient></defs>' +
      '<ellipse cx="50" cy="135" rx="43" ry="2" fill="#000" opacity=".13"/>' +
      '<rect x="18" y="129" width="8" height="6" rx="1.2" fill="#5F686E"/><rect x="74" y="129" width="8" height="6" rx="1.2" fill="#5F686E"/>' +
      '<rect x="10" y="16" width="80" height="116" rx="9" fill="' + c.corpo + '"/>' +
      '<rect x="11.5" y="17.5" width="77" height="29.5" rx="7.5" fill="url(#gel-' + c.id + ')"/>' +
      '<rect x="11.5" y="48.5" width="77" height="82" rx="7.5" fill="url(#gel-' + c.id + ')"/>' +
      '<path d="M19 19.6 H74" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M19 50.4 H74" stroke="#fff" stroke-width=".8" stroke-linecap="round" opacity=".6"/>' +
      '<rect x="86.6" y="44" width="3" height="7.5" rx="1" fill="#AEB7BD"/>' +
      puxador(27, 14) + puxador(60, 26);
  }
  function vasinho(x, y, s, vaso) {
    // y = onde o vaso apoia
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + n(s) + ')">' +
      [[-34, 8], [-14, 10], [8, 10.5], [30, 8.5]].map(function (f, i) {
        return '<path transform="translate(0 -5) rotate(' + f[0] + ')" d="M0 0 C-2.4 -3 -2 -' + (f[1] - 2) + ' 0 -' + f[1] + ' C2 -' + (f[1] - 2) + ' 2.4 -3 0 0Z" fill="' + (i % 2 ? '#3E8E62' : '#5FAE80') + '"/>';
      }).join('') +
      '<path d="M-3.6 -6 H3.6 L2.8 0 H-2.8Z" fill="' + vaso + '"/><rect x="-4.1" y="-6.8" width="8.2" height="1.8" rx=".6" fill="' + vaso + '"/><rect x="-4.1" y="-5.2" width="8.2" height=".5" fill="#000" opacity=".12"/></g>';
  }
  function xicara(x, y, s, cor) {
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + n(s) + ')">' +
      '<path d="M3 -4.6 C6.2 -4.8 6.2 -1 2.6 -1.2" fill="none" stroke="' + cor + '" stroke-width="1"/>' +
      '<path d="M-3.4 -6 H3.4 V-1.8 Q3.4 0 1.6 0 H-1.6 Q-3.4 0 -3.4 -1.8Z" fill="' + cor + '"/>' + coracao(0, -3, .45, '#fff') +
      '<path d="M-1.2 -7.2 Q-2 -8.4 -1.2 -9.6 M1.2 -7.2 Q.4 -8.4 1.2 -9.6" stroke="#B9B2AE" stroke-width=".45" fill="none" stroke-linecap="round"/></g>';
  }
  function livros(x, y, s) {
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + n(s) + ')">' +
      '<rect x="-8" y="-2.4" width="16" height="2.4" rx=".4" fill="#2F5D8A"/><rect x="-7" y="-4.6" width="14.4" height="2.2" rx=".4" fill="#F5C04A"/><rect x="-7.6" y="-6.6" width="13.4" height="2" rx=".4" fill="#D9467E"/>' +
      '<path d="M-5.6 -2.4 V0 M-4.6 -4.6 V-2.4 M3.6 -6.6 V-4.6" stroke="#fff" stroke-width=".5" opacity=".7"/></g>';
  }
  function presente(x, y, w, h, cor, fita) {
    // x, y = canto inferior esquerdo
    return '<rect x="' + x + '" y="' + n(y - h) + '" width="' + w + '" height="' + h + '" rx=".8" fill="' + cor + '"/>' +
      '<rect x="' + n(x + w / 2 - .9) + '" y="' + n(y - h) + '" width="1.8" height="' + h + '" fill="' + fita + '"/>' +
      '<rect x="' + n(x - .5) + '" y="' + n(y - h - .4) + '" width="' + n(w + 1) + '" height="2.2" rx=".6" fill="' + cor + '"/><rect x="' + n(x - .5) + '" y="' + n(y - h + 1.5) + '" width="' + n(w + 1) + '" height=".4" fill="#000" opacity=".15"/>' +
      '<rect x="' + n(x + w / 2 - .9) + '" y="' + n(y - h - .4) + '" width="1.8" height="2.2" fill="' + fita + '"/>' + laco(x + w / 2, y - h - .8, .28, fita, '#B98A1E');
  }
  function festao() {
    // galhos de pinheiro sobre a geladeira, com luzinhas e laço no meio
    var o = '', i, cores = ['#F5C04A', '#C8102E', '#fff', '#F5C04A', '#C8102E', '#fff', '#F5C04A', '#C8102E'];
    for (i = 0; i < 7; i++) { o += galho(50 + i * 6, 13.6 + i * .25, 10 - i, 11, 1.15) + galho(50 - i * 6, 13.6 + i * .25, 170 + i, 11, 1.15); }
    o += galho(90, 15, 62, 17, 1) + galho(10, 15, 118, 17, 1);
    for (i = 0; i < 8; i++) { var lx = 15 + i * 10; if (lx > 42 && lx < 58) continue; o += '<circle cx="' + lx + '" cy="' + (i % 2 ? 12 : 15.6) + '" r="2.1" fill="' + cores[i] + '" opacity=".28"/><circle cx="' + lx + '" cy="' + (i % 2 ? 12 : 15.6) + '" r="1.25" fill="' + cores[i] + '" stroke="#000" stroke-opacity=".12" stroke-width=".2"/>'; }
    return o + pinha(31, 13.4, 60, .75) + pinha(69, 13.4, -60, .75) + azevinho(90, 16, 60, .75) + azevinho(10, 16, 120, .75) + laco(50, 10.5, .8);
  }
  function textosGeladeira(titulo, frase) {
    return [
      { campo: 'titulo', x: 51, y: 33, size: 12.5, font: 'script', fill: titulo, cabe: 12.6 },
      { campo: 'frase1', x: 51, y: 41, size: 3.5, font: 'serif', italic: true, fill: frase, max: 42 },
      { campo: 'frase2', x: 50, y: 116, size: 3.8, font: 'serif', italic: true, fill: frase, max: 38 },
      { campo: 'assinatura', x: 50, y: 126.5, size: 5.6, font: 'script', fill: titulo, cabe: 30 }
    ];
  }
  var RECADO_IMA = 'Para a sua geladeira ou qualquer superfície metálica.';
  CARTOES.geladeiraNatal = {
    nome: 'Geladeira de Natal (verde-menta)',
    fundo: '<rect width="100" height="140" fill="#FFF7EC"/>' +
      [[5, 30, 2.2], [95, 36, 2.6], [5, 62, 2.6], [95, 70, 2], [5, 96, 2], [95, 100, 2.4]].map(function (p) { return floco(p[0], p[1], p[2], '#D9B98A'); }).join('') +
      geladeira({ id: 'menta', corpo: '#8FC4AE', clara: '#D6EEE4', porta: '#BCE0D1', lado: '#A6D2C0' }) + festao() +
      presente(2.5, 137, 12, 9, '#C8102E', '#F0C75E') + presente(84, 137, 13, 11, '#1E6B3A', '#F0C75E') + presente(79, 137.6, 7, 5.5, '#FFFFFF', '#C8102E'),
    textos: textosGeladeira('#A50F28', '#24483A'),
    vaga: { cor: '#3F8A6C', fundo: 'rgba(255,255,255,.55)' },
    padrao: { titulo: 'Feliz Natal', frase1: 'Um pedacinho do nosso Natal para você.', frase2: 'Que este Natal seja cheio de amor, luz e boas memórias.' }
  };
  CARTOES.geladeiraRosa = {
    nome: 'Geladeira rosa (o ano todo)',
    fundo: '<rect width="100" height="140" fill="#FFFAF4"/>' +
      [[5, 34, .8], [95, 28, .65], [5, 74, .6], [95, 66, .85], [5, 112, .75], [95, 108, .6]].map(function (p, i) { return coracao(p[0], p[1], p[2], i % 2 ? '#F5C04A' : '#E58BAA'); }).join('') +
      vasinho(25, 16.4, .95, '#F5C04A') + livros(50, 16.2, 1) + xicara(75, 16.2, 1, '#A21F52') +
      geladeira({ id: 'rosa', corpo: '#E59BB4', clara: '#FBDCE6', porta: '#F6C6D5', lado: '#EFB0C4' }),
    textos: textosGeladeira('#8A1A46', '#5A2038'),
    vaga: { cor: '#A21F52', fundo: 'rgba(255,255,255,.55)' },
    padrao: { titulo: 'Com carinho', frase1: 'Uma memória para ver todos os dias.', frase2: RECADO_IMA }
  };
  CARTOES.geladeiraAzul = {
    nome: 'Geladeira azul (o ano todo)',
    fundo: '<rect width="100" height="140" fill="#FBFAF5"/>' +
      [[5, 34, 1.5], [95, 28, 1.3], [5, 74, 1.2], [95, 66, 1.6], [5, 112, 1.5], [95, 108, 1.2]].map(function (p, i) { return estrela(p[0], p[1], p[2], i % 2 ? '#F5C04A' : '#7FA8CF'); }).join('') +
      xicara(25, 16.2, 1, '#E0703F') + livros(50, 16.2, 1) + vasinho(75, 16.4, .95, '#F5C04A') +
      geladeira({ id: 'azul', corpo: '#86AECF', clara: '#D7E7F3', porta: '#BAD4E8', lado: '#A2C3DD' }),
    textos: textosGeladeira('#1F4468', '#27415A'),
    vaga: { cor: '#2F5D8A', fundo: 'rgba(255,255,255,.55)' },
    padrao: { titulo: 'Boas memórias', frase1: 'Uma memória para ver todos os dias.', frase2: RECADO_IMA }
  };

  // ---------- Mais geladeiras: datas e ocasiões ----------
  function grupo(x, y, s, miolo, ang) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + n(s) + ')' + (ang ? ' rotate(' + ang + ')' : '') + '">' + miolo + '</g>'; }
  function espalhar(pts, f) { return pts.map(f).join(''); }
  var LADOS = [[5, 34], [95, 28], [5, 74], [95, 66], [5, 108], [95, 104]];
  function flor(x, y, s, cor, miolo) {
    var o = '', i;
    for (i = 0; i < 6; i++) o += '<ellipse cx="0" cy="-2.3" rx="1.5" ry="2.2" transform="rotate(' + i * 60 + ')" fill="' + cor + '"/>';
    return grupo(x, y, s, o + '<circle r="1.35" fill="' + (miolo || '#F5C04A') + '"/>');
  }
  function ramo(x, y, ang, s) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ') rotate(' + ang + ') scale(' + s + ')"><path d="M0 0 C2 -2.6 6 -2.4 8 0 C6 2.4 2 2.6 0 0Z" fill="#4E9A6C"/><path d="M.6 0 H7" stroke="#fff" stroke-width=".3" opacity=".5"/></g>'; }
  function floreira() {
    // flores ao longo do topo da geladeira
    var cs = ['#E0567C', '#FFFFFF', '#F58F6C', '#B58AD6', '#FFFFFF', '#E0567C', '#F58F6C'], o = '', i;
    for (i = 0; i < 12; i++) o += ramo(16 + i * 6.2, 15, i % 2 ? -38 : -140, .8) + ramo(14 + i * 6.4, 15.6, i % 2 ? 20 : 160, .7);
    for (i = 0; i < 7; i++) o += flor(17 + i * 11, i % 2 ? 11.4 : 14, i % 2 ? 1.25 : 1.05, cs[i], cs[i] === '#FFFFFF' ? '#F5C04A' : '#FFE9A8');
    return o;
  }
  function buque(x, y, s, papel) {
    return grupo(x, y, s, ramo(0, -7, -60, .9) + ramo(0, -7, -120, .9) + flor(-3.2, -10, .95, '#E0567C', '#FFE9A8') + flor(3.2, -10, .95, '#B58AD6', '#FFE9A8') + flor(0, -13, 1, '#FFFFFF') +
      '<path d="M-5.4 -8.4 L5.4 -8.4 L1.8 0 H-1.8Z" fill="' + papel + '"/><path d="M-5.4 -8.4 L0 -5.4 L5.4 -8.4 L1.8 0 H-1.8Z" fill="#fff" opacity=".28"/>' + laco(0, -3, .25, '#A21F52', '#7A1640'));
  }
  function balao(x, y, s, cor, formaCoracao) {
    return grupo(x, y, s, '<path d="M0 4.4 Q1.6 9 -.6 13.5" stroke="#9A9094" stroke-width=".35" fill="none"/>' +
      (formaCoracao ? coracao(0, .6, 1.25, cor) : '<ellipse cx="0" cy="0" rx="3.5" ry="4.2" fill="' + cor + '"/><path d="M-.8 4.9 L0 3.9 L.8 4.9Z" fill="' + cor + '"/>') +
      '<ellipse cx="-1.3" cy="-1.5" rx=".6" ry="1.1" transform="rotate(25 -1.3 -1.5)" fill="#fff" opacity=".6"/>');
  }
  function bolo(x, y, s) {
    var v = [-3, 0, 3].map(function (a, i) { return '<rect x="' + (a - .35) + '" y="-11.6" width=".7" height="3" fill="' + ['#2F8FB5', '#F5C04A', '#4E9A6C'][i] + '"/><path d="M' + a + ' -13.6 C' + (a - .8) + ' -12.6 ' + (a - .5) + ' -11.8 ' + a + ' -11.8 C' + (a + .5) + ' -11.8 ' + (a + .8) + ' -12.6 ' + a + ' -13.6Z" fill="#F58A2C"/>'; }).join('');
    return grupo(x, y, s, v + '<rect x="-9.5" y="-.8" width="19" height=".8" rx=".4" fill="#D5CBC6"/><rect x="-8" y="-5" width="16" height="4.3" rx=".8" fill="#F7B3C6"/><rect x="-5.5" y="-8.8" width="11" height="4" rx=".8" fill="#FFF3F6"/>' +
      '<path d="M-8 -4.6 V-3.2 Q-6.7 -1.8 -5.4 -3.2 T-2.7 -3.2 T0 -3.2 T2.7 -3.2 T5.4 -3.2 T8 -3.2 V-4.6Q8 -5 7.2 -5 H-7.2Q-8 -5 -8 -4.6Z" fill="#A21F52"/>' +
      '<circle cx="-3.4" cy="-6.6" r=".5" fill="#F5C04A"/><circle cx="-1" cy="-7.2" r=".5" fill="#2F8FB5"/><circle cx="1.6" cy="-6.4" r=".5" fill="#D9467E"/><circle cx="3.8" cy="-7.2" r=".5" fill="#4E9A6C"/>');
  }
  function chapeuFesta(x, y, s) {
    return grupo(x, y, s, '<path d="M-3.4 0 L0 -8.4 L3.4 0Z" fill="#2F8FB5"/><path d="M-2.5 -2.2 L2.2 -3 L1.6 -4.4 L-1.9 -3.8Z" fill="#FFF3C9"/><circle cy="-8.6" r="1.2" fill="#D9467E"/><rect x="-3.8" y="-.8" width="7.6" height=".9" rx=".4" fill="#D9467E"/>');
  }
  function confete(x, y, i) {
    var c = ['#D9467E', '#2F8FB5', '#4E9A6C', '#F58A2C', '#7C5CB0'][i % 5];
    return i % 3 ? '<rect x="' + x + '" y="' + y + '" width="1.6" height=".8" rx=".2" transform="rotate(' + i * 47 + ' ' + x + ' ' + y + ')" fill="' + c + '"/>' : '<circle cx="' + x + '" cy="' + y + '" r=".7" fill="' + c + '"/>';
  }
  var CONFETES = [[4, 22], [7, 29], [3, 46], [7, 53], [4, 66], [6, 80], [3, 88], [7, 98], [4, 116], [96, 20], [93, 46], [97, 54], [94, 66], [96, 78], [93, 88], [97, 97], [94, 112], [8, 8], [36, 4], [64, 5], [91, 9], [30, 10], [70, 11]];
  function bigode(x, y, s, cor) { return grupo(x, y, s, '<path d="M0 -.6 C-1.4 -2.4 -3.6 -1.6 -4.4 0 C-5 1 -6 .9 -6.4 .2 C-6.2 2.6 -2.2 3 0 .9 C2.2 3 6.2 2.6 6.4 .2 C6 .9 5 1 4.4 0 C3.6 -1.6 1.4 -2.4 0 -.6Z" fill="' + cor + '"/>'); }
  function chapeu(x, y, s) { return grupo(x, y, s, '<rect x="-8" y="-1.5" width="16" height="1.5" rx=".75" fill="#6B4A2F"/><path d="M-5 -1.4 C-5 -6.6 -4 -7.4 -1.6 -6.8 Q0 -6 1.6 -6.8 C4 -7.4 5 -6.6 5 -1.4Z" fill="#7D5839"/><rect x="-5" y="-3" width="10" height="1.6" fill="#2B2B33"/>'); }
  function trofeu(x, y, s) {
    return grupo(x, y, s, '<path d="M-3 -9 C-6.4 -9 -5.6 -4.8 -2.4 -4.6 M3 -9 C6.4 -9 5.6 -4.8 2.4 -4.6" stroke="#E0A72E" stroke-width=".9" fill="none"/><path d="M-3.4 -10 H3.4 C3.4 -5.6 2 -3.8 0 -3.6 C-2 -3.8 -3.4 -5.6 -3.4 -10Z" fill="#F5C04A"/><rect x="-.7" y="-3.8" width="1.4" height="2" fill="#E0A72E"/><rect x="-2.8" y="-1.9" width="5.6" height="1.9" rx=".4" fill="#5B3A1E"/>' + estrela(0, -7.4, 1.4, '#fff'));
  }
  function gravata(x, y, s, cor) { return grupo(x, y, s, '<path d="M-1.8 -6 H1.8 L1 -3.6 H-1Z" fill="' + cor + '"/><path d="M-1 -3.6 H1 L2.4 5 L0 7.4 L-2.4 5Z" fill="' + cor + '"/><path d="M-1.5 -.4 L1.3 -1.8 L1.5 -.6 L-1.7 .9Z M-2 2.6 L1.8 .8 L2 2 L-2.2 3.9Z" fill="#fff" opacity=".45"/>'); }
  function maca(x, y, s) { return grupo(x, y, s, '<path d="M0 -6.6 C-1.2 -7.8 -4.6 -7.6 -4.6 -4 C-4.6 -1.2 -2.6 0 -1.6 0 C-.8 0 -.6 -.3 0 -.3 C.6 -.3 .8 0 1.6 0 C2.6 0 4.6 -1.2 4.6 -4 C4.6 -7.6 1.2 -7.8 0 -6.6Z" fill="#D6293E"/><path d="M0 -6.6 Q0 -8.6 1 -9.4" stroke="#5B3A1E" stroke-width=".7" fill="none" stroke-linecap="round"/><path d="M.7 -8 C1.8 -9.6 3.8 -9.4 4.2 -8.8 C3.2 -7.4 1.6 -7.3 .7 -8Z" fill="#4E9A6C"/><ellipse cx="-2.6" cy="-4.8" rx=".7" ry="1.3" transform="rotate(20 -2.6 -4.8)" fill="#fff" opacity=".55"/>'); }
  function lapis(x, y, ang, s, cor) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ') scale(' + s + ')"><rect x="-.9" y="-9" width="1.8" height="9" fill="' + cor + '"/><rect x="-.3" y="-9" width=".6" height="9" fill="#fff" opacity=".3"/><path d="M-.9 -9 L0 -11.4 L.9 -9Z" fill="#F2D2B6"/><path d="M-.35 -10.5 L0 -11.4 L.35 -10.5Z" fill="#2B2B33"/></g>'; }
  function potelapis(x, y, s) { return grupo(x, y, s, lapis(-1.6, -3, -14, .8, '#F5C04A') + lapis(0, -3, 0, .9, '#D9467E') + lapis(1.7, -3, 14, .8, '#4A8FC2') + '<path d="M-3.2 -6 H3.2 L2.8 0 H-2.8Z" fill="#F58A2C"/><rect x="-3.4" y="-6.4" width="6.8" height="1.2" rx=".5" fill="#DB7420"/>'); }
  function urso(x, y, s) {
    return grupo(x, y, s, '<circle cx="-3" cy="-11.6" r="1.6" fill="#B98254"/><circle cx="3" cy="-11.6" r="1.6" fill="#B98254"/><circle cx="-3" cy="-11.6" r=".8" fill="#EBC9A4"/><circle cx="3" cy="-11.6" r=".8" fill="#EBC9A4"/><ellipse cx="0" cy="-3.4" rx="3.9" ry="3.6" fill="#B98254"/><ellipse cx="0" cy="-3.1" rx="2.2" ry="2.4" fill="#EBC9A4"/><circle cx="0" cy="-9" r="3.7" fill="#C28D5E"/>' +
      '<ellipse cx="0" cy="-7.9" rx="1.7" ry="1.3" fill="#EBC9A4"/><circle cx="-1.4" cy="-9.6" r=".42" fill="#2B2B33"/><circle cx="1.4" cy="-9.6" r=".42" fill="#2B2B33"/><ellipse cx="0" cy="-8.4" rx=".55" ry=".38" fill="#2B2B33"/><path d="M-.7 -7.5 Q0 -6.9 .7 -7.5" stroke="#2B2B33" stroke-width=".25" fill="none"/><ellipse cx="-3.2" cy="-.9" rx="1.6" ry="1.2" fill="#B98254"/><ellipse cx="3.2" cy="-.9" rx="1.6" ry="1.2" fill="#B98254"/>' + laco(0, -5.6, .2, '#E58BAA', '#C4637F'));
  }
  function mamadeira(x, y, s) { return grupo(x, y, s, '<rect x="-2.6" y="-7.4" width="5.2" height="7.4" rx="1.2" fill="#FFFFFF" stroke="#B9AFC6" stroke-width=".3"/><path d="M-2.4 -4.6 H2.4 V-1.2 Q2.4 -.2 1.4 -.2 H-1.4 Q-2.4 -.2 -2.4 -1.2Z" fill="#FFF0C9"/><rect x="-2.9" y="-8.8" width="5.8" height="1.6" rx=".5" fill="#7FB7C9"/><path d="M-1.3 -8.8 Q-1.2 -10.2 -.6 -10.6 Q-.6 -11.8 0 -11.8 Q.6 -11.8 .6 -10.6 Q1.2 -10.2 1.3 -8.8Z" fill="#F0B99A"/><path d="M.6 -5.6 H2 M.6 -4.2 H2 M.6 -2.8 H2" stroke="#8C84A0" stroke-width=".25"/>'); }
  function cubos(x, y, s) {
    function cubo(a, b, cor, l) { return '<rect x="' + a + '" y="' + b + '" width="4.6" height="4.6" rx=".6" fill="' + cor + '"/><rect x="' + (a + .6) + '" y="' + (b + .6) + '" width="3.4" height="3.4" rx=".4" fill="#fff" opacity=".85"/>' + (l === 'c' ? coracao(a + 2.3, b + 2.4, .38, cor) : estrela(a + 2.3, b + 2.4, 1.2, cor)); }
    return grupo(x, y, s, cubo(-4.9, -4.6, '#E58BAA', 'c') + cubo(.2, -4.6, '#7FB7C9', 'e') + cubo(-2.3, -9.3, '#F5C04A', 'c'));
  }
  function neveNoTopo() {
    return '<path d="M9 24 C8 15 14 11.4 24 12.4 C36 10.4 48 12.2 58 11.2 C70 10.2 92 10.4 91 23 C90.6 26 87.6 26 87 23 C86 20.2 83 20.4 82 22 C80.6 24.4 78 24 77 21.4 C75.6 19 72 19.4 70 20.4 C66 22.2 64 19.4 60 19.6 C55 20 54 22 50 21.2 C46 20.2 45 18.8 41 19.6 C37 20.4 36 23 32.6 22 C30 21 29 19.4 26 20.4 C23 21.6 23 25.4 20.4 25 C17.6 24.6 18 21.6 15.4 22 C13 22.4 13.6 27 11.4 27 C9.6 27 9.2 25.6 9 24Z" fill="#FFFFFF"/>' +
      '<path d="M16 16 C24 13.6 40 14.6 52 13.8" stroke="#DCE9F2" stroke-width=".8" fill="none" stroke-linecap="round"/>';
  }
  function fundoLiso(cor) { return '<rect width="100" height="140" fill="' + cor + '"/>'; }
  var FRASE_DIA = 'Uma memória para ver todos os dias.';

  CARTOES.geladeiraVermelha = {
    nome: 'Geladeira vermelha (o ano todo)',
    fundo: fundoLiso('#FFF8EF') + espalhar(LADOS, function (p, i) { return coracao(p[0], p[1], i % 2 ? .65 : .8, i % 2 ? '#F5C04A' : '#D6293E'); }) +
      vasinho(25, 16.4, .95, '#FFFFFF') + '<path d="M21.9 10.7 H28.1 L27.6 16 H22.4Z" fill="none" stroke="#D9CBBE" stroke-width=".3"/>' + livros(50, 16.2, 1) + xicara(75, 16.2, 1, '#2F5D8A') +
      geladeira({ id: 'verm', corpo: '#A3152B', clara: '#E2546A', porta: '#CC2E45', lado: '#B92138' }),
    textos: textosGeladeira('#FFF1DC', '#FFFFFF'),
    vaga: { cor: '#8E0B21', fundo: 'rgba(255,250,244,.9)' },
    padrao: { titulo: 'Com carinho', frase1: FRASE_DIA, frase2: RECADO_IMA }
  };
  CARTOES.geladeiraNatalVermelha = {
    nome: 'Geladeira de Natal (vermelha com neve)',
    fundo: fundoLiso('#E6F0F4') + espalhar([[5, 34, 2.4], [95, 40, 2.6], [4.6, 60, 1.8], [95.4, 70, 2], [5, 88, 2.6], [95, 98, 2.2], [12, 6, 2], [34, 5, 1.6], [64, 6, 1.8], [89, 5, 2.2]], function (p) { return floco(p[0], p[1], p[2], '#FFFFFF', .45); }) +
      '<path d="M-2 133 Q24 128 50 132 T102 131 V142 H-2Z" fill="#FFFFFF"/>' +
      geladeira({ id: 'natverm', corpo: '#9E1429', clara: '#DC4A60', porta: '#C5283F', lado: '#B21D34' }) + neveNoTopo() +
      azevinho(50, 13.4, 0, 1.05) + bola(22, 19.5, 2.3, '#E9C46A') + bola(79, 20.5, 2.3, '#1E6B3A') +
      presente(2.5, 137, 12, 9, '#1E6B3A', '#F0C75E') + presente(84, 137, 13, 11, '#E9C46A', '#C8102E') + presente(79, 137.6, 7, 5.5, '#FFFFFF', '#1E6B3A'),
    textos: textosGeladeira('#FFF1DC', '#FFFFFF').map(function (t) { if (t.campo === 'titulo') { t.y = 35.5; } if (t.campo === 'frase1') { t.y = 42.5; } return t; }),
    vaga: { cor: '#8E0B21', fundo: 'rgba(255,250,244,.9)' },
    padrao: { titulo: 'Feliz Natal', frase1: 'Um pedacinho do nosso Natal para você.', frase2: 'Que este Natal seja cheio de amor, luz e boas memórias.' }
  };
  CARTOES.geladeiraMaes = {
    nome: 'Geladeira Dia das Mães',
    fundo: fundoLiso('#FFF9F3') + espalhar(LADOS, function (p, i) { return i % 2 ? coracao(p[0], p[1], .75, '#E0567C') : flor(p[0], p[1], .62, ['#B58AD6', '', '#F58F6C', '', '#E0567C'][i], '#F5C04A'); }) +
      geladeira({ id: 'maes', corpo: '#E99A86', clara: '#FFE3DA', porta: '#FBCDBF', lado: '#F4B5A4' }) + floreira() + buque(9, 137.5, .95, '#F5C04A') + buque(91, 137.5, .95, '#F7B3C6'),
    textos: textosGeladeira('#A21F52', '#6A2A36'),
    vaga: { cor: '#A21F52', fundo: 'rgba(255,255,255,.6)' },
    padrao: { titulo: 'Feliz Dia das Mães', frase1: 'Para a melhor mãe do mundo.', frase2: 'Obrigado por encher a nossa vida de amor todos os dias.' }
  };
  CARTOES.geladeiraPais = {
    nome: 'Geladeira Dia dos Pais',
    fundo: fundoLiso('#F7F5EF') + espalhar(LADOS, function (p, i) { return i % 2 ? estrela(p[0], p[1], 1.6, '#E0A72E') : (i === 2 ? bigode(p[0], p[1], .62, '#3B3A44') : gravata(p[0], p[1], .68, i ? '#C23B4A' : '#2F6F8F')); }) +
      xicara(24, 16.2, 1.05, '#C23B4A') + chapeu(50, 16.2, 1.1) + trofeu(76, 16.2, 1.05) +
      geladeira({ id: 'pais', corpo: '#1F4A63', clara: '#4F88A6', porta: '#34708F', lado: '#285E7B' }),
    textos: textosGeladeira('#FFE9B8', '#FFFFFF'),
    vaga: { cor: '#1F4A63', fundo: 'rgba(255,255,255,.9)' },
    padrao: { titulo: 'Feliz Dia dos Pais', frase1: 'Para o melhor pai do mundo.', frase2: 'Nosso herói de todos os dias.' }
  };
  CARTOES.geladeiraAniversario = {
    nome: 'Geladeira de aniversário',
    fundo: fundoLiso('#FFFDF6') + espalhar(CONFETES, function (p, i) { return confete(p[0], p[1], i); }) +
      balao(5, 33, .85, '#D9467E') + balao(95, 32, .85, '#2F8FB5') + chapeuFesta(24, 16.2, 1.05) + bolo(50, 16.2, 1) + presente(71, 16.2, 10, 6.4, '#4E9A6C', '#FFF3C9') +
      geladeira({ id: 'aniv', corpo: '#EBA92B', clara: '#FFF0BF', porta: '#FCD978', lado: '#F6C650' }) +
      presente(2.5, 137, 12, 9, '#D9467E', '#FFF3C9') + presente(84, 137, 13, 11, '#2F8FB5', '#FFF3C9') + presente(79, 137.6, 7, 5.5, '#FFFFFF', '#D9467E'),
    textos: textosGeladeira('#A21F52', '#5B3A1E'),
    vaga: { cor: '#A21F52', fundo: 'rgba(255,255,255,.65)' },
    padrao: { titulo: 'Feliz Aniversário', frase1: 'Hoje o dia é todo seu!', frase2: 'Obrigado por fazer parte desta festa e das nossas memórias.' }
  };
  CARTOES.geladeiraNamorados = {
    nome: 'Geladeira Dia dos Namorados',
    fundo: fundoLiso('#FDE9EE') + espalhar(LADOS.slice(2), function (p, i) { return coracao(p[0], p[1], i % 2 ? .65 : .9, i % 2 ? '#F29BB0' : '#D6293E'); }) +
      balao(5, 30, .85, '#D6293E', true) + balao(95, 26, .85, '#E8688A', true) + xicara(42, 16.2, 1.1, '#D6293E') + grupo(58, 16.2, 1, '<g transform="scale(-1 1)">' + xicara(0, 0, 1.1, '#3B3A44') + '</g>') + coracao(50, 5.4, 1, '#D6293E') + coracao(46.6, 2.6, .4, '#E8688A') + coracao(53.6, 2.2, .45, '#E8688A') +
      vasinho(21, 16.4, .85, '#F29BB0') + livros(78, 16.2, .85) +
      geladeira({ id: 'namor', corpo: '#CF3B55', clara: '#FFFFFF', porta: '#FFF6F2', lado: '#FBE3E1' }),
    textos: textosGeladeira('#B3122E', '#5A2430'),
    vaga: { cor: '#D6293E', fundo: 'rgba(253,233,238,.7)' },
    padrao: { titulo: 'Eu amo você', frase1: 'Você é a minha melhor memória.', frase2: 'Para lembrar de nós toda vez que abrir a geladeira.' }
  };
  CARTOES.geladeiraProfessora = {
    nome: 'Geladeira para professora',
    fundo: fundoLiso('#FFFBF0') + espalhar(LADOS, function (p, i) { return i % 2 ? estrela(p[0], p[1], 1.6, '#F5C04A') : lapis(p[0], p[1] + 5, i === 2 ? -12 : 10, .95, ['#F58A2C', '', '#4A8FC2', '', '#D9467E'][i]); }) +
      maca(24, 16.2, 1.1) + livros(50, 16.2, 1.15) + potelapis(76, 16.2, .95) +
      geladeira({ id: 'prof', corpo: '#1F5C43', clara: '#4F9474', porta: '#33775A', lado: '#286A4E' }),
    textos: textosGeladeira('#FFE9B8', '#FFFFFF'),
    vaga: { cor: '#1F5C43', fundo: 'rgba(255,255,255,.9)' },
    padrao: { titulo: 'Obrigado, Prô!', frase1: 'Você marcou a nossa história.', frase2: 'Obrigado por ensinar com tanto carinho e dedicação.' }
  };
  CARTOES.geladeiraBebe = {
    nome: 'Geladeira nascimento e chá de bebê',
    fundo: fundoLiso('#FBF8FF') + espalhar(LADOS, function (p, i) { return i % 2 ? estrela(p[0], p[1], 1.6, '#F5C04A') : coracao(p[0], p[1], .8, ['#E58BAA', '', '#7FB7C9', '', '#B58AD6'][i]); }) +
      mamadeira(24, 16.2, 1.05) + urso(50, 16.4, 1.1) + cubos(76, 16.2, 1.05) +
      geladeira({ id: 'bebe', corpo: '#B49BD0', clara: '#EFE6F9', porta: '#D9C9EC', lado: '#C9B5E0' }),
    textos: textosGeladeira('#5F3F86', '#4A3A60'),
    vaga: { cor: '#7C5CB0', fundo: 'rgba(255,255,255,.6)' },
    padrao: { titulo: 'Cheguei!', frase1: 'Uma lembrancinha com muito amor.', frase2: 'Obrigado por fazer parte da minha história desde o começo.' }
  };

  // ---------- Cartões de fé: ilustração em cima, texto no meio e o ímã embaixo ----------
  var VERDE = '#6F8F6B', VINHO = '#8C2F39', DOURADO = '#B98F3C';
  function raminho(x, y, s, ang, cor) {
    var o = '<path d="M0 5 Q.6 0 0 -5.4" stroke="' + cor + '" stroke-width=".5" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-6" rx=".8" ry="1.6" fill="' + cor + '"/>';
    [3, .6, -1.8, -4].forEach(function (b, i) { var t = 1 - i * .13; [-1, 1].forEach(function (d) { o += '<ellipse cx="' + n(d * 1.9 * t) + '" cy="' + n(b - 1) + '" rx="' + n(.75 * t) + '" ry="' + n(1.9 * t) + '" transform="rotate(' + d * 52 + ' ' + n(d * 1.9 * t) + ' ' + n(b - 1) + ')" fill="' + cor + '"' + (d < 0 ? ' opacity=".82"' : '') + '/>'; }); });
    return grupo(x, y, s, o, ang);
  }
  function pinheirinho(x, y, s) { return grupo(x, y, s, '<rect x="-.6" y="3" width="1.2" height="2" fill="#8A6A48"/><path d="M0 -6 L2.4 -2.4 H1.4 L3.2 .4 H2 L4 3.4 H-4 L-2 .4 H-3.2 L-1.4 -2.4 H-2.4Z" fill="' + VERDE + '"/><circle cx="-.8" cy="-1" r=".4" fill="#E9C46A"/><circle cx="1" cy=".9" r=".4" fill="#C9505B"/><circle cx="-1.3" cy="2.2" r=".4" fill="#E9C46A"/>' + estrela(0, -6.4, 1.1, DOURADO)); }
  function bengala(x, y, s, lado) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s * lado) + ' ' + s + ')"><path d="M0 5 V-2.4 A2.2 2.2 0 0 1 4.4 -2.4 V-1.4" stroke="#F0CFCB" stroke-width="1.7" fill="none" stroke-linecap="round"/><path d="M0 5 V-2.4 A2.2 2.2 0 0 1 4.4 -2.4 V-1.4" stroke="' + VINHO + '" stroke-width="1.7" fill="none" stroke-dasharray="1.2 1.1"/></g>'; }
  function lanterna(x, y, s) {
    return '<circle cx="' + x + '" cy="' + n(y + 8 * s) + '" r="' + n(7.5 * s) + '" fill="#F9DD84" opacity=".28"/><circle cx="' + x + '" cy="' + n(y + 8 * s) + '" r="' + n(5 * s) + '" fill="#F9DD84" opacity=".35"/>' +
      grupo(x, y, s, '<path d="M0 -5 V1" stroke="#9A7440" stroke-width=".5"/><circle cy="1.6" r=".9" fill="none" stroke="#9A7440" stroke-width=".5"/><path d="M-3 5 L0 2.4 L3 5Z" fill="#9A7440"/><path d="M-2.5 5 H2.5 L2 11.4 H-2Z" fill="#FFF2C2" stroke="#9A7440" stroke-width=".6"/><rect x="-.6" y="8.2" width="1.2" height="3" fill="#fff" stroke="#D9C48F" stroke-width=".15"/><path d="M0 5.8 C-.9 7 -.6 8.1 0 8.1 C.6 8.1 .9 7 0 5.8Z" fill="#F0932B"/><rect x="-2.8" y="11.2" width="5.6" height="1.1" rx=".4" fill="#9A7440"/>');
  }
  function arcoJesus(id) {
    // arco de 54 mm com a ilustração; a base some devagar no fundo creme
    var arco = 'M23 50 V31 C23 15 35 6 50 6 C65 6 77 15 77 31 V50';
    return '<defs><clipPath id="arco-' + id + '"><path d="' + arco + 'Z"/></clipPath><linearGradient id="some-' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FDF8EC" stop-opacity="0"/><stop offset="1" stop-color="#FDF8EC"/></linearGradient></defs>' +
      '<g clip-path="url(#arco-' + id + ')"><rect x="22" y="5" width="56" height="46" fill="#1F4650"/>' + (typeof ARTES !== 'undefined' ? '<image href="' + ARTES.jesus + '" x="20.6" y="-1.6" width="58.6" height="58.6" preserveAspectRatio="xMidYMid slice"/>' : '') +
      '<rect x="22" y="44.5" width="56" height="5.6" fill="url(#some-' + id + ')"/></g>' +
      '<path d="' + arco + '" fill="none" stroke="#FDF8EC" stroke-width="2.2"/><path d="' + arco + '" fill="none" stroke="' + DOURADO + '" stroke-width="1"/>' + estrela(50, 5.6, 3, '#FDF8EC') + estrela(50, 5.6, 2.3, '#D9A93F');
  }
  function textosFe() {
    return [
      { campo: 'titulo', x: 50, y: 57.4, size: 9.2, font: 'script', fill: '#A97B22', cabe: 18 },
      { campo: 'frase1', x: 50, y: 64.8, size: 3.8, font: 'serif', italic: true, fill: '#7A2430', max: 32 },
      { campo: 'frase2', x: 50, y: 131.6, size: 3.2, font: 'serif', italic: true, fill: '#7A2430', max: 48 },
      { campo: 'assinatura', x: 50, y: 138, size: 4.6, font: 'script', fill: '#A97B22', cabe: 34 }
    ];
  }
  function ladosFe(itens) {
    // a mesma coluna de enfeites dos dois lados, espelhada
    return itens.map(function (f, i) { var y = 50 + i * 12; return f(9, y, 1, i) + f(91, y, -1, i); }).join('') +
      itens.map(function (f, i) { return i ? '<circle cx="' + (i % 2 ? 11.5 : 6.5) + '" cy="' + (44 + i * 12) + '" r=".55" fill="#D9A93F"/><circle cx="' + (i % 2 ? 88.5 : 93.5) + '" cy="' + (44 + i * 12) + '" r=".55" fill="#D9A93F"/>' : ''; }).join('');
  }
  function eRamo(x, y, l) { return raminho(x, y, .82, 14 * l, VERDE); }
  function eArvore(x, y) { return pinheirinho(x, y, .85); }
  function eFloco(x, y) { return floco(x, y, 3.4, VINHO, .5); }
  function eBengala(x, y, l) { return bengala(x - 1.6 * l, y, .85, l); }
  function ePomba(x, y, l) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (l * .8) + ' .8)"><path d="M-5 1.4 C-3.4 1.6 -2.4 1 -1.6 .2 C-3 -2.6 -2.2 -4.6 -.6 -5.6 C-.2 -3.6 1 -2.4 2.2 -1.6 C3 -2.8 4.4 -2.6 4.8 -1.6 L6 -1.2 L4.8 -.6 C4.4 2 2 3.6 -.6 3.2 C-2.4 3 -4 2.6 -5 1.4Z" fill="#fff" stroke="#8FA7B5" stroke-width=".45" stroke-linejoin="round"/><circle cx="4" cy="-1.5" r=".28" fill="#3B3A44"/></g>'; }
  function eCoracao(x, y) { return coracao(x, y, .85, VINHO); }
  function eCruz(x, y) { return '<path d="M' + x + ' ' + (y - 4) + ' V' + (y + 4) + ' M' + (x - 2.4) + ' ' + (y - 1.4) + ' H' + (x + 2.4) + '" stroke="' + DOURADO + '" stroke-width="1.1" stroke-linecap="round"/>'; }

  CARTOES.feJesusNatal = {
    nome: 'Jesus com a criança (Natal)',
    fundo: fundoLiso('#FDF8EC') + lanterna(13, 15, .95) + lanterna(87, 15, .95) +
      '<path d="M23 30 C22 17 16 10 6 10.2 M77 30 C78 17 84 10 94 10.2" stroke="' + DOURADO + '" stroke-width=".8" fill="none" stroke-linecap="round"/>' +
      azevinho(7, 9, 35, .8) + azevinho(93, 9, 145, .8) + estrela(17, 5.6, 1.3, '#D9A93F') + estrela(83, 5.6, 1.3, '#D9A93F') + estrela(28, 6.4, 1, '#D9A93F') + estrela(72, 6.4, 1, '#D9A93F') + estrela(6, 36, 1.2, '#D9A93F') + estrela(94, 36, 1.2, '#D9A93F') +
      arcoJesus('natal') + azevinho(22.5, 45, 150, .8) + azevinho(77.5, 45, 30, .8) + ladosFe([eRamo, eArvore, eRamo, eFloco, eBengala, eRamo, eArvore, eFloco]),
    textos: textosFe(),
    vaga: { cor: '#B98F3C', fundo: '#FFFFFF', y: 71 },
    padrao: { titulo: 'Feliz Natal!', frase1: 'Que Jesus abençoe a sua vida e ilumine os seus caminhos.', frase2: 'Amo você!' }
  };
  CARTOES.feJesus = {
    nome: 'Jesus com a criança (o ano todo)',
    fundo: fundoLiso('#FDF8EC') + raminho(11, 25, 1.5, 12, VERDE) + raminho(89, 25, 1.5, -12, VERDE) + raminho(17, 12, 1, 40, '#8FAE89') + raminho(83, 12, 1, -40, '#8FAE89') +
      estrela(6, 9, 1.3, '#D9A93F') + estrela(94, 9, 1.3, '#D9A93F') + estrela(28, 6.4, 1, '#D9A93F') + estrela(72, 6.4, 1, '#D9A93F') + estrela(6, 38, 1.1, '#D9A93F') + estrela(94, 38, 1.1, '#D9A93F') +
      arcoJesus('ano') + raminho(23, 46, .9, -35, VERDE) + raminho(77, 46, .9, 35, VERDE) + ladosFe([eRamo, ePomba, eRamo, eCruz, eRamo, eCoracao, eRamo, ePomba]),
    textos: textosFe(),
    vaga: { cor: '#B98F3C', fundo: '#FFFFFF', y: 71 },
    padrao: { titulo: 'Deus te abençoe!', frase1: 'Que Jesus abençoe a sua vida e ilumine os seus caminhos.', frase2: 'Gruda na geladeira e em superfícies metálicas.' }
  };

  // ---------- Orixás e Umbanda: o símbolo de cada um no arco, fio de contas nas laterais ----------
  function traco(d, cor, w) { return '<path d="' + d + '" stroke="' + cor + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function forma(d, cor, extra) { return '<path d="' + d + '" fill="' + cor + '" ' + (extra || '') + '/>'; }
  function bolinha(x, y, r, cor, extra) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="' + cor + '" ' + (extra || '') + '/>'; }
  function espelhado(m) { return m + '<g transform="scale(-1 1)">' + m + '</g>'; }
  function buzio(x, y, s, ang) {
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') rotate(' + (ang || 0) + ') scale(' + s + ')"><ellipse rx="1.7" ry="2.5" fill="#FFF6E2" stroke="#C9AE7C" stroke-width=".3"/><path d="M0 -1.9 Q-.5 0 0 1.9 Q.5 0 0 -1.9Z" fill="#7A5A34"/><path d="M-.7 -1.1 H-.2 M-.8 -.3 H-.2 M-.8 .5 H-.2 M.2 -1.1 H.7 M.2 -.3 H.8 M.2 .5 H.8" stroke="#A98B5A" stroke-width=".2"/></g>';
  }
  function fioDeContas(x, cores) {
    // guia: contas nas cores do orixá, com um búzio de tempos em tempos
    var o = '<path d="M' + x + ' 51 V135" stroke="#B9A78A" stroke-width=".3"/>', i, y;
    for (i = 0; i < 29; i++) {
      y = 51.5 + i * 2.95;
      if (i % 7 === 3) { o += buzio(x, y, .62); continue; }
      o += bolinha(x, y, 1.3, cores[i % cores.length], 'stroke="#000" stroke-opacity=".22" stroke-width=".18"') + bolinha(x - .4, y - .45, .35, '#fff', 'opacity=".6"');
    }
    return o;
  }
  function raios(q, r1, r2, cor, op) {
    var o = '', i, a, b = Math.PI / q * .45;
    for (i = 0; i < q; i++) { a = i * 2 * Math.PI / q; o += 'M' + n(r1 * Math.cos(a - b)) + ' ' + n(r1 * Math.sin(a - b)) + ' L' + n(r2 * Math.cos(a - b)) + ' ' + n(r2 * Math.sin(a - b)) + ' L' + n(r2 * Math.cos(a + b)) + ' ' + n(r2 * Math.sin(a + b)) + ' L' + n(r1 * Math.cos(a + b)) + ' ' + n(r1 * Math.sin(a + b)) + 'Z '; }
    return forma(o, cor, 'opacity="' + op + '"');
  }
  function ondas(y, cor, op) { return forma('M-30 ' + y + ' Q-25 ' + (y - 3) + ' -20 ' + y + ' T-10 ' + y + ' T0 ' + y + ' T10 ' + y + ' T20 ' + y + ' T30 ' + y + ' V26 H-30Z', cor, 'opacity="' + (op || 1) + '"'); }
  function raioCeu(x, y, s, cor) { return grupo(x, y, s, forma('M1.6 -8 L-3 .8 H-.2 L-1.8 8 L3.4 -1.8 H.4Z', cor)); }
  function pomba(x, y, s) {
    return grupo(x, y, s, forma('M-1 1 C-7 -1 -11 -6 -12.5 -11 C-7.5 -10.5 -2.5 -8 .5 -3.6Z', '#EEF3F7', 'stroke="#9FB2C0" stroke-width=".35"') +
      forma('M-10 6.4 C-7 5.6 -5 3.6 -3 1 C-1 -2.4 2.4 -4 5.6 -3.8 C6.4 -5.4 8.6 -5.6 9.6 -4.2 L11.6 -3.4 L9.8 -2.8 C9.4 1.6 5 5.2 0 5 C-2.6 5.2 -6 6.8 -8.6 9 L-8.2 7 L-10.6 7.6Z', '#FFFFFF', 'stroke="#9FB2C0" stroke-width=".35" stroke-linejoin="round"') +
      forma('M-.6 .8 C-2.4 -5 -1.6 -10.6 1.8 -14.6 C5 -10 5.6 -4.6 3.6 .4 C2.4 1.8 .4 1.9 -.6 .8Z', '#FFFFFF', 'stroke="#9FB2C0" stroke-width=".35" stroke-linejoin="round"') +
      traco('M1 -1 C.6 -5 .9 -8 2 -11 M2.4 -.6 C2.8 -4 2.8 -6.4 2.6 -8.6', '#C3D0DA', .3) + bolinha(8.2, -3.8, .4, '#33414D'));
  }
  function vela(x, y, s) {
    return bolinha(x, y - 13 * s, 7 * s, '#FFE9A8', 'opacity=".28"') + bolinha(x, y - 13 * s, 4 * s, '#FFE9A8', 'opacity=".4"') +
      grupo(x, y, s, '<rect x="-1.7" y="-10" width="3.4" height="10" rx=".5" fill="#FFFFFF" stroke="#D8CDB8" stroke-width=".25"/><path d="M0 -10 V-11.4" stroke="#6B5A46" stroke-width=".35"/><path d="M0 -15.4 C-1.7 -13 -1.4 -11 0 -11 C1.4 -11 1.7 -13 0 -15.4Z" fill="#F39A2B"/><path d="M0 -13.6 C-.8 -12.4 -.6 -11.3 0 -11.3 C.6 -11.3 .8 -12.4 0 -13.6Z" fill="#FFE27A"/>');
  }
  function abebe(cor, borda, miolo) {
    // leque-espelho de Oxum e de Iemanjá
    var i, a, o = '<rect x="-1.1" y="6" width="2.2" height="13" rx="1.1" fill="' + borda + '"/>' + bolinha(0, 19, 1.7, borda) + bolinha(0, -4, 12, cor, 'stroke="' + borda + '" stroke-width="1"');
    for (i = 0; i < 20; i++) { a = i * Math.PI / 10; o += bolinha(12 * Math.cos(a), -4 + 12 * Math.sin(a), 1, i % 2 ? borda : '#fff', 'stroke="' + borda + '" stroke-width=".3"'); }
    return o + bolinha(0, -4, 8, '#F4FBFF', 'stroke="' + borda + '" stroke-width=".7"') + forma('M-5.4 -6.6 A6 6 0 0 1 -1 -9.8', 'none', 'stroke="#fff" stroke-width="1.2" stroke-linecap="round"') + miolo;
  }
  function mata(c1, c2) {
    return [[-24, 25, -8], [-17, 27, 10], [18, 27, -10], [25, 25, 8]].map(function (p, i) {
      var o = traco('M0 0 V-24', c1, .6), k; for (k = 0; k < 7; k++) o += espelhado(forma('M0 ' + (-3 - k * 3) + ' C3 ' + (-7 - k * 3) + ' 7 ' + (-7 - k * 3) + ' ' + (9 - k * .9) + ' ' + (-4 - k * 3.2) + ' C6 ' + (-4 - k * 3) + ' 3 ' + (-3 - k * 3) + ' 0 ' + (-3 - k * 3) + 'Z', i % 2 ? c1 : c2)); return grupo(p[0], p[1], .9, o, p[2]);
    }).join('');
  }
  var EMBLEMAS = {
    oxala: raios(24, 8, 40, '#FFFFFF', .45) + bolinha(0, -2, 15, '#FFFFFF', 'opacity=".45"') +
      // opaxorô: o cajado de Oxalá
      '<rect x="-.7" y="-17" width="1.4" height="42" fill="#A9B7C2"/><rect x="-.3" y="-17" width=".5" height="42" fill="#EEF3F6"/>' +
      [[-6, 9], [1, 11], [8, 13]].map(function (d) { var w = d[1], o = forma('M' + -w + ' ' + (d[0] + 2) + ' Q0 ' + (d[0] - 3.4) + ' ' + w + ' ' + (d[0] + 2) + 'Z', '#DCE5EB', 'stroke="#93A5B2" stroke-width=".35"'), i; for (i = -2; i <= 2; i++) o += traco('M' + n(i * w * .42) + ' ' + (d[0] + 2) + ' v1.8', '#93A5B2', .25) + bolinha(i * w * .42, d[0] + 4.2, .6, '#fff', 'stroke="#93A5B2" stroke-width=".25"'); return o; }).join('') +
      pomba(-.6, -11.6, .62),
    iemanja: grupo(18.6, -8, 1, forma('M1.6 -4.4 A4.7 4.7 0 1 0 4.4 2.4 A3.9 3.9 0 0 1 1.6 -4.4Z', '#FFF7DC')) + [[-17, -9], [-12, -16], [-20, 0], [21, 1]].map(function (p) { return estrela(p[0], p[1], 1.2, '#FFFFFF'); }).join('') +
      ondas(7, '#5FA9D6') + ondas(11, '#3F8CC2') + grupo(0, -2, .95, abebe('#DCEBF5', '#8FA9BC', estrela(0, -4, 5, '#6FA8D0'))) + ondas(15, '#2A73AB', .92) + traco('M-24 18 q3 -2 6 0 t6 0 M8 19 q3 -2 6 0 t6 0', '#D8EEFA', .6),
    oxum: raios(20, 10, 40, '#FFF3B8', .4) + ondas(12, '#F3C64A') + grupo(0, -2, .95, abebe('#F9D65C', '#B47B12', coracao(0, -4, 1.35, '#E0A21B'))) + ondas(16, '#DFA628', .92) + espelhado(flor(17, 13, 1, '#FFF1A6', '#D98A12') + flor(22, 7, .75, '#FFFFFF', '#E6A81C')),
    ogum: raios(16, 6, 40, '#8FB3E6', .2) + [1, -1].map(function (l) {
        return '<g transform="scale(' + l + ' 1) rotate(38)"><path d="M-1.7 5 V-16 Q-1.4 -20 1.9 -21.6 Q1.9 -18 1.7 5Z" fill="#E7EDF2" stroke="#7E8C99" stroke-width=".35"/><path d="M.1 4 V-17" stroke="#A9B6C1" stroke-width=".4"/><rect x="-4.6" y="4.6" width="9.2" height="1.8" rx=".9" fill="#D9A93F"/><rect x="-1.1" y="6.4" width="2.2" height="7" rx=".8" fill="#5B3A22"/><circle cy="14.2" r="1.5" fill="#D9A93F"/></g>'; }).join('') +
      forma('M-7.5 -6 Q0 -9 7.5 -6 C8 1.6 5 7 0 9.6 C-5 7 -8 1.6 -7.5 -6Z', '#B3202E', 'stroke="#E7C66A" stroke-width=".8"') + forma('M-1 -4.4 H1 V-1 H4.2 V1 H1 V5.4 H-1 V1 H-4.2 V-1 H-1Z', '#FFFFFF'),
    oxossi: mata('#1F6B45', '#2F8A58') +
      // ofá: arco e flecha numa peça só
      traco('M-13 8 C-14 -12 14 -12 13 8', '#5B3A1E', 2.2) + traco('M-13 8 C-14 -12 14 -12 13 8', '#C08A45', 1.1) + traco('M-13 8 H13', '#F2E7CB', .5) +
      '<rect x="-.6" y="-13" width="1.2" height="29" fill="#E9D3A0"/>' + forma('M0 -20 L3.4 -12 L0 -13.6 L-3.4 -12Z', '#EDF2F4', 'stroke="#8795A0" stroke-width=".35"') + espelhado(forma('M.4 10 L4 13 V18 L.4 15Z', '#38A6C9')) + bolinha(0, -6.9, 1.5, '#38A6C9'),
    xango: raios(16, 6, 40, '#F7C873', .22) + raioCeu(-18, -4, .95, '#FFD766') + raioCeu(18, -4, .95, '#FFD766') +
      forma('M-26 26 L-19 15 L-10 19 L-3 14 L7 18 L16 14 L27 26Z', '#6B4430') + forma('M-26 26 L-14 20 L-2 22 L10 19 L27 26Z', '#8A5B40') +
      // oxê: o machado de duas lâminas
      '<rect x="-1.1" y="-17" width="2.2" height="36" rx="1" fill="#6E431F"/><rect x="-.6" y="-16" width=".6" height="34" fill="#A8713C"/>' + espelhado(forma('M1 -11 C5 -11 8.6 -13.6 11 -17 C14.6 -10.6 14.6 -3.4 11 3 C8.6 -.4 5 -3 1 -3Z', '#D98A3D', 'stroke="#7A3E12" stroke-width=".5"') + traco('M10.4 -13.8 C12.4 -9.4 12.4 -4.6 10.4 -.2', '#F9D79B', .7)) + bolinha(0, -7, 2, '#F4D08A', 'stroke="#7A3E12" stroke-width=".4"') + bolinha(0, -17.6, 1.7, '#F4D08A', 'stroke="#7A3E12" stroke-width=".4"'),
    iansa: traco('M-26 -8 C-14 -16 -8 -2 2 -9 S18 -14 26 -7 M-26 0 C-16 -7 -8 6 4 -1 S18 -5 26 1 M-26 9 C-14 3 -6 13 6 7 S20 4 26 9', '#FFE1C4', .9) + raioCeu(-19.5, 9, 1.05, '#FFE27A') + raioCeu(19.5, 9, 1.05, '#FFE27A') +
      // borboleta, bicho de Iansã
      espelhado(forma('M.6 -1 C4 -12 14 -14 15.6 -8.6 C16.6 -4 10 .6 .8 1.2Z', '#E2572B', 'stroke="#6E1D12" stroke-width=".6"') + forma('M.8 1.4 C8 1.4 13 5 11.4 9.4 C9.6 13.6 2.6 9.6 .6 3Z', '#F08A3C', 'stroke="#6E1D12" stroke-width=".6"') + bolinha(11.6, -8.2, 1.4, '#FFE27A') + bolinha(7.6, -5, 1.1, '#FFE27A') + bolinha(7.4, 6.8, 1.2, '#FFE27A') + traco('M.4 -5 Q2 -10 4.4 -11.6', '#4A1A12', .45)) + '<ellipse cy="1" rx="1" ry="6.4" fill="#4A1A12"/>',
    nana: raios(18, 8, 40, '#FFFFFF', .18) + ondas(16, '#6F5490') + ondas(20, '#574078') +
      // ibiri: feixe de palha curvado, com búzios
      traco('M-3 21 C-5 6 -9 -6 -4 -13 C1 -19.6 10 -15 7.6 -8 C6 -3.6 .8 -4.6 1.4 -8', '#8A6A3A', 5.2) + traco('M-3 21 C-5 6 -9 -6 -4 -13 C1 -19.6 10 -15 7.6 -8 C6 -3.6 .8 -4.6 1.4 -8', '#DDBE83', 4.2) + traco('M-4 14 l2.8 -.6 M-5.4 7 l2.8 -.8 M-7.2 0 l3 -.8', '#7A4FA0', 1.3) + buzio(-6.6, -6.2, .8, 10) + buzio(-2.6, -13.4, .8, 50) + buzio(4.4, -14, .8, 110) + espelhado(flor(18, 9, .95, '#E4D3F2', '#8D63B5')),
    omolu: raios(18, 8, 40, '#F2DCAA', .2) +
      // xaxará de palha e as pipocas (as flores do Velho)
      forma('M-3 20 L-1.6 -8 H1.6 L3 20Z', '#CDA35C', 'stroke="#7A5526" stroke-width=".4"') + [-7, -4.6, -2.3, 0, 2.3, 4.6, 7].map(function (a) { return forma('M-1 -7 L' + n(a - 1) + ' -19 L' + n(a + 1) + ' -19 L1 -7Z', a % 2 ? '#E3C07C' : '#D2A65A', 'stroke="#7A5526" stroke-width=".25"'); }).join('') + [-6, 0, 6, 12].map(function (y, i) { return '<rect x="' + n(-2.4 - i * .25) + '" y="' + y + '" width="' + n(4.8 + i * .5) + '" height="1.8" rx=".6" fill="' + ['#1F1B1A', '#A3262B', '#F7EFE0', '#1F1B1A'][i] + '"/>'; }).join('') + buzio(0, 4, .85) + buzio(0, 10, .85) +
      espelhado([[9, 20], [13, 17.6], [16.6, 20.4], [20.4, 18], [12, 12.6], [18, 12.4], [23, 13.6], [15, 7], [21, 6]].map(function (p) { return grupo(p[0], p[1], .9, bolinha(-1, 0, 1.4, '#FFFDF6') + bolinha(1, -.3, 1.4, '#FFF8E6') + bolinha(0, -1.2, 1.4, '#FFFFFF') + bolinha(0, .7, 1.1, '#FFF3D2') + bolinha(.1, -.1, .5, '#E3B75A')); }).join('')),
    umbanda: raios(14, 9, 40, '#FFF1B8', .55) + bolinha(0, -4, 11, '#FFFFFF', 'opacity=".55"') + pomba(0, -4.6, .92) + vela(-15, 20, .85) + vela(15, 20, .85) + espelhado(raminho(6.6, 16, .85, 62, '#5E8F62')) + estrela(0, 15.6, 2.6, '#E0AE3C'),
    pretoVelho: raios(16, 9, 40, '#FFE9BF', .25) + vela(-13, 14, .95) + forma('M-26 14 H26 V26 H-26Z', '#7A4E2C') + traco('M-26 14 H26', '#A8744A', .8) + traco('M-22 18.4 H-6 M4 20 H22', '#5F3A1E', .4) +
      '<path d="M8.4 1.6 C14.4 .8 14.4 9.4 7.8 9.4" fill="none" stroke="#E9E4D8" stroke-width="1.6"/>' + forma('M-4.6 -1 H8.6 L7.8 11.6 Q7.7 14 5.4 14 H-1.4 Q-3.7 14 -3.8 11.6Z', '#FBF8F0', 'stroke="#B9AC94" stroke-width=".4"') + '<ellipse cx="2" cy="-1" rx="6.6" ry="1.5" fill="#4B2A14" stroke="#B9AC94" stroke-width=".4"/>' + traco('M-.6 -4 q-1.8 -2.4 0 -4.8 t0 -4.6 M4.4 -4 q-1.8 -2.4 0 -4.8 t0 -4.6', '#FFFFFF', .7) + raminho(19, 6, 1.35, 14, '#4F8B57') + raminho(22, 9, .9, 34, '#6BA471'),
    caboclo: mata('#22643F', '#3A8C57') + [-66, -48, -31, -15, 0, 15, 31, 48, 66].map(function (a, i) {
        var c = ['#C8362B', '#F2C544', '#2F8F5B', '#F2C544', '#C8362B', '#F2C544', '#2F8F5B', '#F2C544', '#C8362B'][i];
        return '<g transform="translate(0 9) rotate(' + a + ')"><path d="M0 -6 C-3.4 -12 -2.8 -20 0 -25 C2.8 -20 3.4 -12 0 -6Z" fill="' + c + '" stroke="#3B2413" stroke-width=".3"/><path d="M-1.9 -19.6 C-1.4 -22 -.8 -23.8 0 -25 C.8 -23.8 1.4 -22 1.9 -19.6Z" fill="#FFF8E8"/><path d="M0 -6 V-23.4" stroke="#fff" stroke-width=".35" opacity=".8"/></g>'; }).join('') +
      forma('M-11.6 9.6 Q0 -2 11.6 9.6 L9.6 13.4 Q0 3.4 -9.6 13.4Z', '#8A4E26', 'stroke="#3B2413" stroke-width=".4"') + [-7.6, -3.9, 0, 3.9, 7.6].map(function (x, i) { return bolinha(x, 5.6 + Math.abs(x) * .47, 1.2, i % 2 ? '#F2C544' : '#FFFFFF', 'stroke="#3B2413" stroke-width=".25"'); }).join(''),
    axe: raios(20, 10, 40, '#FFFFFF', .2) + (function () {
        var o = '', i, a, cs = ['#FFFFFF', '#2F7FC1', '#F2C544', '#C8362B', '#2F8F5B', '#7A4FA0', '#E8792F'];
        for (i = 0; i < 35; i++) { a = i * 2 * Math.PI / 35; o += bolinha(16 * Math.cos(a), 16 * Math.sin(a), 1.5, cs[i % 7], 'stroke="#000" stroke-opacity=".3" stroke-width=".2"'); }
        for (i = 0; i < 8; i++) { a = i * Math.PI / 4; o += buzio(9 * Math.cos(a), 9 * Math.sin(a), 1.35, i * 45 + 90); }
        return o + bolinha(0, 0, 4.6, '#F2C544', 'stroke="#8A5A12" stroke-width=".5"') + estrela(0, 0, 4, '#FFFFFF');
      })()
  };
  // m: { nome, ceu [cima, baixo], papel, tinta, titulo, contas [cores], ramo, padrao }
  function cartaoOrixa(id, m) {
    var arco = 'M23 50 V31 C23 15 35 6 50 6 C65 6 77 15 77 31 V50Z';
    CARTOES['orixa' + id.charAt(0).toUpperCase() + id.slice(1)] = {
      nome: m.nome,
      fundo: '<defs><clipPath id="orx-a-' + id + '"><path d="' + arco + '"/></clipPath><linearGradient id="orx-c-' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + m.ceu[0] + '"/><stop offset="1" stop-color="' + m.ceu[1] + '"/></linearGradient></defs>' +
        fundoLiso(m.papel) + '<rect x="3" y="3" width="94" height="134" rx="2.5" fill="none" stroke="' + DOURADO + '" stroke-width=".5"/>' +
        raminho(13, 27, 1.5, 10, m.ramo) + raminho(87, 27, 1.5, -10, m.ramo) + raminho(19, 13, 1, 40, m.ramo) + raminho(81, 13, 1, -40, m.ramo) +
        [[9, 10], [91, 10], [8, 41], [92, 41]].map(function (p) { return estrela(p[0], p[1], 1.2, '#D9A93F'); }).join('') +
        '<g transform="translate(3 .5) scale(.94)"><g clip-path="url(#orx-a-' + id + ')"><rect x="22" y="5" width="56" height="46" fill="url(#orx-c-' + id + ')"/><g transform="translate(50 28.5)">' + EMBLEMAS[id] + '</g></g>' +
        '<path d="' + arco + '" fill="none" stroke="' + m.papel + '" stroke-width="2.4"/><path d="' + arco + '" fill="none" stroke="' + DOURADO + '" stroke-width="1"/></g>' +
        fioDeContas(9, m.contas) + fioDeContas(91, m.contas),
      textos: [
        { campo: 'titulo', x: 50, y: 55.4, size: 7.2, font: 'serif', italic: true, fill: m.titulo, cabe: 19 },
        { campo: 'frase1', x: 50, y: 61.9, size: 3.5, font: 'serif', italic: true, fill: m.tinta, max: 44 },
        { campo: 'frase2', x: 50, y: 128.6, size: 2.9, font: 'serif', italic: true, fill: m.tinta, max: 54 },
        { campo: 'assinatura', x: 50, y: 135.4, size: 4, font: 'script', fill: m.titulo, cabe: 34 }
      ],
      vaga: { cor: DOURADO, fundo: '#FFFFFF', y: 67.5 },
      padrao: m.padrao
    };
  }
  cartaoOrixa('oxala', { nome: 'Oxalá abençoando a todos', ceu: ['#8FB9D6', '#DCEAF3'], papel: '#FBFCFD', tinta: '#35566E', titulo: '#4A7492', contas: ['#FFFFFF', '#FFFFFF', '#DDE6EC'], ramo: '#A9BCC9',
    padrao: { titulo: 'Epa Babá, Oxalá!', frase1: 'Que Oxalá abençoe a todos nós.', frase2: 'Paz, luz e fé em cada novo dia.' } });
  cartaoOrixa('axe', { nome: 'Bênção em yorubá (Àṣẹ)', ceu: ['#7A3B1D', '#C47A35'], papel: '#FFF9EE', tinta: '#5E3216', titulo: '#9A4F1C', contas: ['#FFFFFF', '#2F7FC1', '#F2C544', '#C8362B', '#2F8F5B', '#7A4FA0', '#E8792F'], ramo: '#B98A4E',
    padrao: { titulo: 'Kí Òṣàlá bùkún un yín', frase1: 'Que Oxalá abençoe vocês.', frase2: 'Àṣẹ! Que assim seja.' } });
  cartaoOrixa('iemanja', { nome: 'Iemanjá', ceu: ['#1D5B92', '#7DBBE0'], papel: '#F5FBFF', tinta: '#1D4C74', titulo: '#1F6BA5', contas: ['#FFFFFF', '#7DBBE0', '#CDE7F6'], ramo: '#7FB0CC',
    padrao: { titulo: 'Odoyá, Iemanjá!', frase1: 'Rainha do mar, cuide do nosso lar.', frase2: 'Que as ondas levem o mal e tragam a paz.' } });
  cartaoOrixa('oxum', { nome: 'Oxum', ceu: ['#D9951B', '#FBE08A'], papel: '#FFFCF0', tinta: '#6E4A08', titulo: '#A86E0A', contas: ['#F2BE32', '#FBE08A', '#E0A21B'], ramo: '#D3AC4C',
    padrao: { titulo: 'Ora Iê Iê Ô, Oxum!', frase1: 'Que não falte amor nem doçura nesta casa.', frase2: 'Mãe das águas doces, abençoe a nossa família.' } });
  cartaoOrixa('ogum', { nome: 'Ogum', ceu: ['#14305E', '#3C6CB0'], papel: '#F8FAFE', tinta: '#1B3158', titulo: '#1E4688', contas: ['#1E4688', '#1E4688', '#B3202E'], ramo: '#7E95B8',
    padrao: { titulo: 'Ogunhê, meu Pai!', frase1: 'Que Ogum abra os nossos caminhos.', frase2: 'Força e coragem para vencer cada batalha.' } });
  cartaoOrixa('oxossi', { nome: 'Oxóssi', ceu: ['#0F4A33', '#6FB98A'], papel: '#F8FDF8', tinta: '#1D4A33', titulo: '#1F6B45', contas: ['#2F8F5B', '#38A6C9', '#8FD0A8'], ramo: '#6FA57F',
    padrao: { titulo: 'Okê Arô, Oxóssi!', frase1: 'Que não falte o pão na nossa mesa.', frase2: 'Fartura, foco e fé para acertar o alvo.' } });
  cartaoOrixa('xango', { nome: 'Xangô', ceu: ['#5A1717', '#B5532E'], papel: '#FFFAF4', tinta: '#5A2416', titulo: '#98301F', contas: ['#A3262B', '#FFFFFF', '#7A4A2A'], ramo: '#B0815E',
    padrao: { titulo: 'Kaô Kabecilê, Xangô!', frase1: 'Que a justiça de Xangô nos proteja.', frase2: 'Firme como a pedreira, justo em cada passo.' } });
  cartaoOrixa('iansa', { nome: 'Iansã', ceu: ['#8C1F2B', '#F0854A'], papel: '#FFF9F5', tinta: '#6A1F1C', titulo: '#B23A22', contas: ['#B3202E', '#F0854A', '#E2572B'], ramo: '#D08F6C',
    padrao: { titulo: 'Eparrei, Iansã!', frase1: 'Que os seus ventos levem todo o mal.', frase2: 'Coragem para enfrentar qualquer tempestade.' } });
  cartaoOrixa('nana', { nome: 'Nanã', ceu: ['#5B3F7F', '#B79AD3'], papel: '#FCFAFE', tinta: '#46305F', titulo: '#6B4696', contas: ['#7A4FA0', '#FFFFFF', '#B79AD3'], ramo: '#A48FBC',
    padrao: { titulo: 'Saluba, Nanã!', frase1: 'Que a sabedoria da avó nos guie.', frase2: 'Paciência, acolhimento e bênção para a família.' } });
  cartaoOrixa('omolu', { nome: 'Obaluaê / Omolu', ceu: ['#3A241A', '#9C6B3A'], papel: '#FFFBF3', tinta: '#4A2E1A', titulo: '#7A4A1E', contas: ['#1F1B1A', '#FFFFFF', '#A3262B'], ramo: '#B99762',
    padrao: { titulo: 'Atotô, Obaluaê!', frase1: 'Saúde e proteção para todos nós.', frase2: 'Que o Senhor da cura cuide de quem amamos.' } });
  cartaoOrixa('umbanda', { nome: 'Umbanda: paz, amor e caridade', ceu: ['#6FA9CF', '#FCEBC0'], papel: '#FFFEFA', tinta: '#3F5A4A', titulo: '#3F7A55', contas: ['#FFFFFF', '#7DBBE0', '#FFFFFF', '#F2C544', '#FFFFFF', '#2F8F5B', '#FFFFFF', '#C8362B'], ramo: '#8DB48F',
    padrao: { titulo: 'Saravá, Umbanda!', frase1: 'Paz, amor e caridade.', frase2: 'Que a luz de Oxalá ilumine os nossos caminhos.' } });
  cartaoOrixa('pretoVelho', { nome: 'Pretos Velhos', ceu: ['#4E3A2C', '#D9A866'], papel: '#FFFBF4', tinta: '#4A3423', titulo: '#75502E', contas: ['#FFFFFF', '#1F1B1A'], ramo: '#86A583',
    padrao: { titulo: 'Adorei as Almas!', frase1: 'Que a bênção dos Pretos Velhos nos guarde.', frase2: 'Humildade, paciência e fé.' } });
  cartaoOrixa('caboclo', { nome: 'Caboclos', ceu: ['#12472F', '#9CCB8A'], papel: '#FAFDF7', tinta: '#234A2F', titulo: '#2B7045', contas: ['#2F8F5B', '#FFFFFF', '#C8362B', '#F2C544'], ramo: '#7DAA7E',
    padrao: { titulo: 'Okê, Caboclo!', frase1: 'Que a força da mata nos proteja.', frase2: 'Saúde, firmeza e caminhos abertos.' } });

  // Frases prontas: a pessoa escolhe e depois muda o que quiser. [título, frase de cima, frase de baixo]
  var FRASES = {
    'Em yorubá (com tradução)': [
      ['Kí Òṣàlá bùkún un yín', 'Que Oxalá abençoe vocês.', 'Àṣẹ! Que assim seja.'],
      ['Kí Olúwa bùkún un yín', 'Que o Senhor abençoe vocês.', 'Kí ó sì fún un yín ní àlàáfíà: e lhes dê a paz.'],
      ['Àṣẹ!', 'Que assim seja. Força que realiza.', 'Que o axé esteja em tudo o que você fizer.'],
      ['Àlàáfíà', 'Paz, saúde e bem-estar.', 'Que a paz more na sua casa.'],
      ['Ẹ ṣé!', 'Gratidão!', 'É uma alegria ter você no nosso caminho.'],
      ['Ẹ kú ọdún tuntun!', 'Feliz Ano Novo!', 'Que o novo ano traga axé, saúde e caminhos abertos.'],
      ['Ẹ kú ọjọ́ ìbí!', 'Feliz aniversário!', 'Que nunca faltem axé e alegria na sua vida.']
    ],
    'Orixás': [
      ['Epa Babá, Oxalá!', 'Que Oxalá abençoe a todos nós.', 'Paz, luz e fé em cada novo dia.'],
      ['Oxalá te abençoe!', 'Que o seu manto branco cubra a nossa casa de paz.', 'Epa Babá!'],
      ['Odoyá, Iemanjá!', 'Rainha do mar, cuide do nosso lar.', 'Que as ondas levem o mal e tragam a paz.'],
      ['Ora Iê Iê Ô, Oxum!', 'Que não falte amor nem doçura nesta casa.', 'Mãe das águas doces, abençoe a nossa família.'],
      ['Ogunhê, meu Pai!', 'Que Ogum abra os nossos caminhos.', 'Força e coragem para vencer cada batalha.'],
      ['Okê Arô, Oxóssi!', 'Que não falte o pão na nossa mesa.', 'Fartura, foco e fé para acertar o alvo.'],
      ['Kaô Kabecilê, Xangô!', 'Que a justiça de Xangô nos proteja.', 'Firme como a pedreira, justo em cada passo.'],
      ['Eparrei, Iansã!', 'Que os seus ventos levem todo o mal.', 'Coragem para enfrentar qualquer tempestade.'],
      ['Saluba, Nanã!', 'Que a sabedoria da avó nos guie.', 'Paciência, acolhimento e bênção para a família.'],
      ['Atotô, Obaluaê!', 'Saúde e proteção para todos nós.', 'Que o Senhor da cura cuide de quem amamos.'],
      ['Meu Pai, minha Mãe', 'Que os orixás guiem cada passo meu.', 'Quem tem fé nunca caminha só. Axé!']
    ],
    'Umbanda': [
      ['Saravá, Umbanda!', 'Paz, amor e caridade.', 'Que a luz de Oxalá ilumine os nossos caminhos.'],
      ['Adorei as Almas!', 'Que a bênção dos Pretos Velhos nos guarde.', 'Humildade, paciência e fé.'],
      ['Okê, Caboclo!', 'Que a força da mata nos proteja.', 'Saúde, firmeza e caminhos abertos.'],
      ['Fé, luz e caridade', 'Fazer o bem sem olhar a quem.', 'Que os nossos guias protejam esta casa.'],
      ['Axé para a sua casa', 'Que nunca falte fé, saúde e união.', 'Saravá!'],
      ['Gratidão aos guias', 'Pela proteção de ontem, de hoje e de sempre.', 'Axé e saravá!']
    ]
  };

  // ---------- Brindes: ímãs com arte pronta (sem foto), 0–100 = frente do ímã ----------
  var CREME = '#F6E7C8', OURO = '#E9C46A';
  var anoNovo = (function () { var d = new Date(); return d.getFullYear() + (d.getMonth() >= 6 ? 1 : 0); })();
  function sino(x, y, ang, s) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ') scale(' + s + ')">' +
      '<path d="M0,-13 Q-10,-13 -11,3 L-14,10 L14,10 L11,3 Q10,-13 0,-13Z" fill="#E0A72E"/>' +
      '<path d="M-6,-8 Q-8,0 -9,6" stroke="#F8DE8E" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      '<rect x="-14.5" y="8.5" width="29" height="3" rx="1.5" fill="#B8851F"/>' +
      '<circle cx="0" cy="13.5" r="3" fill="#B8851F"/></g>';
  }
  function fogos(x, y, r, cor) {
    var s = '<g stroke="' + cor + '" stroke-width="1" stroke-linecap="round">';
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      s += '<path d="M' + n(x + Math.cos(a) * r * .35) + ' ' + n(y + Math.sin(a) * r * .35) + ' L' + n(x + Math.cos(a) * r) + ' ' + n(y + Math.sin(a) * r) + '"/>';
    }
    return s + '</g>' + '<circle cx="' + x + '" cy="' + y + '" r="' + n(r * .12) + '" fill="' + cor + '"/>';
  }
  function pontosNeve(cor, seed) {
    var s = '', v = seed || 7;
    for (var i = 0; i < 26; i++) {
      v = (v * 9301 + 49297) % 233280;
      var x = -6 + (v / 233280) * 112; v = (v * 9301 + 49297) % 233280;
      var y = -6 + (v / 233280) * 112; v = (v * 9301 + 49297) % 233280;
      s += '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(.6 + (v / 233280) * 1.1) + '" fill="' + cor + '" opacity=".85"/>';
    }
    return s;
  }

  var ESTAMPAS = {
    natalVermelho: {
      nome: 'Feliz Natal (vermelho)',
      arte: bg('#7E0F16') + '<circle cx="50" cy="50" r="55" fill="#9B1720" opacity=".55"/>' +
        galho(-6, 2, 12, 30, 1.1) + galho(2, -6, 78, 26, 1.1) + galho(-4, -2, 45, 24, 1.1, '#2C7A4B') + galho(-6, 14, 2, 20, 1) +
        azevinho(9, 9, 45, 1.15) + baga(20, 6, 1.6) + baga(6, 20, 1.6) +
        galho(106, 98, 192, 30, 1.1) + galho(98, 106, 258, 26, 1.1) + galho(104, 102, 225, 24, 1.1, '#2C7A4B') + galho(106, 86, 182, 20, 1) +
        azevinho(91, 91, 225, 1.15) + baga(80, 94, 1.6) + baga(94, 80, 1.6) +
        estrela(84, 14, 2.4, OURO) + estrela(15, 84, 2, OURO) + brilho(76, 24, 1.8, OURO) + brilho(24, 76, 1.8, OURO) + estrela(10, 46, 1.4, OURO),
      textos: [{ fixo: 'Feliz', x: 50, y: 47, size: 25, font: 'script', fill: CREME }, { fixo: 'Natal', x: 52, y: 73, size: 25, font: 'script', fill: CREME }]
    },
    natalVerde: {
      nome: 'Feliz Natal (verde e dourado)',
      arte: bg('#123D2C') + '<rect x="5" y="5" width="90" height="90" rx="6" fill="none" stroke="' + OURO + '" stroke-width=".9"/>' +
        '<rect x="7.5" y="7.5" width="85" height="85" rx="4.5" fill="none" stroke="' + OURO + '" stroke-width=".35"/>' +
        laco(50, 12, .85) + estrela(18, 26, 1.8, OURO) + estrela(82, 26, 1.8, OURO) + brilho(16, 80, 2, OURO) + brilho(84, 80, 2, OURO) +
        azevinho(50, 86, 0, .8),
      textos: [{ fixo: 'Feliz', x: 50, y: 50, size: 22, font: 'script', fill: OURO }, { fixo: 'Natal', x: 51, y: 72, size: 22, font: 'script', fill: OURO }]
    },
    papaiNoel: {
      nome: 'Papai Noel',
      arte: bg('#1F6B45') + pontosNeve('#fff', 11) +
        // barba e rosto
        '<path d="M28,50 Q25,82 50,88 Q75,82 72,50 Q62,60 50,60 Q38,60 28,50Z" fill="#fff"/>' +
        '<circle cx="50" cy="50" r="15" fill="#F6CBA8"/>' +
        '<path d="M28,50 Q25,82 50,88 Q75,82 72,50 Q66,66 50,67 Q34,66 28,50Z" fill="#fff"/>' +
        '<circle cx="42" cy="55" r="3.2" fill="#F29C9C" opacity=".7"/><circle cx="58" cy="55" r="3.2" fill="#F29C9C" opacity=".7"/>' +
        '<ellipse cx="44" cy="49" rx="1.5" ry="1.9" fill="#2B1B14"/><ellipse cx="56" cy="49" rx="1.5" ry="1.9" fill="#2B1B14"/>' +
        '<path d="M41,45 Q44,43.5 47,45" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M53,45 Q56,43.5 59,45" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="44.5" cy="61" rx="6.5" ry="3.3" fill="#fff"/><ellipse cx="55.5" cy="61" rx="6.5" ry="3.3" fill="#fff"/>' +
        '<circle cx="50" cy="56.5" r="2.8" fill="#E8907C"/>' +
        '<path d="M46,66 Q50,69 54,66" stroke="#C26060" stroke-width="1.2" fill="none" stroke-linecap="round"/>' +
        // gorro
        '<path d="M32,41 Q34,17 55,14 Q73,13 82,30 L76,35 Q69,26 62,28 Q68,36 68,41Z" fill="#C8102E"/>' +
        '<path d="M55,14 Q73,13 82,30 L78,32 Q70,20 56,19Z" fill="#9E0B22"/>' +
        '<rect x="29" y="37" width="42" height="9" rx="4.5" fill="#fff"/>' +
        '<circle cx="80" cy="33" r="5.5" fill="#fff"/>',
      textos: [{ fixo: 'Ho Ho Ho!', x: 50, y: 97, size: 11, font: 'script', fill: '#fff' }]
    },
    meninoJesus: {
      nome: 'Nascimento do Menino Jesus',
      arte: bg('#0F1E3D') + pontosNeve('#DCE8FF', 3) +
        '<ellipse cx="50" cy="66" rx="34" ry="20" fill="#F3D98B" opacity=".22"/>' +
        // estrela de Belém
        '<g stroke="#F8E3A3" stroke-width=".7" stroke-linecap="round" opacity=".9"><path d="M50,4 L50,34"/><path d="M38,14 L62,14"/><path d="M42,7 L58,21"/><path d="M58,7 L42,21"/></g>' +
        '<circle cx="50" cy="14" r="5" fill="#F8E3A3" opacity=".35"/>' + estrela(50, 14, 5.5, '#FFF3C4') +
        // estábulo
        '<path d="M16,54 L50,33 L84,54 L80,56 L50,38 L20,56Z" fill="#081226"/>' +
        '<rect x="22" y="54" width="2.4" height="28" fill="#081226"/><rect x="75.6" y="54" width="2.4" height="28" fill="#081226"/>' +
        // Maria (ajoelhada) e José (de pé com cajado)
        '<circle cx="36" cy="61" r="3.6" fill="#081226"/><path d="M32.6,61 Q30,74 27,82 L44,82 Q41,72 39.4,62Z" fill="#081226"/>' +
        '<circle cx="66" cy="55" r="3.7" fill="#081226"/><path d="M61.5,58 L58.5,82 L73.5,82 L70.5,58Z" fill="#081226"/>' +
        '<path d="M75.5,48 Q78,47 77.5,50 L77.5,82" stroke="#081226" stroke-width="1.4" fill="none"/>' +
        // manjedoura com o menino
        '<circle cx="50" cy="71" r="6" fill="#F8E3A3" opacity=".35"/>' +
        '<ellipse cx="50" cy="73" rx="6.2" ry="2.6" fill="' + CREME + '"/><circle cx="55" cy="72.2" r="2" fill="#F6CBA8"/>' +
        '<path d="M42,75 L58,75 L55,82 L45,82Z" fill="#5B3A1E"/>' +
        '<rect x="-30" y="82" width="160" height="60" fill="#081226"/>',
      textos: [{ fixo: 'Nasceu Jesus', x: 50, y: 95, size: 11, font: 'script', fill: '#F8E3A3' }]
    },
    arvore: {
      nome: 'Árvore de Natal',
      arte: bg('#FFF6EA') + pontosNeve('#E9C46A', 5) +
        '<path d="M50,15 L33,40 L41,40 L27,58 L37,58 L22,76 L78,76 L63,58 L73,58 L59,40 L67,40Z" fill="#1E6B3A"/>' +
        '<path d="M50,15 L67,40 L59,40 L73,58 L63,58 L78,76 L50,76Z" fill="#17573A"/>' +
        '<path d="M37,42 Q50,49 63,40" stroke="#E0A72E" stroke-width="1.2" fill="none"/>' +
        '<path d="M31,60 Q50,68 69,58" stroke="#E0A72E" stroke-width="1.2" fill="none"/>' +
        '<rect x="46" y="76" width="8" height="6" fill="#7A4A23"/>' +
        bola(44, 34, 2, '#C8102E') + bola(57, 48, 2.2, '#2E6FB7') + bola(40, 53, 2.2, '#E0A72E') + bola(62, 66, 2.4, '#C8102E') + bola(36, 70, 2.3, '#2E6FB7') + bola(52, 63, 2, '#E0A72E') +
        estrela(50, 13, 5.5, '#E0A72E') +
        '<rect x="26" y="77" width="12" height="9" rx="1" fill="#C8102E"/><rect x="31" y="77" width="2" height="9" fill="#F3D98B"/>' +
        '<rect x="62" y="78" width="11" height="8" rx="1" fill="#2E6FB7"/><rect x="66.5" y="78" width="2" height="8" fill="#F3D98B"/>',
      textos: [{ fixo: 'Feliz Natal', x: 50, y: 96, size: 10, font: 'script', fill: '#B3122E' }]
    },
    boneco: {
      nome: 'Boneco de neve',
      arte: bg('#CFE6F5') + [[12, 14, 3], [86, 12, 2.6], [10, 52, 2], [90, 48, 2.4], [16, 84, 2], [86, 84, 2.4]].map(function (p) { return floco(p[0], p[1], p[2], '#fff'); }).join('') +
        '<path d="M-30,88 L-6,82 Q30,74 50,80 Q74,86 106,76 L130,70 L130,140 L-30,140Z" fill="#fff"/>' +
        '<circle cx="50" cy="70" r="15" fill="#fff" stroke="#BCD6EA" stroke-width=".6"/>' +
        '<circle cx="50" cy="45" r="11" fill="#fff" stroke="#BCD6EA" stroke-width=".6"/>' +
        '<rect x="38" y="53" width="24" height="5" rx="2.5" fill="#C8102E"/><path d="M56,56 L60,68 L64,66 L60,56Z" fill="#C8102E"/>' +
        '<rect x="41" y="31" width="18" height="3" rx="1" fill="#1F1A1C"/><rect x="44" y="18" width="12" height="14" rx="1" fill="#1F1A1C"/><rect x="44" y="28" width="12" height="2.4" fill="#C8102E"/>' +
        '<circle cx="46" cy="43" r="1.3" fill="#1F1A1C"/><circle cx="54" cy="43" r="1.3" fill="#1F1A1C"/>' +
        '<path d="M50,46 L58,48 L50,48.6Z" fill="#F08A24"/>' +
        '<circle cx="50" cy="65" r="1.4" fill="#1F1A1C"/><circle cx="50" cy="71" r="1.4" fill="#1F1A1C"/><circle cx="50" cy="77" r="1.4" fill="#1F1A1C"/>' +
        '<path d="M36,64 L24,56" stroke="#7A4A23" stroke-width="1.2" stroke-linecap="round"/><path d="M64,64 L76,56" stroke="#7A4A23" stroke-width="1.2" stroke-linecap="round"/>',
      textos: [{ fixo: 'Boas Festas', x: 50, y: 96, size: 10, font: 'script', fill: '#14284A' }]
    },
    sinos: {
      nome: 'Sinos "Boas Festas"',
      arte: bg('#123D2C') + estrela(16, 16, 2, OURO) + estrela(84, 18, 2.2, OURO) + brilho(14, 64, 1.8, OURO) + brilho(86, 62, 1.8, OURO) +
        sino(41, 44, -16, 1.15) + sino(59, 44, 16, 1.15) + laco(50, 29, .8) + folha(44, 30, 200, .9) + folha(56, 30, -20, .9),
      textos: [{ fixo: 'Boas Festas', x: 50, y: 86, size: 15, font: 'script', fill: OURO }]
    },
    personalizado: {
      nome: 'Personalizado com nome',
      arte: bg('#7E0F16') + '<circle cx="50" cy="50" r="55" fill="#9B1720" opacity=".55"/>' +
        galho(-6, 2, 12, 26, 1) + galho(2, -6, 78, 22, 1) + azevinho(9, 9, 45, 1.05) +
        galho(106, 98, 192, 26, 1) + galho(98, 106, 258, 22, 1) + azevinho(91, 91, 225, 1.05) +
        estrela(84, 14, 2.2, OURO) + estrela(16, 86, 2, OURO) +
        '<path d="M30,52 L70,52" stroke="' + OURO + '" stroke-width=".5"/>' + estrela(50, 52, 1.6, OURO),
      textos: [
        { fixo: 'Feliz Natal', x: 50, y: 43, size: 17, font: 'script', fill: CREME },
        { campo: 'nome', x: 50, y: 66, size: 8.5, font: 'serif', italic: true, fill: OURO, max: 18 }
      ]
    },
    rena: {
      nome: 'Rena',
      arte: bg('#1F6B45') + pontosNeve('#fff', 17) +
        // chifres
        '<g stroke="#6B4423" stroke-width="2.6" stroke-linecap="round" fill="none">' +
        '<path d="M41,36 Q36,24 30,12"/><path d="M36,26 Q30,24 26,20"/><path d="M33,19 Q36,14 38,10"/>' +
        '<path d="M59,36 Q64,24 70,12"/><path d="M64,26 Q70,24 74,20"/><path d="M67,19 Q64,14 62,10"/></g>' +
        // orelhas
        '<ellipse cx="31" cy="45" rx="8" ry="4" transform="rotate(-25 31 45)" fill="#8B5A2B"/><ellipse cx="31" cy="45" rx="4.5" ry="2" transform="rotate(-25 31 45)" fill="#E8A59A"/>' +
        '<ellipse cx="69" cy="45" rx="8" ry="4" transform="rotate(25 69 45)" fill="#8B5A2B"/><ellipse cx="69" cy="45" rx="4.5" ry="2" transform="rotate(25 69 45)" fill="#E8A59A"/>' +
        // cabeça, focinho, olhos, nariz
        '<ellipse cx="50" cy="55" rx="16" ry="20" fill="#8B5A2B"/>' +
        '<ellipse cx="50" cy="67" rx="11" ry="8.5" fill="#C99A6B"/>' +
        '<circle cx="43.5" cy="50" r="3.2" fill="#fff"/><circle cx="56.5" cy="50" r="3.2" fill="#fff"/>' +
        '<circle cx="44.2" cy="50.6" r="1.7" fill="#1F1A1C"/><circle cx="55.8" cy="50.6" r="1.7" fill="#1F1A1C"/>' +
        '<circle cx="50" cy="62" r="4.6" fill="#D7263D"/><circle cx="48.5" cy="60.5" r="1.3" fill="#fff" opacity=".7"/>' +
        '<path d="M45,70 Q50,73.5 55,70" stroke="#6B4423" stroke-width="1.2" fill="none" stroke-linecap="round"/>' +
        // cachecol
        '<path d="M36,73 Q50,80 64,73 L64,79 Q50,86 36,79Z" fill="#C8102E"/>',
      textos: [{ fixo: 'Feliz Natal', x: 50, y: 96, size: 11, font: 'script', fill: CREME }]
    },
    anjo: {
      nome: 'Anjo',
      arte: bg('#F7EFE2') + estrela(14, 14, 2, '#D4A63A') + estrela(86, 18, 1.8, '#D4A63A') + brilho(18, 60, 1.8, '#D4A63A') + brilho(84, 58, 1.8, '#D4A63A') + estrela(80, 84, 1.4, '#D4A63A') +
        // asas
        '<path d="M44,46 Q18,30 13,54 Q21,52 23,60 Q30,55 33,63 Q38,56 45,58Z" fill="#FFFFFF" stroke="#E0C78A" stroke-width=".8"/>' +
        '<path d="M56,46 Q82,30 87,54 Q79,52 77,60 Q70,55 67,63 Q62,56 55,58Z" fill="#FFFFFF" stroke="#E0C78A" stroke-width=".8"/>' +
        // túnica
        '<path d="M43,40 Q38,62 31,80 L69,80 Q62,62 57,40Z" fill="#FFFFFF" stroke="#E0C78A" stroke-width=".8"/>' +
        '<path d="M31,80 L69,80 L68,77 L32,77Z" fill="#E0B44A"/>' +
        // rosto, cabelo, auréola
        '<circle cx="50" cy="32" r="7" fill="#F6CBA8"/>' +
        '<path d="M43,32 Q43,23 50,23 Q57,23 57,32 Q55,27 50,27 Q45,27 43,32Z" fill="#E7B84B"/>' +
        '<ellipse cx="50" cy="20" rx="8" ry="2.4" fill="none" stroke="#D4A63A" stroke-width="1.4"/>' +
        '<path d="M47,33 Q48,34.5 49,33" stroke="#7A4A23" stroke-width=".7" fill="none"/><path d="M51,33 Q52,34.5 53,33" stroke="#7A4A23" stroke-width=".7" fill="none"/>' +
        '<circle cx="46.5" cy="35.5" r="1.3" fill="#F29C9C" opacity=".6"/><circle cx="53.5" cy="35.5" r="1.3" fill="#F29C9C" opacity=".6"/>',
      textos: [{ fixo: 'Glória a Deus', x: 50, y: 94, size: 10.5, font: 'script', fill: '#8E5A12' }]
    },
    guirlanda: {
      nome: 'Guirlanda "Paz"',
      arte: bg('#FFF9F0') + (function () {
        var s = '';
        for (var i = 0; i < 20; i++) {
          var a = i * Math.PI * 2 / 20, x = 50 + Math.cos(a) * 23, y = 46 + Math.sin(a) * 23;
          s += folha(x, y, a * 180 / Math.PI + 90 + (i % 2 ? 25 : -25), 1.05, i % 2 ? '#17573A' : '#1E6B3A');
        }
        for (var j = 0; j < 7; j++) { var b = j * Math.PI * 2 / 7 + .3; s += baga(50 + Math.cos(b) * 21, 46 + Math.sin(b) * 21, 1.5); }
        return s;
      })() + laco(50, 67, .8) + estrela(14, 14, 1.6, '#D4A63A') + estrela(86, 14, 1.6, '#D4A63A'),
      textos: [
        { fixo: 'Paz', x: 50, y: 52, size: 20, font: 'script', fill: '#B3122E' },
        { fixo: 'Feliz Natal', x: 50, y: 94, size: 10, font: 'script', fill: '#1E6B3A' }
      ]
    },
    presente: {
      nome: 'Presente "Com carinho"',
      arte: bg('#9E1B2B') + pontosNeve('#F3D98B', 21) +
        '<rect x="28" y="46" width="44" height="34" rx="2" fill="#1E6B3A"/>' +
        '<rect x="24" y="38" width="52" height="11" rx="2" fill="#17573A"/>' +
        '<rect x="46" y="38" width="8" height="42" fill="' + OURO + '"/>' +
        '<rect x="28" y="58" width="44" height="6" fill="' + OURO + '" opacity=".9"/>' +
        laco(50, 37, .9, OURO, '#A87A1A') + brilho(20, 24, 2.4, '#FFF3C4') + brilho(80, 28, 2, '#FFF3C4'),
      textos: [{ fixo: 'Com carinho', x: 50, y: 95, size: 11, font: 'script', fill: CREME }]
    },
    gratidao: {
      nome: '"Gratidão"',
      arte: bg('#F7EFE2') + '<rect x="6" y="6" width="88" height="88" rx="6" fill="none" stroke="#D4A63A" stroke-width=".6"/>' +
        brilho(20, 22, 2.4, '#D4A63A') + estrela(80, 20, 2, '#D4A63A') + brilho(82, 80, 2, '#D4A63A') + estrela(20, 80, 1.6, '#D4A63A') +
        azevinho(50, 82, 0, .75),
      textos: [
        { fixo: 'Gratidão', x: 50, y: 52, size: 19, font: 'script', fill: '#8E5A12' },
        { fixo: 'por este ano juntos', x: 50, y: 64, size: 5.4, font: 'serif', italic: true, fill: '#5E4A2A' }
      ]
    },
    bengala: {
      nome: 'Bengala doce',
      arte: bg('#E6F2EC') + [[12, 14, 2.4], [88, 12, 2.2], [14, 70, 1.8], [86, 66, 2]].map(function (p) { return floco(p[0], p[1], p[2], '#9CC8B4'); }).join('') +
        '<path d="M57,77 L57,36 Q57,18 43,18 Q29,18 29,33" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>' +
        '<path d="M57,77 L57,36 Q57,18 43,18 Q29,18 29,33" stroke="#D21F3C" stroke-width="10" fill="none" stroke-linecap="butt" stroke-dasharray="4 4"/>' +
        '<path d="M57,77 L57,36 Q57,18 43,18 Q29,18 29,33" stroke="#B3122E" stroke-width="10" fill="none" stroke-linecap="round" opacity=".18"/>' +
        laco(57, 52, .75) + folha(52, 56, 160, .8) + folha(62, 56, 20, .8),
      textos: [{ fixo: 'Doce Natal', x: 50, y: 95, size: 11, font: 'script', fill: '#B3122E' }]
    },
    presepio: {
      nome: 'Presépio colorido',
      arte: bg('#22396B') + pontosNeve('#DCE8FF', 9) +
        // estrela de Belém
        '<circle cx="50" cy="12" r="7" fill="#FFE38A" opacity=".3"/>' +
        '<g stroke="#FFE38A" stroke-width=".7" stroke-linecap="round" opacity=".85"><path d="M50,2 L50,24"/><path d="M40,12 L60,12"/></g>' +
        estrela(50, 12, 5, '#FFE38A') +
        // estábulo de madeira
        '<rect x="18" y="40" width="64" height="42" fill="#8B5A2B"/>' +
        '<g stroke="#734820" stroke-width=".6">' + [26, 34, 42, 50, 58, 66, 74].map(function (x) { return '<path d="M' + x + ',40 L' + x + ',82"/>'; }).join('') + '</g>' +
        '<path d="M11,43 L50,22 L89,43 L84,45 L50,28 L16,45Z" fill="#5E3A17"/>' +
        '<rect x="17" y="42" width="3" height="42" fill="#5E3A17"/><rect x="80" y="42" width="3" height="42" fill="#5E3A17"/>' +
        // palha no chão
        '<rect x="-30" y="78" width="160" height="9" fill="#E8C66A"/>' +
        '<g stroke="#C9A24A" stroke-width=".5">' + [8, 22, 36, 64, 78, 92].map(function (x) { return '<path d="M' + x + ',80 L' + (x + 4) + ',84"/>'; }).join('') + '</g>' +
        '<rect x="-30" y="86" width="160" height="54" fill="#3B2412"/>' +
        // luz na manjedoura
        '<circle cx="50" cy="69" r="11" fill="#FFE38A" opacity=".3"/>' +
        // Maria (manto azul)
        '<path d="M25,82 Q26,63 33,57 Q40,63 41,82Z" fill="#2E6FB7"/>' +
        '<path d="M30,82 Q31,68 33,64 Q35,68 36,82Z" fill="#FFFFFF" opacity=".85"/>' +
        '<circle cx="33" cy="52.5" r="5.6" fill="#2E6FB7"/><circle cx="33" cy="54" r="3.8" fill="#F1C29C"/>' +
        // José (túnica marrom, cajado)
        '<path d="M60,82 L62.5,56 Q67,52 71.5,56 L74,82Z" fill="#7A4A23"/>' +
        '<path d="M62,82 L64,60 L67,62 L66,82Z" fill="#6E8B3D"/>' +
        '<circle cx="67" cy="48.6" r="4.7" fill="#C8A15A"/><circle cx="67" cy="50" r="3.8" fill="#F1C29C"/>' +
        '<path d="M63.4,51.2 Q67,58 70.6,51.2 Q67,54 63.4,51.2Z" fill="#6B4423"/>' +
        '<path d="M76.5,82 L76.5,42 Q76.5,39 79,40" stroke="#5E3A17" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
        // manjedoura e o menino
        '<path d="M43,79 L46,74 M57,79 L54,74" stroke="#5E3A17" stroke-width="1.2"/>' +
        '<path d="M41,71 L59,71 L56.5,77 L43.5,77Z" fill="#8B5A2B"/>' +
        '<path d="M41,71 L44,69 L46,71 L48,68.5 L50,71 L52,68.5 L54,71 L56,69 L59,71Z" fill="#E8C66A"/>' +
        '<ellipse cx="50" cy="69" rx="6" ry="2.7" fill="#FFFFFF"/>' +
        '<circle cx="55" cy="68.3" r="3.3" fill="none" stroke="#FFE38A" stroke-width=".9"/><circle cx="55" cy="68.3" r="2.1" fill="#F1C29C"/>',
      textos: [{ fixo: 'Feliz Natal', x: 50, y: 96, size: 10, font: 'script', fill: '#FFE38A' }]
    },
    ano2027Tacas: {
      nome: 'Feliz ' + anoNovo + ' (taças)',
      arte: bg('#FDF6E7') + (function () {
        // confetes
        var cores = ['#E0A72E', '#E85D8C', '#2E6FB7', '#1F8F4E', '#C8102E'], s = '', v = 13;
        for (var i = 0; i < 22; i++) {
          v = (v * 9301 + 49297) % 233280; var x = 4 + (v / 233280) * 92; v = (v * 9301 + 49297) % 233280; var y = 4 + (v / 233280) * 62;
          v = (v * 9301 + 49297) % 233280;
          s += '<rect x="' + n(x) + '" y="' + n(y) + '" width="2.2" height="1.1" rx=".3" fill="' + cores[i % 5] + '" transform="rotate(' + Math.round(v / 233280 * 180) + ' ' + n(x) + ' ' + n(y) + ')"/>';
        }
        return s;
      })() +
        [[-14, 41], [14, 59]].map(function (p) {
          return '<g transform="translate(' + p[1] + ' 50) rotate(' + p[0] + ') scale(1.45)">' +
            '<path d="M-6,-14 L6,-14 Q6,0 0,4 Q-6,0 -6,-14Z" fill="#F3D98B" stroke="#B8851F" stroke-width=".7"/>' +
            '<path d="M-5.6,-9 L5.6,-9" stroke="#fff" stroke-width=".6" opacity=".8"/>' +
            '<circle cx="-1.5" cy="-5" r=".7" fill="#fff"/><circle cx="1.6" cy="-2" r=".6" fill="#fff"/><circle cx="0" cy="-7.5" r=".5" fill="#fff"/>' +
            '<path d="M0,4 L0,15 M-5,15.5 L5,15.5" stroke="#B8851F" stroke-width="1" stroke-linecap="round"/></g>';
        }).join('') + brilho(50, 31, 3.2, '#E0A72E'),
      textos: [
        { fixo: 'Feliz', x: 50, y: 22, size: 15, font: 'script', fill: '#8E5A12' },
        { fixo: String(anoNovo), x: 50, y: 92, size: 17, font: 'serif', fill: '#B8851F' }
      ]
    },
    ano2027Relogio: {
      nome: 'Feliz ' + anoNovo + ' (meia-noite)',
      arte: bg('#0E1630') + fogos(14, 14, 8, OURO) + fogos(88, 16, 7, '#F29CBB') + estrela(12, 70, 1.4, OURO) + estrela(88, 68, 1.4, OURO) +
        '<circle cx="50" cy="42" r="24" fill="#E9C46A"/><circle cx="50" cy="42" r="21.5" fill="#FDF6E7"/>' +
        (function () {
          var s = '';
          for (var i = 0; i < 12; i++) {
            var a = i * Math.PI / 6, r1 = i % 3 ? 18 : 16.5;
            s += '<path d="M' + n(50 + Math.sin(a) * r1) + ',' + n(42 - Math.cos(a) * r1) + ' L' + n(50 + Math.sin(a) * 19.8) + ',' + n(42 - Math.cos(a) * 19.8) + '" stroke="#1F1A1C" stroke-width="' + (i % 3 ? .7 : 1.4) + '"/>';
          }
          return s;
        })() +
        '<path d="M50,42 L50,27" stroke="#1F1A1C" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M50,42 L50,24" stroke="#C8102E" stroke-width="1" stroke-linecap="round"/>' +
        '<circle cx="50" cy="42" r="1.6" fill="#1F1A1C"/>',
      textos: [
        { fixo: 'Feliz', x: 31, y: 86, size: 14, font: 'script', fill: OURO },
        { fixo: String(anoNovo), x: 67, y: 86, size: 14, font: 'serif', fill: '#FFFFFF' }
      ]
    },
    natalEAno: {
      nome: 'Feliz Natal e próspero ' + anoNovo,
      arte: bg('#123D2C') + estrela(14, 12, 1.8, OURO) + estrela(86, 14, 2, OURO) + brilho(12, 52, 1.6, OURO) + brilho(88, 50, 1.6, OURO) +
        '<path d="M30,60 L70,60" stroke="' + OURO + '" stroke-width=".4"/>' +
        azevinho(16, 90, 30, .85) + azevinho(84, 90, 150, .85),
      textos: [
        { fixo: 'Feliz Natal', x: 50, y: 36, size: 15, font: 'script', fill: CREME },
        { fixo: 'e um próspero', x: 50, y: 52, size: 5.6, font: 'serif', italic: true, fill: '#DCEBDD' },
        { fixo: String(anoNovo), x: 50, y: 80, size: 18, font: 'serif', fill: OURO }
      ]
    },
    anoNovo: {
      nome: 'Feliz Ano Novo',
      arte: bg('#0E1630') + fogos(22, 22, 13, OURO) + fogos(80, 18, 10, '#F29CBB') + fogos(84, 80, 9, OURO) + fogos(16, 82, 8, '#9ED0FF') +
        estrela(50, 10, 1.6, OURO) + estrela(64, 90, 1.4, OURO) + brilho(36, 90, 1.6, '#fff'),
      textos: [{ fixo: 'Feliz', x: 50, y: 46, size: 19, font: 'script', fill: OURO }, { fixo: String(anoNovo), x: 50, y: 70, size: 19, font: 'serif', fill: '#fff' }]
    }
  };

  var FONTES = { script: '"Great Vibes", cursive', serif: '"Lora", Georgia, serif', sans: '"DM Sans", sans-serif' };

  // divide o texto em linhas de no máximo "max" letras
  function quebrar(t, max) {
    if (!max || t.length <= max) return [t];
    var palavras = t.split(/\s+/), linhas = [''], i = 0;
    palavras.forEach(function (p) {
      if ((linhas[i] + ' ' + p).trim().length > max && linhas[i]) { linhas.push(''); i++; }
      linhas[i] = (linhas[i] + ' ' + p).trim();
    });
    return linhas.slice(0, 3);
  }
  // resolve os textos de um modelo com os valores digitados -> [{s, x, y, size, font, fill, italic, rot}]
  function textos(modelo, valores) {
    var out = [];
    (modelo.textos || []).forEach(function (t) {
      var v = (t.fixo !== undefined ? t.fixo : (valores[t.campo] || '')).trim();
      if (!v) return;
      if (t.linha !== undefined) {
        var partes = v.split(/\s+/), corte = Math.ceil(partes.length / 2);
        v = t.linha === 0 ? partes.slice(0, corte).join(' ') : partes.slice(corte).join(' ');
        if (!v) return;
      }
      var linhas = quebrar(v, t.max);
      // texto mais longo que o espaço ("cabe" = nº de letras no tamanho cheio) encolhe para não sair do desenho
      var tam = t.cabe && v.length > t.cabe ? n(t.size * t.cabe / v.length) : t.size;
      linhas.forEach(function (l, i) {
        out.push({ s: l, x: t.x, y: t.y + i * t.size * 1.35 - (linhas.length - 1) * t.size * .35, size: tam, font: t.font, fill: t.fill, italic: t.italic, rot: t.rot || 0 });
      });
    });
    return out;
  }

  return { MOLDURAS: MOLDURAS, CARTOES: CARTOES, ESTAMPAS: ESTAMPAS, FONTES: FONTES, FRASES: FRASES, textos: textos };
})();
