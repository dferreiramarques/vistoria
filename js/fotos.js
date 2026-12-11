'use strict';
// Fotos dos carros: ficam no IndexedDB deste dispositivo, à parte dos outros dados
// (o localStorage não chega para imagens). Cada foto é reduzida a 1600 px em JPEG.
(function () {
  var NOME = 'vistoria-fotos', LOJA = 'fotos', MAX_LADO = 1600, QUALIDADE = 0.82;
  var MAX_IMPORT = 8 * 1024 * 1024;
  var ligacao = null;

  function abrir() {
    if (ligacao) return ligacao;
    ligacao = new Promise(function (ok, erro) {
      if (!window.indexedDB) { erro(new Error('Sem IndexedDB')); return; }
      var r = indexedDB.open(NOME, 1);
      r.onupgradeneeded = function () {
        var s = r.result.createObjectStore(LOJA, { keyPath: 'id' });
        s.createIndex('carro', 'carro');
      };
      r.onsuccess = function () { ok(r.result); };
      r.onerror = function () { erro(r.error); };
    });
    ligacao.catch(function () { ligacao = null; });
    return ligacao;
  }
  function pedido(modo, fn) {
    return abrir().then(function (db) {
      return new Promise(function (ok, erro) {
        var t = db.transaction(LOJA, modo), s = t.objectStore(LOJA), res;
        var r = fn(s);
        if (r) r.onsuccess = function () { res = r.result; };
        t.oncomplete = function () { ok(res); };
        t.onerror = t.onabort = function () { erro(t.error || new Error('IndexedDB')); };
      });
    });
  }
  function novoId() { return 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  // reduz e converte em JPEG (respeita a orientação da câmara)
  function comprimir(file) {
    var carregar = window.createImageBitmap
      ? createImageBitmap(file, { imageOrientation: 'from-image' }).catch(function () { return createImageBitmap(file); })
      : new Promise(function (ok, erro) {
        var u = URL.createObjectURL(file), im = new Image();
        im.onload = function () { URL.revokeObjectURL(u); ok(im); };
        im.onerror = function () { URL.revokeObjectURL(u); erro(new Error('imagem')); };
        im.src = u;
      });
    return carregar.then(function (im) {
      var w = im.width, h = im.height, k = Math.min(1, MAX_LADO / Math.max(w, h));
      var c = document.createElement('canvas');
      c.width = Math.round(w * k); c.height = Math.round(h * k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      if (im.close) im.close();
      return new Promise(function (ok, erro) {
        c.toBlob(function (b) { if (b) ok(b); else erro(new Error('jpeg')); }, 'image/jpeg', QUALIDADE);
      });
    });
  }

  function persistir() {
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* opcional */ }
  }

  function paraDataUrl(blob) {
    return new Promise(function (ok, erro) {
      var r = new FileReader();
      r.onload = function () { ok(r.result); };
      r.onerror = function () { erro(r.error); };
      r.readAsDataURL(blob);
    });
  }
  function deDataUrl(d) {
    var m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(d);
    if (!m || m[2].length * 0.75 > MAX_IMPORT) return null;
    var bin = atob(m[2]), u = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return new Blob([u], { type: m[1] });
  }

  window.VistoriaFotos = {
    listar: function (carro) {
      return pedido('readonly', function (s) { return s.index('carro').getAll(carro); })
        .then(function (l) { return (l || []).sort(function (a, b) { return a.criada < b.criada ? -1 : 1; }); });
    },
    contagens: function () {
      var n = {};
      return abrir().then(function (db) {
        return new Promise(function (ok) {
          var cur = db.transaction(LOJA).objectStore(LOJA).index('carro').openKeyCursor();
          cur.onsuccess = function () {
            var c = cur.result;
            if (!c) { ok(n); return; }
            n[c.key] = (n[c.key] || 0) + 1; c.continue();
          };
          cur.onerror = function () { ok(n); };
        });
      });
    },
    juntar: function (carro, file) {
      return comprimir(file).then(function (blob) {
        var f = { id: novoId(), carro: carro, criada: new Date().toISOString(), data: blob };
        return pedido('readwrite', function (s) { return s.put(f); }).then(function () { persistir(); return f; });
      });
    },
    apagar: function (id) { return pedido('readwrite', function (s) { return s.delete(id); }); },
    apagarCarro: function (carro) {
      return this.listar(carro).then(function (l) {
        return pedido('readwrite', function (s) { l.forEach(function (f) { s.delete(f.id); }); });
      });
    },
    apagarTudo: function () { return pedido('readwrite', function (s) { return s.clear(); }); },
    // para a cópia JSON
    exportar: function () {
      return pedido('readonly', function (s) { return s.getAll(); }).then(function (l) {
        return Promise.all((l || []).map(function (f) {
          return paraDataUrl(f.data).then(function (d) { return { id: f.id, carro: f.carro, criada: f.criada, data: d }; });
        }));
      });
    },
    // junta as fotos da cópia; das que já cá estão, mantém só as de carros que continuam a existir
    importar: function (lista, idsCarros) {
      var validos = {};
      idsCarros.forEach(function (id) { validos[id] = true; });
      var novas = (Array.isArray(lista) ? lista : []).slice(0, 2000).map(function (f) {
        if (!f || typeof f.carro !== 'string' || !validos[f.carro] || typeof f.data !== 'string') return null;
        var b = deDataUrl(f.data);
        return b && { id: typeof f.id === 'string' ? f.id.slice(0, 40) : novoId(), carro: f.carro, criada: typeof f.criada === 'string' ? f.criada.slice(0, 30) : new Date().toISOString(), data: b };
      }).filter(Boolean);
      return pedido('readonly', function (s) { return s.getAll(); }).then(function (atuais) {
        return pedido('readwrite', function (s) {
          (atuais || []).forEach(function (f) { if (!validos[f.carro]) s.delete(f.id); });
          novas.forEach(function (f) { s.put(f); });
        });
      }).then(function () { return novas.length; });
    }
  };
})();
