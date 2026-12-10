'use strict';
// Vistoria — checklist de carros usados. Dados só neste dispositivo (localStorage).
// Regras Nimble: texto do utilizador sempre por textContent/value, nunca innerHTML.
(function () {
  var KEY = 'vistoria-v1';
  var D = window.VISTORIA_DADOS;
  var ESTADOS = ['ok', 'warn', 'bad'];
  var SITUACOES = [
    ['visitar', 'A visitar'], ['visto', 'Visto'], ['favorito', 'Favorito'], ['descartado', 'Descartado']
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
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'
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
  function btn(cls, txt, fn, label) {
    var b = el('button', cls, txt); b.type = 'button';
    if (label) b.setAttribute('aria-label', label);
    if (fn) b.addEventListener('click', fn);
    return b;
  }

  // ── dados ───────────────────────────────────────────────────────────────
  function str(v, max) { return typeof v === 'string' ? v.slice(0, max || 500) : ''; }
  function num(v) { var n = Number(v); return isFinite(n) && n >= 0 ? Math.round(n) : null; }
  function urlSegura(u) { return /^https?:\/\//i.test(u) ? u : ''; }
  function novoId() { return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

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
      preco: num(c.preco), km: num(c.km), registo: str(c.registo, 20),
      proposta: num(c.proposta), nota: Math.min(5, num(c.nota) || 0),
      situacao: sit, notas: str(c.notas, 4000), visita: str(c.visita, 20),
      checks: checks
    };
  }
  function limpar(d) {
    var lista = d && Array.isArray(d.carros) ? d.carros : [];
    return { v: 1, carros: lista.slice(0, 200).map(limparCarro) };
  }
  function inicial() { return limpar({ carros: D.carros }); }
  function carregar() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) return limpar(JSON.parse(raw));
    } catch (e) { /* dados estragados: recomeça */ }
    return inicial();
  }
  var db = carregar();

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
    [['ordem', 'Ranking'], ['preco', 'Preço'], ['km', 'Quilómetros'], ['pontos', 'Mais OK'], ['nota', 'A minha nota']].forEach(function (o) {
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
      nota: function (c) { return -c.nota; }
    }[ordenar];
    lista.sort(function (a, b) { return chave(a) - chave(b) || a.ordem - b.ordem; });

    if (!lista.length) {
      main.appendChild(el('p', 'empty', filtro === 'todos' ? 'Ainda não há carros. Toca em "Carro" para juntar o primeiro.' : 'Nenhum carro com este estado.'));
      return;
    }
    var ul = el('ul', 'cards');
    lista.forEach(function (c) {
      var r = contagem(c);
      var li = el('li');
      var a = el('a', 'card' + (c.situacao === 'descartado' ? ' card--off' : ''));
      a.href = '#/c/' + c.id;
      var top = el('div', 'card__top');
      top.appendChild(el('span', 'rank', '#' + c.ordem));
      top.appendChild(el('strong', 'card__title', c.titulo));
      top.appendChild(el('span', 'chip chip--' + c.situacao, nomeSit(c.situacao)));
      a.appendChild(top);
      a.appendChild(el('div', 'card__meta', [c.stand, c.local].filter(Boolean).join(' · ') || 'Sem stand'));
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
    g.appendChild(campo('Stand / vendedor', c.stand, 'text', function (v) { c.stand = v; }));
    g.appendChild(campo('Local', c.local, 'text', function (v) { c.local = v; }));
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
      if (!window.confirm('Apagar "' + c.titulo + '" e as notas da visita?')) return;
      db.carros = db.carros.filter(function (x) { return x.id !== c.id; });
      guardar(); location.hash = '#/';
    });
    apagar.appendChild(ico('trash')); apagar.appendChild(document.createTextNode('Apagar este carro'));
    var fim = el('div', 'foot'); fim.appendChild(apagar);
    main.appendChild(fim);
  }

  // ── encaminhamento ─────────────────────────────────────────────────────
  function render() {
    var main = document.getElementById('app');
    main.replaceChildren();
    var m = /^#\/c\/(.+)$/.exec(location.hash);
    var c = m && porId(decodeURIComponent(m[1]));
    if (c) { vistaCarro(main, c); document.title = c.titulo + ' · Vistoria'; }
    else { vistaLista(main); document.title = 'Vistoria · checklist de carros usados'; }
  }
  window.addEventListener('hashchange', function () { render(); window.scrollTo(0, 0); });

  // ── cópia de segurança ─────────────────────────────────────────────────
  function fecharMenu() { document.getElementById('menu').open = false; }
  document.getElementById('exportar').addEventListener('click', function () {
    fecharMenu();
    var blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
    var a = el('a'); a.href = URL.createObjectURL(blob);
    a.download = 'vistoria-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });
  var fich = document.getElementById('ficheiro');
  document.getElementById('importar').addEventListener('click', function () { fecharMenu(); fich.click(); });
  fich.addEventListener('change', function () {
    var f = fich.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var novo = limpar(JSON.parse(r.result));
        if (!novo.carros.length) throw new Error('vazio');
        if (!window.confirm('Substituir os ' + db.carros.length + ' carros atuais pelos ' + novo.carros.length + ' da cópia?')) return;
        db = novo; guardar(); location.hash = '#/'; render();
      } catch (e) { alertaErro('Este ficheiro não é uma cópia válida da Vistoria.'); }
      fich.value = '';
    };
    r.readAsText(f);
  });
  document.getElementById('repor').addEventListener('click', function () {
    fecharMenu();
    if (!window.confirm('Repor os carros iniciais? Perdes as notas e checklists atuais (exporta uma cópia antes).')) return;
    db = inicial(); guardar(); location.hash = '#/'; render();
  });

  render();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(function () { /* sem offline */ });
  }
})();
