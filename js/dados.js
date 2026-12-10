'use strict';
// Checklist e carros iniciais. Para outra pesquisa, edita só este ficheiro.
window.VISTORIA_DADOS = {
  secoes: [
    {
      id: 'doc', titulo: 'Documentos e histórico', itens: [
        ['origem', 'Origem perguntada (frota, rent-a-car, leasing, particular)'],
        ['registos', 'Nº de registos confirmado no documento'],
        ['livro', 'Livro de revisões completo'],
        ['vin', 'Histórico Ford pelo VIN (distribuição: correia ou corrente)'],
        ['relatorio', 'Relatório carVertical ou equivalente'],
        ['revisao', 'Fatura da última revisão'],
        ['chave2', '2ª chave'],
        ['ipo', 'Inspeção periódica válida']
      ]
    },
    {
      id: 'motor', titulo: 'Motor a frio', itens: [
        ['frio', 'Arranque a frio sem ruídos estranhos'],
        ['luzes', 'Sem luzes de aviso no painel'],
        ['ralenti', 'Ralenti estável, sem vibração'],
        ['fugas', 'Sem fugas de óleo ou líquido por baixo'],
        ['oleo', 'Nível e cor do óleo normais']
      ]
    },
    {
      id: 'conducao', titulo: 'Test drive', itens: [
        ['embraiagem', 'Embraiagem: arranque em subida, não patina, não agarra alto'],
        ['caixa', 'Mudanças entram suaves (todas, incluindo a marcha-atrás)'],
        ['travoes', 'Travagem forte a direito, sem puxar nem vibrar'],
        ['direcao', 'Direção alinhada, sem vibração no volante'],
        ['suspensao', 'Suspensão sem ruídos em lombas'],
        ['mhev', 'Start-stop e sistema híbrido 48 V a funcionar']
      ]
    },
    {
      id: 'carro', titulo: 'Carroçaria e pneus', itens: [
        ['pintura', 'Tom da pintura uniforme em todos os painéis'],
        ['folgas', 'Folgas regulares entre painéis'],
        ['jantes', 'Jantes sem danos de lancis'],
        ['pneus', 'Pneus: desgaste regular, mesma marca no eixo'],
        ['discos', 'Discos sem rebordo marcado'],
        ['vidros', 'Para-brisas e faróis sem fissuras']
      ]
    },
    {
      id: 'interior', titulo: 'Interior e equipamento', itens: [
        ['ac', 'Ar condicionado frio no máximo'],
        ['ecra', 'Ecrã, CarPlay / Android Auto e Bluetooth'],
        ['sensores', 'Câmara e sensores de estacionamento'],
        ['desgaste', 'Desgaste de bancos e volante coerente com os km'],
        ['traseiro', 'Espaço atrás testado'],
        ['mala', 'Mala e MegaBox (tampa, ralo, tapetes)']
      ]
    },
    {
      id: 'negocio', titulo: 'Negócio', itens: [
        ['garantia', 'Garantia por escrito (motor, caixa, 48 V)'],
        ['chavemao', 'Preço chave na mão (registo e taxas incluídos)'],
        ['taxas', 'Sem taxas extra (financiamento, preparação)'],
        ['desconto', 'Desconto negociado (ex-frota, km altos)'],
        ['proposta', 'Proposta final anotada']
      ]
    }
  ],

  carros: [
    {
      id: 'socar-canidelo', ordem: 1, titulo: 'Puma Titanium 2023',
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-titanium-ID8Q1sLp.html',
      stand: 'Socar Automóveis', local: 'Canidelo, Gaia', preco: 15450, km: 70000, registo: '05/2023',
      notas: 'Na Ford em revisão (falei com o vendedor). Pedir fatura e relatório da revisão. Cor: ficha diz cinzento, descrição diz branco.'
    },
    {
      id: 'scar-2023', ordem: 2, titulo: 'Puma Titanium 2023',
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-titanium-ID8Q1swl.html',
      stand: 'Scar Automóveis', local: 'Bougado, Trofa', preco: 14750, km: 93806, registo: '03/2023',
      notas: '1 registo, livro completo, 24 meses de garantia, chave na mão. Cruise control adaptativo.'
    },
    {
      id: 'particular-aldoar', ordem: 3, titulo: 'Puma ST-Line 2022 (particular)',
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-st-line-ID8Q1glL.html',
      stand: 'Particular', local: 'Aldoar, Porto', preco: 12990, km: 89917, registo: '09/2022',
      notas: 'Negociável, 1 registo, livro completo. Sem garantia: só com inspeção independente.'
    },
    {
      id: 'scar-2022', ordem: 4, titulo: 'Puma Titanium 2022',
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-titanium-ID8Q1g1A.html',
      stand: 'Scar Automóveis', local: 'Bougado, Trofa', preco: 14250, km: 93673, registo: '10/2022',
      notas: 'Livro completo, 24 meses de garantia, chave na mão.'
    },
    {
      id: 'dacar-stline', ordem: 5, titulo: 'Puma ST-Line 2023',
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-st-line-ID8Q1uEx.html',
      stand: 'Dacar Automóveis', local: 'Trofa', preco: 14499, km: 82852, registo: '06/2023',
      notas: 'Livro de revisões não confirmado. Lote de vários Pumas: provável ex-frota. Comparar com o Titanium 2023 de 97 461 km (13 599 €). Perguntar o que cobre a "garantia Premium".'
    },
    {
      id: 'maiamotor', ordem: 6, titulo: 'Puma Titanium 2023',
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-titanium-ID8PYT4H.html',
      stand: 'Maiamotor', local: 'Maia', preco: 14990, km: 95200, registo: '07/2023',
      notas: 'Anúncio sem origem, registos nem livro. Taxa de 500 € com financiamento externo. Margem para negociar.'
    }
  ]
};
