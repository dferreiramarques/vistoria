'use strict';
// Instalar no dispositivo e atualizações automáticas.
// Atualizações: compara uma impressão digital dos ficheiros da app com a do arranque.
// Se mudou (novo push no GitHub), atualiza sozinha quando a app sai do ecrã,
// ou já, se tocares em "Atualizar". Não é preciso subir versões à mão.
(function () {
  var FICHEIROS = ['index.html', 'app.css', 'js/theme.js', 'js/dados.js', 'js/fotos.js', 'js/app.js', 'js/pwa.js', 'manifest.webmanifest'];
  var INTERVALO = 30 * 60 * 1000;
  var instalada = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  var pedido = null;

  function $(id) { return document.getElementById(id); }

  // ── instalar ───────────────────────────────────────────────────────────
  function pintarInstalar() {
    var topo = $('instalar-topo'), menu = $('instalar');
    if (topo) topo.hidden = instalada || !pedido;
    if (menu) menu.hidden = instalada;
  }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); pedido = e; pintarInstalar();
  });
  window.addEventListener('appinstalled', function () {
    pedido = null; instalada = true; pintarInstalar(); aviso('App instalada no dispositivo.');
  });
  function instalar() {
    var m = $('menu'); if (m) m.open = false;
    if (pedido) {
      pedido.prompt();
      pedido.userChoice.then(function () { pedido = null; pintarInstalar(); });
      return;
    }
    var ua = navigator.userAgent;
    var android = /Android/i.test(ua);
    var ios = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var semInstalar = /DuckDuckGo|Ddg\//i.test(ua) ? 'O DuckDuckGo' : /Focus\//.test(ua) ? 'O Firefox Focus'
      : /FBAN|FBAV|Instagram|Line\/|; wv\)/.test(ua) ? 'Este browser' : '';
    var safari = ios && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\/|DuckDuckGo|Ddg\//i.test(ua);
    var dados = '\n\nAs notas e checklists ficam em cada browser: se já marcaste coisas aqui, faz antes ⋮ → Exportar cópia e, na app instalada, ⋮ → Importar cópia.';
    var link = location.origin + location.pathname;
    if (android && semInstalar) {
      if (window.confirm(semInstalar + ' não instala apps. Abrir a Vistoria no Chrome para a instalar?' + dados)) {
        location.href = 'intent://' + location.host + location.pathname + '#Intent;scheme=https;package=com.android.chrome;end';
      }
    } else if (ios && !safari) {
      copiar(link);
      window.alert((semInstalar ? semInstalar + ' não instala apps. ' : '') + 'No iPhone, instala pelo Safari: abre lá a Vistoria (o link já está copiado: cola-o na barra de endereço) e depois toca em Partilhar → "Adicionar ao ecrã principal".' + dados);
    } else if (ios) {
      window.alert('Toca em Partilhar (o quadrado com a seta) e depois em "Adicionar ao ecrã principal".');
    } else if (semInstalar) {
      copiar(link);
      window.alert(semInstalar + ' não instala apps. Abre no Chrome ou no Edge (o link já está copiado) e escolhe "Instalar app".' + dados);
    } else {
      window.alert('No menu do browser (⋮), escolhe "Instalar app" ou "Adicionar ao ecrã principal".' +
        (/Chrome\/|Edg\//.test(ua) ? '' : ' Se não aparecer, abre no Chrome.'));
    }
  }
  function copiar(t) {
    try { if (navigator.clipboard) navigator.clipboard.writeText(t).catch(function () {}); } catch (e) { /* sem área de transferência */ }
  }

  // ── avisos ─────────────────────────────────────────────────────────────
  var tAviso;
  function aviso(texto, acao, fn) {
    var b = $('aviso'); if (!b) return;
    clearTimeout(tAviso);
    b.replaceChildren();
    var t = document.createElement('span'); t.textContent = texto; b.appendChild(t);
    if (acao) {
      var x = document.createElement('button');
      x.type = 'button'; x.className = 'btn btn--primary btn--sm'; x.textContent = acao;
      x.addEventListener('click', fn); b.appendChild(x);
    } else {
      tAviso = setTimeout(function () { b.hidden = true; }, 3000);
    }
    b.hidden = false;
  }

  // ── atualizações ───────────────────────────────────────────────────────
  var base = null, nova = false, aVerificar = false;
  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36);
  }
  function impressao() {
    return Promise.all(FICHEIROS.map(function (f) {
      return fetch(f, { cache: 'no-store' }).then(function (r) {
        if (!r.ok) throw new Error(f + ' ' + r.status);
        return r.text();
      });
    })).then(function (t) { return hash(t.join('\n')); });
  }
  function atualizar() {
    var reg = window.__vistoriaSW;
    var p = reg ? reg.update().catch(function () {}) : Promise.resolve();
    p.then(function () { location.reload(); });
  }
  function verificar() {
    if (aVerificar || nova || !navigator.onLine) return;
    aVerificar = true;
    impressao().then(function (h) {
      if (base === null) { base = h; return; }
      if (h !== base) {
        nova = true;
        if (document.hidden) atualizar();
        else aviso('Há uma versão nova da Vistoria.', 'Atualizar', atualizar);
      }
    }).catch(function () { /* sem rede: tenta mais tarde */ }).then(function () { aVerificar = false; });
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { if (nova) atualizar(); }
    else verificar();
  });
  window.addEventListener('online', verificar);
  setInterval(verificar, INTERVALO);

  // ── offline (service worker) ───────────────────────────────────────────
  var local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || local)) {
    navigator.serviceWorker.register('sw.js').then(function (reg) { window.__vistoriaSW = reg; }).catch(function () { /* sem offline */ });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var topo = $('instalar-topo'), menu = $('instalar');
    if (topo) topo.addEventListener('click', instalar);
    if (menu) menu.addEventListener('click', instalar);
    pintarInstalar();
    verificar();
  });
})();
