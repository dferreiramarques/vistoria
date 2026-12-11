# Vistoria

Checklist para visitar carros usados no telemóvel: estado de cada ponto (OK / atenção / problema), notas por ponto, nota de 1 a 5, preço proposto e ligação ao anúncio. Funciona offline e instala-se como app.

Os dados ficam só no dispositivo (localStorage). Usa **⋮ → Exportar cópia** para guardar um JSON e **Importar** para o recuperar noutro telemóvel.

## Publicar no GitHub Pages

```bash
git init && git add . && git commit -m "Vistoria"
git branch -M main
git remote add origin git@github.com:dferreiramarques/vistoria.git
git push -u origin main
```

No GitHub: **Settings → Pages → Deploy from a branch → main / (root)**. Fica em `https://dferreiramarques.github.io/vistoria/`.

## Instalar no Android

Abre o endereço no Chrome e toca no ícone de descarregar no topo (ou **⋮ → Instalar no dispositivo**). No iPhone: Safari → Partilhar → **Adicionar ao ecrã principal**. Abre em ecrã inteiro e funciona sem rede.

## APK (opcional)

Com a app já no GitHub Pages, vai a pwabuilder.com, cola o endereço e escolhe **Android → Generate**. Dá um APK/AAB que embrulha a mesma webapp.

## Editar

- Checklist e carros iniciais: `js/dados.js`. Carros novos com `id` novo entram nos telemóveis já em uso sem apagar notas; os que apagaste não voltam.
- Pin GPS (`pin`): "lat,lng" ou link longo do Google Maps. Os carros marcados para visita aparecem em **Rota**, por ordem otimizada no telemóvel (exata até 9 paragens, aproximada acima), com link para o Google Maps.
- Interface: `js/app.js`, `app.css` (tokens da Nimble)
- Atualizações: a app instalada verifica o GitHub ao abrir, ao voltar ao ecrã e a cada 30 min. Se houver versão nova, atualiza quando sai do ecrã (ou já, no aviso "Atualizar"). Não é preciso subir `CACHE` em `sw.js`.

Sem dependências, sem build. Para testar localmente: `python3 -m http.server` e abrir `http://localhost:8000`.

## Privacidade

Nada do que crias é enviado para servidores: os dados ficam no teu browser. Política de privacidade: <https://dferreiramarques.github.io/vistoria/privacy.html>
