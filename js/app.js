'use strict';
// Vistoria — checklist de carros usados. Dados só neste dispositivo (localStorage).
// Regras Nimble: texto do utilizador sempre por textContent/value, nunca innerHTML.
(function () {
  var KEY = 'vistoria-v1';
  var D = window.VISTORIA_DADOS;
  var ESTADOS = ['ok', 'warn', 'bad'];
  var SITUACOES = [
    ['visitar', 'Por ver'], ['visto', 'Visto'], ['favorito', 'Favorito'], ['descartado', 'Descartado']
  ];
  var TOTAL = D.secoes.reduce(function (n, s) { return n + s.itens.length; }, 0);
  var filtro = 'todos';
  var ordenar = 'ordem';

  // ── ícones (estáticos) ──────────────────────────────────────────────────
  var P = {
    back: '<path d="M15 18l-6-6 6-6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
    note: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',
    loc: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="7"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>'
  };
  function ico(nome, cheio) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'ico');
    s.setAttribute('fill', cheio ? 'currentColor' : 'none'); s.setAttribute('stroke', 'currentColor');
    s.setAttribute('stroke-width', '2'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round');
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = P[nome];
    return s;
  }

  // ── DOM ─────────────────────────────────────────────────────────────────
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  // separador de grupo na lista ordenada por stand: nome, nº de carros e marcar o stand todo para visita
  function cabecalhoStand(grupo) {
    var li = el('li', 'grupo');
    var txt = el('div', 'grupo__txt');
    txt.appendChild(el('h2', 'h2', grupo[0].stand || 'Sem stand'));
    var locais = grupo.map(function (c) { return c.local; }).filter(function (l, i, a) { return l && a.indexOf(l) === i; });
    txt.appendChild(el('span', 'grupo__meta', [grupo.length === 1 ? '1 carro' : grupo.length + ' carros'].concat(locais.slice(0, 2)).join(' · ')));
    li.appendChild(txt);
    if (grupo[0].stand) {
      var todos = function () { return grupo.every(function (c) { return c.rota; }); };
      var b = btn('btn btn--sm btn--toggle', '', function () {
        var v = !todos(); grupo.forEach(function (c) { c.rota = v; }); guardar();
        var y = window.scrollY; render(); window.scrollTo(0, y);
        var novo = document.querySelector('.grupo [data-grupo="' + CSS.escape(grupo[0].id) + '"]');
        if (novo) novo.focus();
      });
      b.dataset.grupo = grupo[0].id;
      b.setAttribute('aria-pressed', String(todos()));
      b.appendChild(ico('route')); b.appendChild(document.createTextNode(todos() ? 'Na visita' : 'Visitar stand'));
      b.title = todos() ? 'Tirar estes carros da visita' : 'Marcar todos os carros deste stand para visita';
      li.appendChild(b);
    }
    return li;
  }
  function btn(cls, txt, fn, label) {
    var b = el('button', cls, txt); b.type = 'button';
    if (label) b.setAttribute('aria-label', label);
    if (fn) b.addEventListener('click', fn);
    return b;
  }

  // ── dados ───────────────────────────────────────────────────────────────
  function str(v, max) { return typeof v === 'string' ? v.slice(0, max || 500) : ''; }
  function num(v) { if (v == null || v === '') return null; var n = Number(v); return isFinite(n) && n >= 0 ? Math.round(n) : null; }
  function urlSegura(u) { return /^https?:\/\//i.test(u) ? u : ''; }
  function novoId() { return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  // Pin GPS: aceita "41.12, -8.64", graus/minutos/segundos ou um link longo do Google Maps.
  // Links curtos (maps.app.goo.gl) não dá para ler sem rede: aí copia-se as coordenadas.
  function lerPin(t) {
    t = String(t || '').trim();
    if (!t) return null;
    var N = '(-?\\d{1,3}(?:\\.\\d+)?)';
    var pats = [
      new RegExp('!3d' + N + '!4d' + N),
      new RegExp('@' + N + ',\\s*' + N),
      new RegExp('[?&](?:q|query|ll|destination|center)=' + N + '(?:,|%2C)\\s*' + N, 'i'),
      new RegExp('^' + N + '\\s*[,;\\s]\\s*' + N + '$')
    ];
    for (var i = 0; i < pats.length; i++) {
      var m = pats[i].exec(t);
      if (m) return pinValido(Number(m[1]), Number(m[2]));
    }
    var g = /(\d+)°\s*(\d+)'\s*([\d.]+)"\s*([NS])[\s,]+(\d+)°\s*(\d+)'\s*([\d.]+)"\s*([EW])/i.exec(t);
    if (g) {
      var lat = (+g[1] + g[2] / 60 + g[3] / 3600) * (/s/i.test(g[4]) ? -1 : 1);
      var lng = (+g[5] + g[6] / 60 + g[7] / 3600) * (/w/i.test(g[8]) ? -1 : 1);
      return pinValido(lat, lng);
    }
    return null;
  }
  function pinValido(lat, lng) {
    return isFinite(lat) && isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180 && (lat || lng) ? [lat, lng] : null;
  }
  function pinTxt(p) { return +p[0].toFixed(6) + ',' + +p[1].toFixed(6); }
  function urlMapa(c) {
    var p = lerPin(c.pin);
    var q = p ? pinTxt(p) : [c.stand, c.local].filter(Boolean).join(', ');
    return q ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q) : '';
  }

  function limparCarro(c, i) {
    c = c && typeof c === 'object' ? c : {};
    var checks = {};
    var src = c.checks && typeof c.checks === 'object' ? c.checks : {};
    Object.keys(src).forEach(function (k) {
      var v = src[k] || {};
      var e = ESTADOS.indexOf(v.e) >= 0 ? v.e : '';
      var n = str(v.n, 300);
      if (e || n) checks[str(k, 40)] = { e: e, n: n };
    });
    var sit = SITUACOES.some(function (s) { return s[0] === c.situacao; }) ? c.situacao : 'visitar';
    return {
      id: str(c.id, 60) || novoId(),
      ordem: num(c.ordem) || i + 1,
      titulo: str(c.titulo, 120) || 'Carro sem nome',
      url: urlSegura(str(c.url, 600)),
      stand: str(c.stand, 120), local: str(c.local, 120), contacto: str(c.contacto, 80),
      preco: num(c.preco) || null, km: num(c.km), registo: str(c.registo, 20),
      proposta: num(c.proposta) || null, nota: Math.min(5, num(c.nota) || 0),
      situacao: sit, notas: str(c.notas, 4000), visita: str(c.visita, 20),
      pin: (function (p) { return p ? pinTxt(p) : ''; })(lerPin(str(c.pin, 300))),
      rota: c.rota === true,
      checks: checks
    };
  }
  function limpar(d) {
    var lista = d && Array.isArray(d.carros) ? d.carros : [];
    var apagados = d && Array.isArray(d.apagados) ? d.apagados.filter(function (x) { return typeof x === 'string'; }).slice(0, 500) : [];
    return { v: 2, carros: lista.slice(0, 200).map(limparCarro), apagados: apagados };
  }
  function inicial() { return limpar({ carros: D.carros }); }
  function eInicial(id) { return D.carros.some(function (s) { return s.id === id; }); }

  // Carros novos em dados.js entram sem apagar nada do que já está no telemóvel.
  // Os que apagaste ficam em "apagados" e não voltam. Pins novos preenchem só pins vazios.
  // nomes de stand que vieram diferentes de sites diferentes: o mesmo stand fica com um só nome (e um só pin)
  var ACERTOS = [
    { se: { stand: 'Flexicar Portugal' }, fica: { stand: 'Flexicar Porto' } },
    { se: { stand: 'SS Car Automóveis' }, fica: { stand: 'SSCAR Automóveis', pin: '41.415409,-8.52582' } },
    { se: { stand: 'MCoutinho Usados' }, fica: { stand: 'MCoutinho Usados Marco' } },
    { se: { stand: 'Dacar Automóveis', local: 'Trofa' }, fica: { local: 'Bougado, Trofa' } }
  ];
  function acertar(c) {
    ACERTOS.forEach(function (a) {
      var bate = Object.keys(a.se).every(function (k) { return c[k] === a.se[k]; });
      if (bate) Object.keys(a.fica).forEach(function (k) { c[k] = a.fica[k]; });
    });
  }
  function juntarIniciais(d, antigo) {
    d.carros.forEach(acertar);
    var tem = {};
    d.carros.forEach(function (c) { tem[c.id] = c; });
    if (antigo) {
      // dados de antes desta versão: dos 6 iniciais de então, os que faltam foram apagados por ti
      ['socar-canidelo', 'scar-2023', 'particular-aldoar', 'scar-2022', 'dacar-stline', 'maiamotor'].forEach(function (id) {
        if (!tem[id] && d.apagados.indexOf(id) < 0) d.apagados.push(id);
      });
    }
    inicial().carros.forEach(function (s) {
      var c = tem[s.id];
      if (!c) { if (d.apagados.indexOf(s.id) < 0 && d.carros.length < 200) d.carros.push(s); }
      else if (!c.pin && s.pin) c.pin = s.pin;
    });
    return d;
  }
  function carregar() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var j = JSON.parse(raw);
        return juntarIniciais(limpar(j), !Array.isArray(j.apagados));
      }
    } catch (e) { /* dados estragados: recomeça */ }
    return inicial();
  }
  var db = carregar();
  try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* guarda-se na próxima alteração */ }

  var aviso;
  function guardar() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { alertaErro('Não foi possível guardar neste dispositivo.'); return; }
    var g = document.getElementById('guardado');
    g.hidden = false; clearTimeout(aviso);
    aviso = setTimeout(function () { g.hidden = true; }, 1200);
  }
  function alertaErro(m) { window.alert(m); }

  function porId(id) { return db.carros.filter(function (c) { return c.id === id; })[0]; }
  function contagem(c) {
    var r = { ok: 0, warn: 0, bad: 0 };
    Object.keys(c.checks).forEach(function (k) { var e = c.checks[k].e; if (r[e] != null) r[e]++; });
    r.feito = r.ok + r.warn + r.bad;
    return r;
  }
  function eur(n) { return n == null ? '—' : n.toLocaleString('pt-PT') + ' €'; }
  function kms(n) { return n == null ? '—' : n.toLocaleString('pt-PT') + ' km'; }
  function nomeSit(id) { return SITUACOES.filter(function (s) { return s[0] === id; })[0][1]; }

  function tituloDeUrl(u) {
    var m = /anuncio\/([a-z0-9-]+?)(?:-ID[A-Za-z0-9]+)?\.html/.exec(u);
    if (!m) return '';
    return m[1].replace(/-ver-/, ' ').split('-').map(function (p) {
      return p ? p.charAt(0).toUpperCase() + p.slice(1) : p;
    }).join(' ').replace(/(\d) (\d)/g, '$1.$2').replace(/\bSt Line\b/, 'ST-Line').replace(/\bMhev\b/, 'mHEV').replace(/\bEcoboost\b/, 'EcoBoost').slice(0, 120);
  }

  // ── barra de pontuação ─────────────────────────────────────────────────
  function barra(c) {
    var r = contagem(c);
    var b = el('div', 'bar');
    b.setAttribute('role', 'img');
    b.setAttribute('aria-label', r.ok + ' OK, ' + r.warn + ' atenção, ' + r.bad + (r.bad === 1 ? ' problema, de ' : ' problemas, de ') + TOTAL);
    [['ok', r.ok], ['warn', r.warn], ['bad', r.bad]].forEach(function (p) {
      var s = el('span', 'bar__' + p[0]);
      s.style.width = (100 * p[1] / TOTAL) + '%';
      b.appendChild(s);
    });
    return b;
  }

  // ── lista ───────────────────────────────────────────────────────────────
  function vistaLista(main) {
    var cab = el('div', 'head');
    cab.appendChild(el('h1', 'h1', 'Carros a ver'));
    var novo = btn('btn btn--primary', '', function () {
      var c = limparCarro({ id: novoId(), ordem: db.carros.length + 1, titulo: 'Novo carro' }, db.carros.length);
      db.carros.push(c); guardar(); location.hash = '#/c/' + c.id;
    });
    novo.appendChild(ico('plus')); novo.appendChild(document.createTextNode('Carro'));
    var nRota = db.carros.filter(function (c) { return c.rota; }).length;
    var rota = el('a', 'btn');
    rota.href = '#/rota';
    rota.appendChild(ico('route')); rota.appendChild(document.createTextNode('Rota · ' + nRota));
    cab.appendChild(rota);
    cab.appendChild(novo);
    main.appendChild(cab);

    var tb = el('div', 'toolbar');
    var fl = el('div', 'filters');
    [['todos', 'Todos']].concat(SITUACOES).forEach(function (s) {
      var n = s[0] === 'todos' ? db.carros.length : db.carros.filter(function (c) { return c.situacao === s[0]; }).length;
      var f = btn('filter', s[1] + ' · ' + n, function () { filtro = s[0]; render(); });
      f.setAttribute('aria-pressed', String(filtro === s[0]));
      fl.appendChild(f);
    });
    tb.appendChild(fl);
    var sel = el('select', 'select');
    sel.setAttribute('aria-label', 'Ordenar');
    [['ordem', 'Ranking'], ['preco', 'Preço'], ['km', 'Quilómetros'], ['pontos', 'Mais OK'], ['nota', 'A minha nota'], ['stand', 'Stand']].forEach(function (o) {
      var op = el('option', null, 'Ordenar: ' + o[1]); op.value = o[0]; sel.appendChild(op);
    });
    sel.value = ordenar;
    sel.addEventListener('change', function () { ordenar = sel.value; render(); });
    tb.appendChild(sel);
    main.appendChild(tb);

    var lista = db.carros.filter(function (c) { return filtro === 'todos' || c.situacao === filtro; });
    var chave = {
      ordem: function (c) { return c.ordem; },
      preco: function (c) { return c.preco == null ? 1e9 : c.preco; },
      km: function (c) { return c.km == null ? 1e9 : c.km; },
      pontos: function (c) { var r = contagem(c); return -(r.ok * 2 - r.bad * 3 - r.warn); },
      nota: function (c) { return -c.nota; },
      stand: function () { return 0; }
    }[ordenar];
    // por stand: alfabético, sem distinguir acentos/maiúsculas; carros sem stand no fim
    var porStand = function (a, b) {
      if (ordenar !== 'stand') return 0;
      if (!a.stand !== !b.stand) return a.stand ? -1 : 1;
      return a.stand.localeCompare(b.stand, 'pt', { sensitivity: 'base' });
    };
    lista.sort(function (a, b) { return porStand(a, b) || chave(a) - chave(b) || a.ordem - b.ordem; });

    if (!lista.length) {
      main.appendChild(el('p', 'empty', filtro === 'todos' ? 'Ainda não há carros. Toca em "Carro" para juntar o primeiro.' : 'Nenhum carro com este estado.'));
      return;
    }
    var ul = el('ul', 'cards');
    // ordenado por stand: um separador sempre que o stand muda
    var chaveStand = function (c) { return (c.stand || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim(); };
    var grupoAtual = null;
    lista.forEach(function (c) {
      if (ordenar === 'stand' && chaveStand(c) !== grupoAtual) {
        grupoAtual = chaveStand(c);
        ul.appendChild(cabecalhoStand(lista.filter(function (x) { return chaveStand(x) === grupoAtual; })));
      }
      var r = contagem(c);
      var li = el('li');
      var a = el('a', 'card' + (c.situacao === 'descartado' ? ' card--off' : ''));
      a.href = '#/c/' + c.id;
      var top = el('div', 'card__top');
      top.appendChild(el('span', 'rank', '#' + c.ordem));
      top.appendChild(el('strong', 'card__title', c.titulo));
      if (c.rota) {
        var cr = el('span', 'chip chip--rota');
        cr.appendChild(ico('pin')); cr.appendChild(document.createTextNode('Visita'));
        cr.title = 'Marcado para visita'; top.appendChild(cr);
      }
      top.appendChild(el('span', 'chip chip--' + c.situacao, nomeSit(c.situacao)));
      a.appendChild(top);
      var meta = el('div', 'card__meta', [c.stand, c.local].filter(Boolean).join(' · ') || 'Sem stand');
      var nf = el('span', 'card__fotos'); nf.hidden = true; nf.dataset.carro = c.id;
      meta.appendChild(nf);
      a.appendChild(meta);
      var nums = el('div', 'card__nums');
      nums.appendChild(el('span', 'big', eur(c.preco)));
      nums.appendChild(el('span', null, kms(c.km)));
      if (c.registo) nums.appendChild(el('span', null, c.registo));
      if (c.nota) nums.appendChild(el('span', 'stars-mini', '★'.repeat(c.nota)));
      a.appendChild(nums);
      a.appendChild(barra(c));
      var res = r.feito
        ? r.ok + ' OK · ' + r.warn + ' atenção · ' + r.bad + (r.bad === 1 ? ' problema · ' : ' problemas · ') + (TOTAL - r.feito) + ' por ver'
        : 'Checklist por começar';
      a.appendChild(el('div', 'card__sum', res));
      li.appendChild(a); ul.appendChild(li);
    });
    main.appendChild(ul);
    // número de fotos de cada carro (vem do IndexedDB, chega depois)
    if (window.VistoriaFotos) VistoriaFotos.contagens().then(function (n) {
      Array.prototype.forEach.call(ul.querySelectorAll('.card__fotos'), function (s) {
        var k = n[s.dataset.carro];
        if (!k) return;
        s.replaceChildren(ico('camera'), document.createTextNode(String(k)));
        s.setAttribute('aria-label', k + (k === 1 ? ' foto' : ' fotos'));
        s.hidden = false;
      });
    }).catch(function () { /* sem fotos */ });
  }

  // ── ficha de um carro ──────────────────────────────────────────────────
  function campo(rotulo, valor, tipo, fn, extra) {
    var w = el('label', 'field');
    w.appendChild(el('span', 'field__label', rotulo));
    var i = el('input', 'input');
    i.type = tipo || 'text';
    if (tipo === 'number') { i.inputMode = 'numeric'; i.min = '0'; }
    i.value = valor == null ? '' : valor;
    if (extra) Object.keys(extra).forEach(function (k) { i.setAttribute(k, extra[k]); });
    i.addEventListener('input', function () { fn(i.value); guardar(); });
    w.appendChild(i);
    return w;
  }

  function vistaCarro(main, c) {
    var cab = el('div', 'head head--carro');
    var voltar = btn('btn btn--text btn--icon', '', function () { location.hash = '#/'; }, 'Voltar à lista');
    voltar.appendChild(ico('back'));
    cab.appendChild(voltar);
    var h = el('h1', 'h1 grow', c.titulo);
    cab.appendChild(h);
    main.appendChild(cab);

    // resumo e anúncio
    var res = el('section', 'panel');
    var linha = el('div', 'row');
    var link = el('a', 'btn btn--primary');
    link.target = '_blank'; link.rel = 'noopener noreferrer';
    link.appendChild(ico('ext')); link.appendChild(document.createTextNode('Abrir anúncio'));
    function atualizarLink() { link.hidden = !c.url; if (c.url) link.href = c.url; }
    atualizarLink();
    linha.appendChild(link);
    var mapa = el('a', 'btn');
    mapa.target = '_blank'; mapa.rel = 'noopener noreferrer';
    mapa.appendChild(ico('pin')); mapa.appendChild(document.createTextNode('Mapa'));
    function atualizarMapa() { var u = urlMapa(c); mapa.hidden = !u; if (u) mapa.href = u; }
    atualizarMapa();
    linha.appendChild(mapa);
    var marcar = btn('btn btn--toggle', '', function () {
      c.rota = !c.rota; pintarMarcar(); guardar();
    });
    function pintarMarcar() {
      marcar.setAttribute('aria-pressed', String(c.rota));
      marcar.replaceChildren(ico('route'), document.createTextNode(c.rota ? 'Marcado para visita' : 'Marcar para visita'));
    }
    pintarMarcar();
    linha.appendChild(marcar);
    var sit = el('select', 'select');
    sit.setAttribute('aria-label', 'Estado');
    SITUACOES.forEach(function (s) { var o = el('option', null, s[1]); o.value = s[0]; sit.appendChild(o); });
    sit.value = c.situacao;
    sit.addEventListener('change', function () { c.situacao = sit.value; guardar(); });
    linha.appendChild(sit);
    res.appendChild(linha);

    var est = el('div', 'stars');
    est.setAttribute('role', 'group'); est.setAttribute('aria-label', 'A minha nota');
    function pintarEstrelas() {
      Array.prototype.forEach.call(est.children, function (b, i) {
        b.setAttribute('aria-pressed', String(i < c.nota));
        b.replaceChildren(ico('star', i < c.nota));
      });
    }
    for (var s = 1; s <= 5; s++) (function (n) {
      est.appendChild(btn('star', '', function () { c.nota = c.nota === n ? 0 : n; pintarEstrelas(); guardar(); }, n + ' de 5'));
    })(s);
    pintarEstrelas();
    res.appendChild(est);
    res.appendChild(barra(c));
    var sum = el('p', 'card__sum');
    function atualizarResumo() {
      var r = contagem(c);
      sum.textContent = r.ok + ' OK · ' + r.warn + ' atenção · ' + r.bad + (r.bad === 1 ? ' problema · ' : ' problemas · ') + (TOTAL - r.feito) + ' por ver';
      var nb = barra(c); res.replaceChild(nb, res.querySelector('.bar'));
    }
    atualizarResumo();
    res.appendChild(sum);
    main.appendChild(res);

    // dados do anúncio
    var dados = el('details', 'panel fold');
    dados.appendChild(el('summary', 'fold__sum', 'Dados do anúncio'));
    var g = el('div', 'grid');
    g.appendChild(campo('Nome', c.titulo, 'text', function (v) { c.titulo = v.slice(0, 120); h.textContent = c.titulo || 'Carro sem nome'; }));
    var urlCampo = campo('Link do anúncio', c.url, 'url', function (v) {
      c.url = urlSegura(v.trim());
      atualizarLink();
      if (c.url && (!c.titulo || c.titulo === 'Novo carro')) {
        var t = tituloDeUrl(c.url);
        if (t) { c.titulo = t; h.textContent = t; g.querySelector('input').value = t; }
      }
    }, { placeholder: 'https://www.standvirtual.com/…' });
    urlCampo.classList.add('field--wide');
    g.appendChild(urlCampo);
    g.appendChild(campo('Stand / vendedor', c.stand, 'text', function (v) { c.stand = v; atualizarMapa(); }));
    g.appendChild(campo('Local', c.local, 'text', function (v) { c.local = v; atualizarMapa(); }));
    var pinCampo = campo('Pin GPS do stand (Google Maps)', c.pin, 'text', function (v) {
      var p = lerPin(v);
      c.pin = p ? pinTxt(p) : '';
      estadoPin(v); atualizarMapa();
    }, { placeholder: '41.1234, -8.6123 ou link do Google Maps', inputmode: 'text', autocomplete: 'off' });
    pinCampo.classList.add('field--wide');
    var pinAjuda = el('span', 'field__hint');
    function estadoPin(v) {
      v = String(v || '').trim();
      pinAjuda.classList.toggle('field__hint--bad', !!v && !c.pin);
      if (c.pin) pinAjuda.textContent = 'Pin: ' + c.pin.replace(',', ', ');
      else if (/goo\.gl|maps\.app/i.test(v)) pinAjuda.textContent = 'Link curto não tem coordenadas. No Maps, toca no pin e copia os números (ex.: 41.1234, -8.6123).';
      else if (v) pinAjuda.textContent = 'Não encontrei coordenadas neste texto.';
      else pinAjuda.textContent = 'No Google Maps, carrega no stand e copia as coordenadas ou o link do browser.';
    }
    estadoPin(c.pin);
    pinCampo.appendChild(pinAjuda);
    g.appendChild(pinCampo);
    g.appendChild(campo('Contacto', c.contacto, 'tel', function (v) { c.contacto = v; }));
    g.appendChild(campo('Data da visita', c.visita, 'date', function (v) { c.visita = v; }));
    g.appendChild(campo('Preço (€)', c.preco, 'number', function (v) { c.preco = num(v); }));
    g.appendChild(campo('Km', c.km, 'number', function (v) { c.km = num(v); }));
    g.appendChild(campo('Registo (mm/aaaa)', c.registo, 'text', function (v) { c.registo = v.slice(0, 20); }));
    g.appendChild(campo('A minha proposta (€)', c.proposta, 'number', function (v) { c.proposta = num(v); }));
    g.appendChild(campo('Ranking', c.ordem, 'number', function (v) { c.ordem = num(v) || c.ordem; }));
    dados.appendChild(g);
    main.appendChild(dados);

    // checklist
    D.secoes.forEach(function (sec) {
      var p = el('section', 'panel');
      var sh = el('div', 'sec__head');
      sh.appendChild(el('h2', 'h2', sec.titulo));
      var cont = el('span', 'muted sec__count');
      sh.appendChild(cont);
      p.appendChild(sh);
      function contarSec() {
        var f = sec.itens.filter(function (it) { return c.checks[it[0]] && c.checks[it[0]].e; }).length;
        cont.textContent = f + '/' + sec.itens.length;
      }
      contarSec();
      var ul = el('ul', 'items');
      sec.itens.forEach(function (it) {
        var id = it[0];
        var li = el('li', 'item');
        var lin = el('div', 'item__row');
        lin.appendChild(el('span', 'item__label', it[1]));
        var seg = el('div', 'seg');
        seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', it[1]);
        var nota = el('input', 'input input--note');
        nota.placeholder = 'Nota…';
        var notaBtn = btn('btn btn--text btn--icon btn--sm', '', function () {
          nota.hidden = !nota.hidden; if (!nota.hidden) nota.focus();
        }, 'Nota');
        notaBtn.appendChild(ico('note'));
        function cur() { return c.checks[id] || { e: '', n: '' }; }
        function pintar() {
          var e = cur().e;
          Array.prototype.forEach.call(seg.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.e === e)); });
          li.className = 'item' + (e ? ' item--' + e : '');
          notaBtn.classList.toggle('has-note', !!cur().n);
        }
        [['ok', 'OK', 'Está bem'], ['warn', '!', 'Atenção'], ['bad', '✕', 'Problema']].forEach(function (o) {
          var b = btn('seg__b seg__b--' + o[0], o[1], function () {
            var v = cur();
            var ne = v.e === o[0] ? '' : o[0];
            if (ne || v.n) c.checks[id] = { e: ne, n: v.n }; else delete c.checks[id];
            pintar(); contarSec(); atualizarResumo(); guardar();
          }, o[2]);
          b.dataset.e = o[0];
          seg.appendChild(b);
        });
        lin.appendChild(seg);
        lin.appendChild(notaBtn);
        li.appendChild(lin);
        nota.value = cur().n;
        nota.hidden = !nota.value;
        nota.addEventListener('input', function () {
          var v = cur();
          var n = nota.value.slice(0, 300);
          if (v.e || n) c.checks[id] = { e: v.e, n: n }; else delete c.checks[id];
          pintar(); guardar();
        });
        li.appendChild(nota);
        pintar();
        ul.appendChild(li);
      });
      p.appendChild(ul);
      main.appendChild(p);
    });

    vistaFotos(main, c);

    // notas gerais
    var np = el('section', 'panel');
    np.appendChild(el('h2', 'h2', 'Notas'));
    var ta = el('textarea', 'textarea');
    ta.rows = 5; ta.value = c.notas;
    ta.setAttribute('aria-label', 'Notas gerais');
    ta.addEventListener('input', function () { c.notas = ta.value.slice(0, 4000); guardar(); });
    np.appendChild(ta);
    main.appendChild(np);

    var apagar = btn('btn btn--danger', '', function () {
      if (!window.confirm('Apagar "' + c.titulo + '", as notas e as fotos da visita?')) return;
      db.carros = db.carros.filter(function (x) { return x.id !== c.id; });
      if (window.VistoriaFotos) VistoriaFotos.apagarCarro(c.id).catch(function () {});
      if (eInicial(c.id) && db.apagados.indexOf(c.id) < 0) db.apagados.push(c.id);
      guardar(); location.hash = '#/';
    });
    apagar.appendChild(ico('trash')); apagar.appendChild(document.createTextNode('Apagar este carro'));
    var fim = el('div', 'foot'); fim.appendChild(apagar);
    main.appendChild(fim);
  }

  // ── fotos ──────────────────────────────────────────────────────────────
  function vistaFotos(main, c) {
    var p = el('section', 'panel');
    var cab = el('div', 'sec__head');
    cab.appendChild(el('h2', 'h2', 'Fotos'));
    var cont = el('span', 'muted sec__count');
    cab.appendChild(cont);
    p.appendChild(cab);
    var grelha = el('div', 'fotos');
    p.appendChild(grelha);
    var estado = el('p', 'field__hint');
    p.appendChild(estado);
    main.appendChild(p);
    if (!window.VistoriaFotos || !window.indexedDB) { estado.textContent = 'Este browser não guarda fotos.'; return; }

    var input = el('input'); input.type = 'file'; input.accept = 'image/*'; input.multiple = true; input.hidden = true;
    var juntar = btn('btn', '', function () { input.click(); });
    juntar.appendChild(ico('camera')); juntar.appendChild(document.createTextNode('Tirar / juntar foto'));
    var linha = el('div', 'row'); linha.appendChild(juntar); linha.appendChild(input);
    p.insertBefore(linha, estado);

    var urls = [];
    function limparUrls() { urls.forEach(URL.revokeObjectURL); urls = []; }
    window.addEventListener('hashchange', limparUrls, { once: true });
    function mostrar() {
      return VistoriaFotos.listar(c.id).then(function (l) {
        limparUrls();
        grelha.replaceChildren();
        cont.textContent = l.length ? String(l.length) : '';
        l.forEach(function (f, i) {
          var u = URL.createObjectURL(f.data); urls.push(u);
          var b = btn('foto', '', function () { verFoto(f, u, i + 1, l.length); }, 'Abrir foto ' + (i + 1));
          var im = el('img'); im.src = u; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async';
          b.appendChild(im); grelha.appendChild(b);
        });
        grelha.hidden = !l.length;
        estado.textContent = l.length ? 'As fotos ficam só neste dispositivo e entram na cópia exportada.' : 'Ainda sem fotos. No telemóvel abre a câmara ou a galeria.';
      }).catch(function () { estado.textContent = 'Não consegui ler as fotos deste dispositivo.'; });
    }
    input.addEventListener('change', function () {
      var fs = Array.prototype.slice.call(input.files || []).slice(0, 20);
      input.value = '';
      if (!fs.length) return;
      juntar.disabled = true; estado.textContent = 'A guardar ' + fs.length + (fs.length === 1 ? ' foto…' : ' fotos…');
      fs.reduce(function (pr, f) { return pr.then(function () { return VistoriaFotos.juntar(c.id, f); }); }, Promise.resolve())
        .then(function () { avisoGuardado(); })
        .catch(function () { alertaErro('Não foi possível guardar a foto (sem espaço ou formato não suportado).'); })
        .then(function () { juntar.disabled = false; return mostrar(); });
    });

    function verFoto(f, u, n, total) {
      var d = el('dialog', 'viewer');
      d.setAttribute('aria-label', 'Foto ' + n + ' de ' + total);
      var im = el('img'); im.src = u; im.alt = 'Foto ' + n + ' de ' + total + ' de ' + c.titulo;
      d.appendChild(im);
      var barra = el('div', 'viewer__bar');
      barra.appendChild(el('span', 'grow', n + ' / ' + total + ' · ' + new Date(f.criada).toLocaleString('pt-PT', { dateStyle: 'short', timeStyle: 'short' })));
      var desc = el('a', 'btn btn--sm');
      desc.href = u; desc.download = (c.titulo + ' ' + n).replace(/[^\w\u00C0-\u017F -]+/g, '').trim().replace(/\s+/g, '-') + '.jpg';
      desc.appendChild(ico('down')); desc.appendChild(document.createTextNode('Guardar'));
      barra.appendChild(desc);
      var ap = btn('btn btn--danger btn--sm', '', function () {
        if (!window.confirm('Apagar esta foto?')) return;
        VistoriaFotos.apagar(f.id).then(function () { d.close(); mostrar(); });
      });
      ap.appendChild(ico('trash')); ap.appendChild(document.createTextNode('Apagar'));
      barra.appendChild(ap);
      var fechar = btn('btn btn--sm btn--icon', '', function () { d.close(); }, 'Fechar');
      fechar.appendChild(ico('close'));
      barra.appendChild(fechar);
      d.appendChild(barra);
      d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
      d.addEventListener('close', function () { d.remove(); });
      document.body.appendChild(d);
      d.showModal();
    }
    mostrar();
  }
  function avisoGuardado() {
    var g = document.getElementById('guardado');
    g.hidden = false; clearTimeout(aviso);
    aviso = setTimeout(function () { g.hidden = true; }, 1200);
  }

  // ── rota de visitas ────────────────────────────────────────────────────
  // Otimização determinística, toda no telemóvel (sem IA nem rede):
  // distância em linha reta (haversine); ordem exata até 9 paragens,
  // acima disso vizinho mais próximo + 2-opt. Por estrada pode haver melhor ordem.
  var ROTA_EXATA = 9;
  var MAPS_MAX = 10; // Google Maps aceita destino + 9 paragens intermédias por link
  var opRota = { inicio: 'stand', volta: false, gps: null, aviso: '' };

  function km(a, b) {
    var R = 6371, r = Math.PI / 180;
    var dLat = (b[0] - a[0]) * r, dLng = (b[1] - a[1]) * r;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  function custoRota(ordem, pts, orig, volta) {
    var d = 0, prev = orig;
    ordem.forEach(function (i) { if (prev) d += km(prev, pts[i]); prev = pts[i]; });
    if (volta && ordem.length) d += km(prev, orig || pts[ordem[0]]);
    return d;
  }
  function otimizarRota(pts, orig, volta) {
    var n = pts.length, idx = pts.map(function (_, i) { return i; });
    if (n < 2) return idx;
    if (n <= ROTA_EXATA) {
      var best = Infinity, bestOrd = idx, cur = [], usado = [];
      (function dfs(prev, acc) {
        if (acc >= best) return;
        if (cur.length === n) {
          var t = acc + (volta ? km(prev, orig || pts[cur[0]]) : 0);
          if (t < best) { best = t; bestOrd = cur.slice(); }
          return;
        }
        for (var i = 0; i < n; i++) {
          if (usado[i]) continue;
          usado[i] = true; cur.push(i);
          dfs(pts[i], acc + (prev ? km(prev, pts[i]) : 0));
          cur.pop(); usado[i] = false;
        }
      })(orig, 0);
      return bestOrd;
    }
    function custo(o) { return custoRota(o, pts, orig, volta); }
    function vizinho(inicio) {
      var resto = idx.slice(), ordem = [], prev = orig;
      if (inicio != null) { ordem.push(inicio); resto.splice(resto.indexOf(inicio), 1); prev = pts[inicio]; }
      while (resto.length) {
        var k = 0;
        for (var j = 1; j < resto.length; j++) if (km(prev, pts[resto[j]]) < km(prev, pts[resto[k]])) k = j;
        prev = pts[resto[k]]; ordem.push(resto.splice(k, 1)[0]);
      }
      return ordem;
    }
    var melhor = null;
    (orig ? [null] : idx).forEach(function (s) {
      var o = vizinho(s);
      if (!melhor || custo(o) < custo(melhor)) melhor = o;
    });
    var cm = custo(melhor), mudou = true;
    while (mudou) {
      mudou = false;
      for (var i = 0; i < n - 1; i++) for (var j = i + 1; j < n; j++) {
        var t = melhor.slice(0, i).concat(melhor.slice(i, j + 1).reverse(), melhor.slice(j + 1));
        var ct = custo(t);
        if (ct < cm - 1e-9) { melhor = t; cm = ct; mudou = true; }
      }
    }
    return melhor;
  }
  function linksMaps(seq, orig) {
    seq = seq.slice();
    var o = orig || seq.shift(), links = [];
    while (seq.length) {
      var parte = seq.splice(0, MAPS_MAX), dest = parte.pop();
      var u = 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(pinTxt(o)) +
        '&destination=' + encodeURIComponent(pinTxt(dest)) +
        (parte.length ? '&waypoints=' + encodeURIComponent(parte.map(pinTxt).join('|')) : '') + '&travelmode=driving';
      links.push(u); o = dest;
    }
    return links;
  }
  function fmtKm(d) { return d.toLocaleString('pt-PT', { maximumFractionDigits: d < 10 ? 1 : 0 }) + ' km'; }

  function vistaRota(main) {
    var cab = el('div', 'head');
    var voltar = btn('btn btn--text btn--icon', '', function () { location.hash = '#/'; }, 'Voltar à lista');
    voltar.appendChild(ico('back'));
    cab.appendChild(voltar);
    cab.appendChild(el('h1', 'h1', 'Rota de visitas'));
    main.appendChild(cab);

    var marcados = db.carros.filter(function (c) { return c.rota; });
    if (!marcados.length) {
      main.appendChild(el('p', 'empty', 'Nenhum carro marcado. Abre um carro e toca em "Marcar para visita".'));
      return;
    }
    var semPin = marcados.filter(function (c) { return !c.pin; });
    // carros no mesmo pin (mesmo stand) são uma só paragem
    var paragens = [], porPin = {};
    marcados.forEach(function (c) {
      if (!c.pin) return;
      if (!porPin[c.pin]) { porPin[c.pin] = { p: lerPin(c.pin), carros: [] }; paragens.push(porPin[c.pin]); }
      porPin[c.pin].carros.push(c);
    });

    // opções
    var op = el('section', 'panel');
    var ini = el('div', 'filters');
    ini.setAttribute('role', 'group'); ini.setAttribute('aria-label', 'Ponto de partida');
    [['stand', 'Começar no melhor stand'], ['gps', 'Começar onde estou']].forEach(function (o) {
      var b = btn('filter', o[1], function () {
        if (o[0] === 'gps') pedirGps(); else { opRota.inicio = 'stand'; opRota.aviso = ''; render(); }
      });
      b.setAttribute('aria-pressed', String(opRota.inicio === o[0]));
      ini.appendChild(b);
    });
    op.appendChild(ini);
    var chk = el('label', 'check');
    var cb = el('input'); cb.type = 'checkbox'; cb.checked = opRota.volta;
    cb.addEventListener('change', function () { opRota.volta = cb.checked; render(); });
    chk.appendChild(cb); chk.appendChild(document.createTextNode('Voltar ao ponto de partida'));
    op.appendChild(chk);
    if (opRota.aviso) op.appendChild(el('p', 'field__hint field__hint--bad', opRota.aviso));
    main.appendChild(op);

    var orig = opRota.inicio === 'gps' && opRota.gps ? opRota.gps : null;
    if (paragens.length) {
      var pts = paragens.map(function (s) { return s.p; });
      var ordem = otimizarRota(pts, orig, opRota.volta);
      var total = custoRota(ordem, pts, orig, opRota.volta);
      var seq = ordem.map(function (i) { return pts[i]; });
      if (opRota.volta) seq.push(orig || seq[0]);

      var res = el('section', 'panel');
      var nCarros = paragens.reduce(function (n, s) { return n + s.carros.length; }, 0);
      res.appendChild(el('p', 'route__total',
        paragens.length + (paragens.length === 1 ? ' paragem · ' : ' paragens · ') + nCarros + (nCarros === 1 ? ' carro · ' : ' carros · ') +
        '≈ ' + fmtKm(total * 1.3) + ' de estrada'));
      var links = linksMaps(seq, orig);
      var row = el('div', 'row');
      links.forEach(function (u, i) {
        var a = el('a', 'btn btn--primary');
        a.href = u; a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.appendChild(ico('route'));
        a.appendChild(document.createTextNode(links.length > 1 ? 'Google Maps · parte ' + (i + 1) : 'Abrir rota no Google Maps'));
        row.appendChild(a);
      });
      res.appendChild(row);

      var ol = el('ol', 'stops');
      var prev = orig;
      if (orig) ol.appendChild(paragem('·', 'Onde estou', null, null));
      ordem.forEach(function (i, n) {
        var s = paragens[i];
        var d = prev ? km(prev, s.p) * 1.3 : null;
        ol.appendChild(paragem(String(n + 1), [s.carros[0].stand, s.carros[0].local].filter(Boolean).join(' · ') || 'Stand sem nome', s, d));
        prev = s.p;
      });
      if (opRota.volta) ol.appendChild(paragem('↩', orig ? 'Voltar onde estava' : 'Voltar à 1.ª paragem', null, km(prev, orig || paragens[ordem[0]].p) * 1.3));
      res.appendChild(ol);
      res.appendChild(el('p', 'field__hint', 'Ordem calculada no telemóvel com distâncias em linha reta (km de estrada ≈ ×1,3). ' +
        (paragens.length <= ROTA_EXATA ? 'Com ' + paragens.length + ' paragens a ordem é a mais curta em linha reta; por estrada pode haver diferenças.' :
          'Acima de ' + ROTA_EXATA + ' paragens a ordem é aproximada.')));
      main.appendChild(res);
    }

    if (semPin.length) {
      var sp = el('section', 'panel');
      sp.appendChild(el('h2', 'h2', 'Fora da rota: sem pin GPS'));
      var ul = el('ul', 'stops__cars');
      semPin.forEach(function (c) {
        var li = el('li'), a = el('a', null, c.titulo);
        a.href = '#/c/' + c.id; li.appendChild(a);
        if (c.stand || c.local) li.appendChild(el('span', 'muted', ' · ' + [c.stand, c.local].filter(Boolean).join(' · ')));
        ul.appendChild(li);
      });
      sp.appendChild(ul);
      sp.appendChild(el('p', 'field__hint', 'Abre cada um e cola o pin em "Dados do anúncio".'));
      main.appendChild(sp);
    }

    function paragem(num, nome, s, d) {
      var li = el('li', 'stop');
      li.appendChild(el('span', 'stop__n', num));
      var corpo = el('div', 'stop__body');
      var t = el('div', 'stop__head');
      t.appendChild(el('strong', 'grow', nome));
      if (d != null) t.appendChild(el('span', 'muted mono', '+' + fmtKm(d)));
      if (s) {
        var m = el('a', 'btn btn--text btn--icon btn--sm');
        m.href = urlMapa(s.carros[0]); m.target = '_blank'; m.rel = 'noopener noreferrer';
        m.setAttribute('aria-label', 'Abrir ' + nome + ' no mapa');
        m.appendChild(ico('pin')); t.appendChild(m);
      }
      corpo.appendChild(t);
      if (s) {
        var ul = el('ul', 'stops__cars');
        s.carros.forEach(function (c) {
          var li2 = el('li'), a = el('a', null, c.titulo);
          a.href = '#/c/' + c.id; li2.appendChild(a);
          li2.appendChild(el('span', 'muted', ' · ' + eur(c.preco) + (c.contacto ? ' · ' + c.contacto : '')));
          var tira = btn('btn btn--text btn--sm', 'Tirar', function () { c.rota = false; guardar(); render(); }, 'Tirar ' + c.titulo + ' da rota');
          li2.appendChild(tira);
          ul.appendChild(li2);
        });
        corpo.appendChild(ul);
      }
      li.appendChild(corpo);
      return li;
    }
  }
  function pedirGps() {
    if (!navigator.geolocation) { opRota.aviso = 'Este browser não dá a localização.'; render(); return; }
    opRota.aviso = 'A pedir a localização…'; render();
    navigator.geolocation.getCurrentPosition(function (pos) {
      opRota.gps = [pos.coords.latitude, pos.coords.longitude]; opRota.inicio = 'gps'; opRota.aviso = ''; render();
    }, function () {
      opRota.inicio = 'stand'; opRota.aviso = 'Sem acesso à localização: a rota começa no melhor stand.'; render();
    }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 300000 });
  }

  // ── encaminhamento ─────────────────────────────────────────────────────
  function render() {
    var main = document.getElementById('app');
    main.replaceChildren();
    var m = /^#\/c\/(.+)$/.exec(location.hash);
    var c = m && porId(decodeURIComponent(m[1]));
    if (location.hash === '#/rota') { vistaRota(main); document.title = 'Rota de visitas · Vistoria'; }
    else if (c) { vistaCarro(main, c); document.title = c.titulo + ' · Vistoria'; }
    else { vistaLista(main); document.title = 'Vistoria · checklist de carros usados'; }
  }
  window.addEventListener('hashchange', function () { render(); window.scrollTo(0, 0); });

  // ── cópia de segurança ─────────────────────────────────────────────────
  function fecharMenu() { document.getElementById('menu').open = false; }
  document.getElementById('exportar').addEventListener('click', function () {
    fecharMenu();
    var fotos = window.VistoriaFotos ? VistoriaFotos.exportar().catch(function () { return []; }) : Promise.resolve([]);
    fotos.then(function (l) {
      var copia = {}; Object.keys(db).forEach(function (k) { copia[k] = db[k]; });
      if (l.length) copia.fotos = l;
      descarregar(new Blob([JSON.stringify(copia, null, 2)], { type: 'application/json' }));
    });
  });
  function descarregar(blob) {
    var a = el('a'); a.href = URL.createObjectURL(blob);
    a.download = 'vistoria-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }
  var fich = document.getElementById('ficheiro');
  document.getElementById('importar').addEventListener('click', function () { fecharMenu(); fich.click(); });
  fich.addEventListener('change', function () {
    var f = fich.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var j = JSON.parse(r.result);
        var novo = limpar(j);
        if (!novo.carros.length) throw new Error('vazio');
        var nf = Array.isArray(j.fotos) ? j.fotos.length : 0;
        if (!window.confirm('Substituir os ' + db.carros.length + ' carros atuais pelos ' + novo.carros.length + ' da cópia' +
          (nf ? ' (com ' + nf + (nf === 1 ? ' foto)?' : ' fotos)?') : '? As fotos dos carros que continuam ficam.'))) return;
        db = novo; guardar();
        var ids = db.carros.map(function (c) { return c.id; });
        (window.VistoriaFotos ? VistoriaFotos.importar(j.fotos, ids).catch(function () { alertaErro('Os carros foram importados, mas não as fotos.'); }) : Promise.resolve())
          .then(function () { location.hash = '#/'; render(); });
      } catch (e) { alertaErro('Este ficheiro não é uma cópia válida da Vistoria.'); }
      fich.value = '';
    };
    r.readAsText(f);
  });
  document.getElementById('repor').addEventListener('click', function () {
    fecharMenu();
    if (!window.confirm('Repor os carros iniciais? Perdes as notas, checklists e fotos atuais (exporta uma cópia antes).')) return;
    db = inicial(); guardar();
    (window.VistoriaFotos ? VistoriaFotos.apagarTudo().catch(function () {}) : Promise.resolve()).then(function () { location.hash = '#/'; render(); });
  });

  render();

})();
