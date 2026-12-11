'use strict';
// Checklist e carros iniciais. Para outra pesquisa, edita só este ficheiro.
window.VISTORIA_DADOS = {
  secoes: [
    {
      id: 'doc', titulo: 'Documentos e histórico', itens: [
        ['origem', 'Origem perguntada (frota, rent-a-car, leasing, particular)'],
        ['registos', 'Nº de registos confirmado no documento'],
        ['livro', 'Livro de revisões completo'],
        ['vin', 'Histórico na marca pelo VIN (distribuição: correia ou corrente)'],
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
        ['mhev', 'Start-stop e sistema híbrido (48 V) ou GPL a funcionar']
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
        ['mala', 'Mala (tampa, tapetes; MegaBox e ralo no Puma)']
      ]
    },
    {
      id: 'negocio', titulo: 'Negócio', itens: [
        ['garantia', 'Garantia por escrito (motor, caixa, sistema híbrido / GPL)'],
        ['chavemao', 'Preço chave na mão (registo e taxas incluídos)'],
        ['taxas', 'Sem taxas extra (financiamento, preparação)'],
        ['desconto', 'Desconto negociado (ex-frota, km altos)'],
        ['proposta', 'Proposta final anotada']
      ]
    }
  ],

  // pin: coordenadas "lat,lng" do stand (ou link do Google Maps); o particular de Aldoar é aproximado.
  // rota: true = marcado para visita. ids 'sv-…' / 'cj-…' = código do anúncio no Standvirtual / CustoJusto.
  // Carros novos aqui entram nos telemóveis sem apagar notas (os que apagaste não voltam).
  carros: [
    {
      id: 'socar-canidelo', ordem: 1, titulo: 'Puma Titanium 2023', pin: '41.128677,-8.642271', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-titanium-ID8Q1sLp.html',
      stand: 'Socar Automóveis', local: 'Canidelo, Gaia', preco: 15450, km: 70000, registo: '05/2023',
      notas: 'Na Ford em revisão (falei com o vendedor). Pedir fatura e relatório da revisão. Cor: ficha diz cinzento, descrição diz branco.'
    },
    {
      id: 'scar-2023', ordem: 2, titulo: 'Puma Titanium 2023', pin: '41.312487,-8.580629', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-titanium-ID8Q1swl.html',
      stand: 'Scar Automóveis', local: 'Bougado, Trofa', preco: 14750, km: 93806, registo: '03/2023',
      notas: '1 registo, livro completo, 24 meses de garantia, chave na mão. Cruise control adaptativo.'
    },
    {
      id: 'particular-aldoar', ordem: 3, titulo: 'Puma ST-Line 2022 (particular)', pin: '41.1700,-8.6650', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-st-line-ID8Q1glL.html',
      stand: 'Particular', local: 'Aldoar, Porto', preco: 12990, km: 89917, registo: '09/2022',
      notas: 'Negociável, 1 registo, livro completo. Sem garantia: só com inspeção independente.'
    },
    {
      id: 'scar-2022', ordem: 4, titulo: 'Puma Titanium 2022', pin: '41.312487,-8.580629', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-titanium-ID8Q1g1A.html',
      stand: 'Scar Automóveis', local: 'Bougado, Trofa', preco: 14250, km: 93673, registo: '10/2022',
      notas: 'Livro completo, 24 meses de garantia, chave na mão.'
    },
    {
      id: 'dacar-stline', ordem: 5, titulo: 'Puma ST-Line 2023', pin: '41.338266,-8.52442', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-st-line-ID8Q1uEx.html',
      stand: 'Dacar Automóveis', local: 'Bougado, Trofa', preco: 14499, km: 82852, registo: '06/2023',
      notas: 'Livro de revisões não confirmado. Lote de vários Pumas: provável ex-frota. Comparar com o Titanium 2023 de 97 461 km (13 599 €). Perguntar o que cobre a "garantia Premium".'
    },
    {
      id: 'maiamotor', ordem: 6, titulo: 'Puma Titanium 2023', pin: '41.234271,-8.621756', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-titanium-ID8PYT4H.html',
      stand: 'Maiamotor', local: 'Maia', preco: 14990, km: 95200, registo: '07/2023',
      notas: 'Anúncio sem origem, registos nem livro. Taxa de 500 € com financiamento externo. Margem para negociar.'
    },
    {
      id: 'sv-ID8Q1iWC', ordem: 7, titulo: 'Focus SW 2023 (aut.)', pin: '41.118644,-8.615325', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-focus-sw-ID8Q1iWC.html',
      stand: 'Prime-Select', local: 'Canidelo, Gaia', preco: 14900, km: 87421, registo: '03/2023',
      notas: 'Versão por confirmar, 125 cv, automática, cinzento. Morada: Av. Infante Dom Henrique 476, 4400-179. Versão não indicada no anúncio: confirmar se é o 1.0 EcoBoost MHEV.'
    },
    {
      id: 'sv-ID8Q0dg4', ordem: 8, titulo: 'Focus SW ST-Line 2022', pin: '41.19008,-8.49897', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-focus-sw-ver-1-0-ecoboost-mhev-st-line-ID8Q0dg4.html',
      stand: 'SampaioCar', local: 'Valongo', preco: 15990, km: 71106, registo: '11/2022',
      notas: '1.0 EcoBoost MHEV ST-Line, 125 cv, manual, preto. Morada: Rua Dr. Costa Almeida, 99.'
    },
    {
      id: 'sv-ID8Q19iO', ordem: 9, titulo: 'Focus SW ST-Line 2023 (aut.)', pin: '41.175303,-8.646567', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-focus-sw-ver-1-0-ecoboost-st-line-aut-ID8Q19iO.html',
      stand: 'Hertz Carros Usados', local: 'Ramalde, Porto', preco: 15190, km: 97100, registo: '02/2023',
      notas: '1.0 EcoBoost ST-Line Aut., 125 cv, automática, cinzento. Morada: Rua Eng. Ferreira Dias nº 805-807, Porto. Automático sem "MHEV" na versão: confirmar se tem o sistema híbrido 48 V. Ex-Hertz (rent-a-car).'
    },
    {
      id: 'sv-ID8POgG8', ordem: 10, titulo: 'Focus SW ST-Line 2023 (aut.)', pin: '41.175303,-8.646567', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-focus-sw-ver-1-0-ecoboost-mhev-st-line-aut-ID8POgG8.html',
      stand: 'Hertz Carros Usados', local: 'Ramalde, Porto', preco: 15190, km: 92632, registo: '02/2023',
      notas: '1.0 EcoBoost MHEV ST-Line Aut., 125 cv, automática, preto. Morada: Rua Eng. Ferreira Dias nº 805-807, Porto. Anunciado como MHEV automático: confirmar o sistema híbrido 48 V. Ex-Hertz (rent-a-car).'
    },
    {
      id: 'sv-ID8Q1hCp', ordem: 11, titulo: 'Focus SW ST-Line 2023', pin: '41.184358,-8.458372', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-focus-sw-ver-1-0-ecoboost-st-line-ID8Q1hCp.html',
      stand: 'CentralCar', local: 'Campo, Valongo', preco: 14950, km: 87000, registo: '06/2023',
      notas: '1.0 EcoBoost ST-Line, 125 cv, manual, azul. Morada: Rua Central de Campo 2100, Campo. Versão sem "MHEV" no anúncio: confirmar o sistema híbrido 48 V.'
    },
    {
      id: 'sv-ID8PZP2r', ordem: 12, titulo: 'Focus SW ST-Line 2023 (aut.)', pin: '41.118644,-8.615325', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-focus-sw-ver-1-0-ecoboost-mhev-st-line-aut-ID8PZP2r.html',
      stand: 'Prime-Select', local: 'Canidelo, Gaia', preco: 15900, km: 76008, registo: '02/2023',
      notas: '1.0 EcoBoost MHEV ST-Line Aut., 125 cv, automática, azul. Morada: Av. Infante Dom Henrique 476, 4400-179. Anunciado como MHEV automático: confirmar o sistema híbrido 48 V.'
    },
    {
      id: 'sv-ID8PUlTl', ordem: 13, titulo: 'Focus SW Active 2023', pin: '41.338266,-8.52442', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-focus-sw-ver-1-0-ecoboost-active-ID8PUlTl.html',
      stand: 'Dacar Automóveis', local: 'Bougado, Trofa', preco: 14699, km: 87462, registo: '04/2023',
      notas: '1.0 EcoBoost Active, 125 cv, manual, preto. Morada: Rua Amândio Ferreira da Silva Nº 65, Trofa. Versão Active (crossover), sem "MHEV" no anúncio: confirmar o sistema híbrido 48 V.'
    },
    {
      id: 'sv-ID8Q1rV7', ordem: 14, titulo: 'Puma ST-Line 2022', pin: '41.312487,-8.580629', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-st-line-ID8Q1rV7.html',
      stand: 'Scar Automóveis', local: 'Bougado, Trofa', preco: 14250, km: 96128, registo: '10/2022',
      notas: '1.0 EcoBoost MHEV ST-Line, 125 cv, manual, cinzento. Morada: Rua das Indústrias 2653.'
    },
    {
      id: 'sv-ID8Q1rzN', ordem: 15, titulo: 'Puma Titanium 2023', pin: '41.338266,-8.52442', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-titanium-ID8Q1rzN.html',
      stand: 'Dacar Automóveis', local: 'Bougado, Trofa', preco: 13599, km: 97461, registo: '04/2023',
      notas: '1.0 EcoBoost MHEV Titanium, 125 cv, manual, azul. Morada: Rua Amândio Ferreira da Silva Nº 65, Trofa. É o Titanium 2023 de 97 461 km usado como comparação para o ST-Line da Dacar.'
    },
    {
      id: 'sv-ID8Q1uBd', ordem: 16, titulo: 'Puma Titanium 2023', pin: '41.338266,-8.52442', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-titanium-ID8Q1uBd.html',
      stand: 'Dacar Automóveis', local: 'Bougado, Trofa', preco: 13799, km: 99907, registo: '04/2023',
      notas: '1.0 EcoBoost MHEV Titanium, 125 cv, manual, branco. Morada: Rua Amândio Ferreira da Silva Nº 65, Trofa.'
    },
    {
      id: 'sv-ID8Q0nwQ', ordem: 17, titulo: 'Puma Titanium 2022', pin: '41.386603,-8.528419', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-titanium-ID8Q0nwQ.html',
      stand: 'Famocar', local: 'Vila Nova de Famalicão', preco: 14380, km: 85000, registo: '10/2022',
      notas: '1.0 EcoBoost MHEV Titanium, 125 cv, manual, cinzento. Morada: Avenida D. Afonso Henriques 3002.'
    },
    {
      id: 'sv-ID8Q1o6K', ordem: 18, titulo: 'Puma ST-Line X 2022 (aut.)', pin: '41.258107,-8.657854', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-st-line-x-aut-ID8Q1o6K.html',
      stand: 'Cunha Santos', local: 'Vilar do Pinheiro, Vila do Conde', preco: 15750, km: 95147, registo: '08/2022',
      notas: '1.0 EcoBoost MHEV ST-Line X Aut., 125 cv, automática, preto. Morada: Via José Régio 289, Vilar do Pinheiro. ST-Line X com caixa automática de dupla embraiagem: pedir histórico de manutenção da caixa.'
    },
    {
      id: 'sv-ID8Q0RAg', ordem: 19, titulo: 'Puma ST-Line 2023', pin: '41.493405,-8.5675', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-st-line-ID8Q0RAg.html',
      stand: 'Fisacar Automóveis', local: 'Moure, Vila Verde', preco: 15900, km: 90921, registo: '05/2023',
      notas: '1.0 EcoBoost MHEV ST-Line, 125 cv, manual, cinzento. Morada: Rua Joaquim Miranda Campelo 426.'
    },
    {
      id: 'sv-ID8Q1eZx', ordem: 20, titulo: 'Puma ST-Line 2022', pin: '41.312487,-8.580629', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-st-line-ID8Q1eZx.html',
      stand: 'Scar Automóveis', local: 'Bougado, Trofa', preco: 14250, km: 98138, registo: '09/2022',
      notas: '1.0 EcoBoost MHEV ST-Line, 125 cv, manual, cinzento. Morada: Rua das Indústrias 2653.'
    },
    {
      id: 'sv-ID8Q1sHe', ordem: 21, titulo: 'Duster ECO-G 2022', pin: '41.183886,-8.622465', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/dacia-duster-ID8Q1sHe.html',
      stand: 'Carpick', local: 'Ramalde, Porto', preco: 15890, km: 67306, registo: '11/2022',
      notas: 'Versão por confirmar, 100 cv, manual, cinzento. Morada: Amieira - Via Norte. Anúncio sem versão: 100 cv a GPL, deve ser o 1.0 TCe ECO-G. Confirmar.'
    },
    {
      id: 'sv-ID8PZbt0', ordem: 22, titulo: 'Duster ECO-G Prestige 2022', pin: '41.16465,-8.65865', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/dacia-duster-ver-1-0-tce-eco-g-prestige-bi-fuel-ID8PZbt0.html',
      stand: 'Flexicar Porto', local: 'Ramalde, Porto', preco: 15990, km: 64599, registo: '01/2022',
      notas: '1.0 TCe ECO-G Prestige Bi-Fuel, 101 cv, manual, branco. Morada: Rua de Delfim Ferreira 638. ECO-G bi-fuel (gasolina + GPL): testar a passagem para GPL. Acrescem 390 € de despesas administrativas.'
    },
    {
      id: 'sv-ID8Q0ykg', ordem: 23, titulo: 'Mégane Sport Tourer Limited 2022', pin: '41.198693,-8.626648', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/renault-megane-sport-tourer-ver-1-3-tce-limited-ID8Q0ykg.html',
      stand: 'Drive Point', local: 'Leça do Balio, Matosinhos', preco: 14900, km: 78729, registo: '03/2022',
      notas: '1.3 TCe Limited, 140 cv, manual, preto. Morada: Rua da Arroteia 847, Leça do Balio.'
    },
    {
      id: 'sv-ID8PVpIA', ordem: 24, titulo: 'Focus SW Connected 2023', pin: '41.532269,-8.761116', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-focus-sw-ver-1-0-ecoboost-connected-ID8PVpIA.html',
      stand: 'Espoauto', local: 'Esposende', preco: 14990, km: 79749, registo: '03/2023',
      notas: '1.0 EcoBoost Connected, 125 cv, manual, cinzento. Morada: Avenida Comendador Francisco Alves Quintas 523. Versão sem "MHEV" no anúncio: confirmar o sistema híbrido 48 V. A 36 km da Maia (o filtro de raio do Standvirtual não o mostrava).'
    },
    {
      id: 'cj-45433959', ordem: 25, titulo: 'Focus SW ST-Line 2023', pin: '41.415409,-8.52582', rota: false,
      url: 'https://www.custojusto.pt/braga/veiculos/carros-usados/carrinha/ford-focus-1-0-ecoboost-mhev-s-45433959',
      stand: 'SSCAR Automóveis', local: 'Vila Nova de Famalicão', preco: 14450, km: 60000, registo: '06/2023',
      notas: '1.0 EcoBoost MHEV ST-Line, 125 cv, manual, preto. Anúncio do CustoJusto: km indicados só por faixa (60 000 a 69 999), pedir o valor exato. Confirmar que é a carrinha SW (o título não diz, mas está na categoria Carrinha). 18 meses de garantia, preço chave na mão.'
    },
    {
      id: 'sv-ID8Q11SC', ordem: 26, titulo: 'Focus SW ST-Line Design 2022', pin: '41.307023,-8.582254', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-focus-sw-ver-1-0-ecoboost-mhev-st-line-design-sip-ID8Q11SC.html',
      stand: 'J. Amorim Automóveis', local: 'Muro, Trofa', preco: 13999, km: 112017, registo: '08/2022',
      notas: '1.0 EcoBoost MHEV ST-Line Design SIP, 125 cv, manual, cor "outra" no anúncio. Morada: Rua Urbanização nova de vilares, 145. Mais de 100 000 km: pedir histórico de revisões (provável ex-frota/rent-a-car).'
    },
    {
      id: 'sv-ID8Q1mni', ordem: 27, titulo: 'Focus SW ST-Line 2022', pin: '40.959707,-8.537049', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-focus-sw-ver-1-0-ecoboost-st-line-ID8Q1mni.html',
      stand: 'Stand Tinocar', local: 'São João de Ver, Feira', preco: 14699, km: 118424, registo: '12/2022',
      notas: '1.0 EcoBoost ST-Line, 125 cv, manual, preto. Morada: Rua do Areal, 300 - EN 1. Mais de 100 000 km: pedir histórico de revisões (provável ex-frota/rent-a-car). Versão sem "MHEV" no anúncio: confirmar o sistema híbrido 48 V.'
    },
    {
      id: 'sv-ID8Q1qJH', ordem: 28, titulo: 'Puma ST-Line 2023', pin: '41.415409,-8.525820', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-st-line-ID8Q1qJH.html',
      stand: 'SSCAR Automóveis', local: 'Vila Nova de Famalicão', preco: 14200, km: 104499, registo: '07/2023',
      notas: '1.0 EcoBoost MHEV ST-Line, 125 cv, manual, cinzento. Morada: Av. 9 de Julho 1055A. Mais de 100 000 km: pedir histórico de revisões (provável ex-frota/rent-a-car).'
    },
    {
      id: 'sv-ID8Q1rz9', ordem: 29, titulo: 'Puma Titanium 2022', pin: '41.338266,-8.524420', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-titanium-ID8Q1rz9.html',
      stand: 'Dacar Automóveis', local: 'Bougado, Trofa', preco: 12999, km: 106530, registo: '09/2022',
      notas: '1.0 EcoBoost MHEV Titanium, 125 cv, manual, azul. Morada: Rua Amândio Ferreira da Silva Nº 65, Trofa. Mais de 100 000 km: pedir histórico de revisões (provável ex-frota/rent-a-car).'
    },
    {
      id: 'sv-ID8Q1sQP', ordem: 30, titulo: 'Puma Titanium 2023', pin: '41.338266,-8.524420', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-titanium-ID8Q1sQP.html',
      stand: 'Dacar Automóveis', local: 'Bougado, Trofa', preco: 13499, km: 115566, registo: '04/2023',
      notas: '1.0 EcoBoost MHEV Titanium, 125 cv, manual, cinzento. Morada: Rua Amândio Ferreira da Silva Nº 65, Trofa. Mais de 100 000 km: pedir histórico de revisões (provável ex-frota/rent-a-car).'
    },
    {
      id: 'sv-ID8Q0ne3', ordem: 31, titulo: 'Puma ST-Line 2022', pin: '41.338266,-8.524420', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-st-line-ID8Q0ne3.html',
      stand: 'Dacar Automóveis', local: 'Bougado, Trofa', preco: 13999, km: 114223, registo: '09/2022',
      notas: '1.0 EcoBoost MHEV ST-Line, 125 cv, manual, branco. Morada: Rua Amândio Ferreira da Silva Nº 65, Trofa. Mais de 100 000 km: pedir histórico de revisões (provável ex-frota/rent-a-car).'
    },
    {
      id: 'sv-ID8Q0kyQ', ordem: 32, titulo: 'Puma ST-Line X 2023', pin: '41.338266,-8.524420', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-st-line-x-vivid-ruby-edition-ID8Q0kyQ.html',
      stand: 'Dacar Automóveis', local: 'Bougado, Trofa', preco: 14399, km: 101036, registo: '04/2023',
      notas: '1.0 EcoBoost MHEV ST-Line X Vivid Ruby Edition, 125 cv, manual, preto. Morada: Rua Amândio Ferreira da Silva Nº 65, Trofa. Mais de 100 000 km: pedir histórico de revisões (provável ex-frota/rent-a-car).'
    },
    {
      id: 'sv-ID8Q11eT', ordem: 33, titulo: 'Puma Titanium 2023', pin: '41.209010,-8.544630', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-puma-ver-1-0-ecoboost-mhev-titanium-ID8Q11eT.html',
      stand: 'Showcar', local: 'Ermesinde', preco: 14990, km: 105000, registo: '04/2023',
      notas: '1.0 EcoBoost MHEV Titanium, 125 cv, manual, preto. Morada: Rua José Joaquim Ribeiro Teles, 569. Mais de 100 000 km: pedir histórico de revisões (provável ex-frota/rent-a-car).'
    },
    {
      id: 'sv-ID8Q0nho', ordem: 34, titulo: 'Mégane Sport Tourer Equilibre 2023 diesel', pin: '41.198693,-8.626648', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/renault-megane-sport-tourer-ver-1-5-blue-dci-equilibre-ID8Q0nho.html',
      stand: 'Drive Point', local: 'Leça do Balio, Matosinhos', preco: 14900, km: 107656, registo: '07/2023',
      notas: '1.5 Blue dCi Equilibre, 115 cv, manual, branco. Morada: Rua da Arroteia 847, Leça do Balio. Mais de 100 000 km: pedir histórico de revisões (provável ex-frota/rent-a-car). Motor diesel.'
    },
    {
      id: 'sv-ID8Q1ryW', ordem: 35, titulo: 'Mégane Sport Tourer Equilibre 2023 diesel', pin: '41.307023,-8.582254', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/renault-megane-sport-tourer-ver-1-5-blue-dci-equilibre-ID8Q1ryW.html',
      stand: 'J. Amorim Automóveis', local: 'Muro, Trofa', preco: 15499, km: 113021, registo: '02/2023',
      notas: '1.5 Blue dCi Equilibre, 115 cv, manual, preto. Morada: Rua Urbanização nova de vilares, 145. Mais de 100 000 km: pedir histórico de revisões (provável ex-frota/rent-a-car). Motor diesel.'
    },
    {
      id: 'sv-ID8Q1qJi', ordem: 36, titulo: 'Kuga ST-Line 2022', pin: '41.415409,-8.525820', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-kuga-ver-1-5-ecoboost-st-line-ID8Q1qJi.html',
      stand: 'SSCAR Automóveis', local: 'Vila Nova de Famalicão', preco: 14550, km: 103260, registo: '08/2022',
      notas: '1.5 EcoBoost ST-Line, 150 cv, manual, cinzento. Morada: Av. 9 de Julho 1055A. Mais de 100 000 km: pedir histórico de revisões (provável ex-frota/rent-a-car).'
    },
    {
      id: 'sv-ID8Q1lF4', ordem: 37, titulo: 'Kuga ST-Line 2022', pin: '41.415409,-8.525820', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-kuga-ver-1-5-ecoboost-st-line-ID8Q1lF4.html',
      stand: 'SSCAR Automóveis', local: 'Vila Nova de Famalicão', preco: 14450, km: 108469, registo: '07/2022',
      notas: '1.5 EcoBoost ST-Line, 150 cv, manual, cinzento. Morada: Av. 9 de Julho 1055A. Mais de 100 000 km: pedir histórico de revisões (provável ex-frota/rent-a-car).'
    },
    {
      id: 'sv-ID8Q1lFe', ordem: 38, titulo: 'Kuga ST-Line 2022', pin: '41.415409,-8.525820', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-kuga-ver-1-5-ecoboost-st-line-ID8Q1lFe.html',
      stand: 'SSCAR Automóveis', local: 'Vila Nova de Famalicão', preco: 14550, km: 112424, registo: '07/2022',
      notas: '1.5 EcoBoost ST-Line, 150 cv, manual, cinzento. Morada: Av. 9 de Julho 1055A. Mais de 100 000 km: pedir histórico de revisões (provável ex-frota/rent-a-car).'
    },
    {
      id: 'sv-ID8Q1nmd', ordem: 39, titulo: 'Kuga ST-Line 2022', pin: '41.415409,-8.525820', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-kuga-ver-1-5-ecoboost-st-line-ID8Q1nmd.html',
      stand: 'SSCAR Automóveis', local: 'Vila Nova de Famalicão', preco: 14400, km: 109925, registo: '07/2022',
      notas: '1.5 EcoBoost ST-Line, 150 cv, manual, cinzento. Morada: Av. 9 de Julho 1055A. Mais de 100 000 km: pedir histórico de revisões (provável ex-frota/rent-a-car).'
    },
    {
      id: 'sv-ID8PZ9Xj', ordem: 40, titulo: 'Kuga Titanium 2022 diesel', pin: '41.338266,-8.524420', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/ford-kuga-ver-1-5-tdci-ecoblue-titanium-ID8PZ9Xj.html',
      stand: 'Dacar Automóveis', local: 'Bougado, Trofa', preco: 15899, km: 109316, registo: '08/2022',
      notas: '1.5 TDCi EcoBlue Titanium, 120 cv, manual, cinzento. Morada: Rua Amândio Ferreira da Silva Nº 65, Trofa. Mais de 100 000 km: pedir histórico de revisões (provável ex-frota/rent-a-car). Motor diesel.'
    },
    {
      id: 'sv-ID8Q0JDB', ordem: 41, titulo: '2008 Active 2023', pin: '41.200460,-8.288000', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/peugeot-2008-ver-1-2-puretech-active-ID8Q0JDB.html',
      stand: 'Motorpor Usados', local: 'Penafiel', preco: 12990, km: 52232, registo: '06/2023',
      notas: '1.2 PureTech Active, 102 cv, manual, cinzento. Morada: Rua da Capela de Chãos, Milhundos. 36 meses de garantia do stand. Motor 1.2 PureTech (EB2): ponto fraco conhecido é a correia de distribuição banhada em óleo, que se degrada e pode entupir o pescador da bomba de óleo. Perguntar se a correia já foi verificada/trocada, ver o nível e o consumo de óleo, e confirmar na rede Stellantis se o carro está abrangido pela garantia alargada da correia. O anúncio fala de descontos ligados a financiamento Montepio: confirmar que os 12 990 € não dependem de financiar.'
    },
    {
      id: 'sv-ID8Q0ANH', ordem: 42, titulo: 'Tipo Station Wagon 2023', pin: '41.183035,-8.149095', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/fiat-tipo-station-wagon-ver-1-0-gse-t3-ID8Q0ANH.html',
      stand: 'MCoutinho Usados Marco', local: 'Marco de Canaveses', preco: 14180, km: 32819, registo: '07/2023',
      notas: '1.0 GSE T3, 101 cv, manual, cinzento. Morada: Avenida Manuel Pereira Soares 440. 36 meses de garantia do stand. Motor Firefly 3 cilindros com corrente, sem problemas crónicos conhecidos. Poucos km para o ano. Anúncio automático: confirmar dados no stand.'
    },
    {
      id: 'sv-ID8Q1h48', ordem: 43, titulo: 'Kamiq Ambition 2023', pin: '41.287410,-8.672510', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/skoda-kamiq-ver-1-0-tsi-ambition-ID8Q1h48.html',
      stand: 'Carmisio', local: 'Vilar de Pinheiro, Vila do Conde', preco: 14900, km: 54479, registo: '11/2023',
      notas: '1.0 TSI Ambition, 95 cv, manual, azul. Morada: Via José Régio 2222, EN 13. Motor TSI fiável, mas a versão de 95 cv é curta de potência. O preço é "no estado em que se encontra" com 18 meses de garantia por mútuo acordo; o pacote com revisão e tratamento de pintura custa mais 1 000 €.'
    },
    {
      id: 'sv-ID8Q1duW', ordem: 44, titulo: 'Juke N-Connecta 2024', pin: '41.128677,-8.642271', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/nissan-juke-ver-1-0-dig-t-n-connecta-nav-ID8Q1duW.html',
      stand: 'Socar Automóveis', local: 'Canidelo, Gaia', preco: 15850, km: 70000, registo: '03/2024',
      notas: '1.0 DIG-T N-Connecta NAV, 114 cv, manual, cinzento. Morada: Rua da Bélgica 2549. 70 000 km redondos em menos de 3 anos (cerca de 25 000 km/ano): provável ex-rent-a-car; pedir histórico e km exatos. 18 meses de garantia. Mesmo stand do Puma Titanium.'
    },
    {
      id: 'sv-ID8Q18cS', ordem: 45, titulo: '2008 Active 2024', pin: '41.112160,-8.648170', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/peugeot-2008-ver-1-2-puretech-active-ID8Q18cS.html',
      stand: 'Caetano Peugeot', local: 'Madalena, Gaia', preco: 15890, km: 50500, registo: '02/2024',
      notas: '1.2 PureTech Active, 102 cv, manual, cinzento. Morada: Rua do Barreiro 547. Spoticar (usado certificado da marca), 36 meses de garantia. Acrescem 300 € de despesas administrativas (16 190 € no total, acima do limite). Motor 1.2 PureTech (EB2): ponto fraco conhecido é a correia de distribuição banhada em óleo, que se degrada e pode entupir o pescador da bomba de óleo. Perguntar se a correia já foi verificada/trocada, ver o nível e o consumo de óleo, e confirmar na rede Stellantis se o carro está abrangido pela garantia alargada da correia.'
    },
    {
      id: 'sv-ID8PXh20', ordem: 46, titulo: 'C4 X You 2024', pin: '41.183035,-8.149095', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/citroen-c4-x-ver-1-2-puretech-you-ID8PXh20.html',
      stand: 'MCoutinho Usados Marco', local: 'Marco de Canaveses', preco: 15942, km: 40267, registo: '03/2024',
      notas: '1.2 PureTech YOU!, 101 cv, manual, cinzento. Morada: Avenida Manuel Pereira Soares 440. 36 meses de garantia do stand. Mesmo stand do Tipo SW. Motor 1.2 PureTech (EB2): ponto fraco conhecido é a correia de distribuição banhada em óleo, que se degrada e pode entupir o pescador da bomba de óleo. Perguntar se a correia já foi verificada/trocada, ver o nível e o consumo de óleo, e confirmar na rede Stellantis se o carro está abrangido pela garantia alargada da correia.'
    },
    {
      id: 'sv-ID8PNGiH', ordem: 47, titulo: 'Leon ST Style 2023', pin: '41.338266,-8.524420', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/seat-leon-st-ver-1-0-tsi-style-ID8PNGiH.html',
      stand: 'Dacar Automóveis', local: 'Bougado, Trofa', preco: 15999, km: 36206, registo: '07/2023',
      notas: '1.0 TSI Style, 110 cv, manual, branco. Morada: Rua Amândio Ferreira da Silva 65. 18 meses de garantia. Motor TSI fiável; no Leon de 2020 em diante testar o ecrã/infotainment (falhas de software conhecidas). Poucos km. Mesmo stand de vários Puma, Kuga e Focus SW.'
    },
    {
      id: 'sv-ID8Q0Pu7', ordem: 48, titulo: 'Tipo Station Wagon 2023', pin: '41.180703,-8.580592', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/fiat-tipo-station-wagon-ver-1-0-gse-t3-ID8Q0Pu7.html',
      stand: 'MCoutinho Usados Porto', local: 'Rio Tinto, Gondomar', preco: 14357, km: 32916, registo: '07/2023',
      notas: '1.0 GSE T3, 101 cv, manual, cinzento. Morada: Estrada Exterior da Circunvalação 3708. 36 meses de garantia do stand. Motor Firefly 3 cilindros com corrente, sem problemas crónicos conhecidos.'
    },
    {
      id: 'sv-ID8Q1r3W', ordem: 49, titulo: 'Astra Sports Tourer Ultimate 2022', pin: '41.187520,-8.661242', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/opel-astra-sports-tourer-ver-1-4-t-ultimate-cvt-s-s-ID8Q1r3W.html',
      stand: 'MS Automóveis', local: 'Senhora da Hora, Matosinhos', preco: 13950, km: 116000, registo: '04/2022',
      notas: '1.4 T Ultimate CVT, 145 cv, automática CVT, branco. Morada: Rua das Andorinhas 79. 18 meses de garantia do stand. Caixa CVT: no ensaio confirmar que não patina nem dá esticões, e pedir prova de mudança do óleo da caixa. Muitos km (provável ex-frota).'
    },
    {
      id: 'sv-ID8Q1cxw', ordem: 50, titulo: 'i30 SW Style Plus 2022', pin: '41.561626,-8.419864', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/hyundai-i30-sw-ver-1-0-t-gdi-style-plus-ID8Q1cxw.html',
      stand: 'LSC Automóveis', local: 'São Vicente, Braga', preco: 14900, km: 83529, registo: '06/2022',
      notas: '1.0 T-GDi Style Plus, 120 cv, manual, cinzento. Morada: Rua Cónego Luciano Afonso dos Santos 41 A/B. 18 meses de garantia do stand. Motor T-GDi fiável. A Hyundai dá 5 anos de garantia de fábrica sem limite de km: confirmar se ainda está ativa (até à data de 5 anos da matrícula).'
    },
    {
      id: 'sv-ID8Q14gQ', ordem: 51, titulo: 'i30 SW Style 2022', pin: '41.033918,-8.557827', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/hyundai-i30-sw-ver-1-0-t-gdi-style-ID8Q14gQ.html',
      stand: 'MPB Motors', local: 'Pedroso, Gaia', preco: 14990, km: 82400, registo: '03/2022',
      notas: '1.0 T-GDi Style, 120 cv, manual, cinzento. Morada: Rua Ernesto Gonçalves 894. 18 meses de garantia do stand. Motor T-GDi fiável. A Hyundai dá 5 anos de garantia de fábrica sem limite de km: confirmar se ainda está ativa (até à data de 5 anos da matrícula).'
    },
    {
      id: 'sv-ID8Q1iZW', ordem: 52, titulo: '308 SW Allure Pack 2023', pin: '41.336446,-8.532386', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/peugeot-308-sw-ver-1-2-puretech-allure-pack-ID8Q1iZW.html',
      stand: 'Nortecar', local: 'Trofa', preco: 14650, km: 94000, registo: '07/2023',
      notas: '1.2 PureTech Allure Pack, 130 cv, manual, branco. Morada: Rua Martins Sarmento Arqueólogo 7. 18 meses de garantia do stand. Motor 1.2 PureTech (EB2): ponto fraco conhecido é a correia de distribuição banhada em óleo, que se degrada e pode entupir o pescador da bomba de óleo. Perguntar se a correia já foi verificada/trocada, ver nível e consumo de óleo, e confirmar na rede Stellantis se está abrangido pela garantia alargada da correia.'
    },
    {
      id: 'sv-ID8Q1nGD', ordem: 53, titulo: '308 SW Active Pack 2022', pin: '41.172958,-8.567178', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/peugeot-308-sw-ver-1-2-puretech-active-pack-ID8Q1nGD.html',
      stand: 'Nascentemotor', local: 'Valbom, Gondomar', preco: 15950, km: 43997, registo: '07/2022',
      notas: '1.2 PureTech Active Pack, 130 cv, manual, cinzento. Morada: Estrada Exterior da Circunvalação 1808. 18 meses de garantia do stand. Motor 1.2 PureTech (EB2): ponto fraco conhecido é a correia de distribuição banhada em óleo, que se degrada e pode entupir o pescador da bomba de óleo. Perguntar se a correia já foi verificada/trocada, ver nível e consumo de óleo, e confirmar na rede Stellantis se está abrangido pela garantia alargada da correia.'
    },
    {
      id: 'sv-ID8Q1f8P', ordem: 54, titulo: '308 SW automático 2023', pin: '41.336446,-8.532386', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/peugeot-308-sw-ID8Q1f8P.html',
      stand: 'Nortecar', local: 'Trofa', preco: 14500, km: 104000, registo: '03/2023',
      notas: '1.2 PureTech (versão não indicada), 130 cv, automática EAT8, preto. Morada: Rua Martins Sarmento Arqueólogo 7. 18 meses de garantia do stand. Motor 1.2 PureTech (EB2): ponto fraco conhecido é a correia de distribuição banhada em óleo, que se degrada e pode entupir o pescador da bomba de óleo. Perguntar se a correia já foi verificada/trocada, ver nível e consumo de óleo, e confirmar na rede Stellantis se está abrangido pela garantia alargada da correia. Mais de 100 000 km: pedir histórico de revisões.'
    },
    {
      id: 'sv-ID8Q0t6S', ordem: 55, titulo: '308 SW Active Pack 2023', pin: '41.336446,-8.532386', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/peugeot-308-sw-ver-puretech-130-active-pack-ID8Q0t6S.html',
      stand: 'Nortecar', local: 'Trofa', preco: 14700, km: 90931, registo: '06/2023',
      notas: 'PureTech 130 Active Pack, 130 cv, manual, cinzento. Morada: Rua Martins Sarmento Arqueólogo 7. 18 meses de garantia do stand. Motor 1.2 PureTech (EB2): ponto fraco conhecido é a correia de distribuição banhada em óleo, que se degrada e pode entupir o pescador da bomba de óleo. Perguntar se a correia já foi verificada/trocada, ver nível e consumo de óleo, e confirmar na rede Stellantis se está abrangido pela garantia alargada da correia.'
    },
    {
      id: 'sv-ID8PLQAF', ordem: 56, titulo: '308 SW Active Pack 2023', pin: '41.534321,-8.460588', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/peugeot-308-sw-ver-1-2-puretech-active-pack-ID8PLQAF.html',
      stand: 'Filinto Mota Braga', local: 'Sequeira, Braga', preco: 15590, km: 94000, registo: '02/2023',
      notas: '1.2 PureTech Active Pack, 130 cv, manual, cinzento. Morada: Av. de Sequeira 20. 18 meses de garantia do stand. Motor 1.2 PureTech (EB2): ponto fraco conhecido é a correia de distribuição banhada em óleo, que se degrada e pode entupir o pescador da bomba de óleo. Perguntar se a correia já foi verificada/trocada, ver nível e consumo de óleo, e confirmar na rede Stellantis se está abrangido pela garantia alargada da correia.'
    },
    {
      id: 'sv-ID8PXEkg', ordem: 57, titulo: '308 SW Active Pack 2023', pin: '41.206111,-8.602320', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/peugeot-308-sw-ver-1-2-puretech-active-pack-ID8PXEkg.html',
      stand: 'MotorNext', local: 'Maia', preco: 15990, km: 47970, registo: '06/2023',
      notas: '1.2 PureTech Active Pack, 130 cv, manual, cinzento. Morada: Rua de Terramonte 478. 18 meses de garantia do stand. Motor 1.2 PureTech (EB2): ponto fraco conhecido é a correia de distribuição banhada em óleo, que se degrada e pode entupir o pescador da bomba de óleo. Perguntar se a correia já foi verificada/trocada, ver nível e consumo de óleo, e confirmar na rede Stellantis se está abrangido pela garantia alargada da correia.'
    },
    {
      id: 'sv-ID8Q1pGM', ordem: 58, titulo: '308 SW Active 2023', pin: '41.164650,-8.658650', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/peugeot-308-sw-ver-1-2-puretech-active-ID8Q1pGM.html',
      stand: 'Flexicar Porto', local: 'Ramalde, Porto', preco: 14990, km: 60623, registo: '02/2023',
      notas: '1.2 PureTech Active, 130 cv, manual, cinzento. Morada: Rua de Delfim Ferreira 638. 18 meses de garantia do stand. Motor 1.2 PureTech (EB2): ponto fraco conhecido é a correia de distribuição banhada em óleo, que se degrada e pode entupir o pescador da bomba de óleo. Perguntar se a correia já foi verificada/trocada, ver nível e consumo de óleo, e confirmar na rede Stellantis se está abrangido pela garantia alargada da correia. Acrescem 390 € de despesas administrativas (15 380 € no total).'
    },
    {
      id: 'sv-ID8Q0l4Q', ordem: 59, titulo: '308 SW Active Pack 2023', pin: '41.534321,-8.460588', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/peugeot-308-sw-ver-1-2-puretech-active-pack-ID8Q0l4Q.html',
      stand: 'Filinto Mota Braga', local: 'Sequeira, Braga', preco: 15290, km: 102029, registo: '03/2023',
      notas: '1.2 PureTech Active Pack, 130 cv, manual, cinzento. Morada: Av. de Sequeira 20. 18 meses de garantia do stand. Motor 1.2 PureTech (EB2): ponto fraco conhecido é a correia de distribuição banhada em óleo, que se degrada e pode entupir o pescador da bomba de óleo. Perguntar se a correia já foi verificada/trocada, ver nível e consumo de óleo, e confirmar na rede Stellantis se está abrangido pela garantia alargada da correia. Mais de 100 000 km: pedir histórico de revisões.'
    },
    {
      id: 'sv-ID8PVVe3', ordem: 60, titulo: '308 SW Active Pack 2023', pin: '41.188940,-8.630360', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/peugeot-308-sw-ver-1-2-puretech-active-pack-ID8PVVe3.html',
      stand: 'Filinto Mota Porto', local: 'Senhora da Hora, Matosinhos', preco: 14890, km: 112860, registo: '03/2023',
      notas: '1.2 PureTech Active Pack, 130 cv, manual, preto. Morada: Estrada Exterior da Circunvalação 10686. 18 meses de garantia do stand. Motor 1.2 PureTech (EB2): ponto fraco conhecido é a correia de distribuição banhada em óleo, que se degrada e pode entupir o pescador da bomba de óleo. Perguntar se a correia já foi verificada/trocada, ver nível e consumo de óleo, e confirmar na rede Stellantis se está abrangido pela garantia alargada da correia. Mais de 100 000 km: pedir histórico de revisões.'
    },
    {
      id: 'sv-ID8Q0D47', ordem: 61, titulo: '308 SW Active Pack 2023', pin: '41.053487,-8.567241', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/peugeot-308-sw-ver-puretech-130-active-pack-ID8Q0D47.html',
      stand: 'Trindade Automóveis', local: 'Vila Nova de Gaia', preco: 14998, km: 104200, registo: '08/2023',
      notas: 'PureTech 130 Active Pack, 130 cv, manual, verde. Morada: Rua da Presa Seca 115. 18 meses de garantia do stand. Motor 1.2 PureTech (EB2): ponto fraco conhecido é a correia de distribuição banhada em óleo, que se degrada e pode entupir o pescador da bomba de óleo. Perguntar se a correia já foi verificada/trocada, ver nível e consumo de óleo, e confirmar na rede Stellantis se está abrangido pela garantia alargada da correia. Acrescem 250 € de despesas administrativas (15 248 € no total). Mais de 100 000 km: pedir histórico de revisões.'
    },
    {
      id: 'sv-ID8Q1mKa', ordem: 62, titulo: 'Leon ST Style 2022', pin: '41.424114,-8.303607', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/seat-leon-st-ver-1-0-tsi-style-ID8Q1mKa.html',
      stand: 'Dreamskey', local: 'Urgezes, Guimarães', preco: 14800, km: 85090, registo: '05/2022',
      notas: '1.0 TSI Style, 110 cv, manual, preto. Morada: R. Rodovia de Covas 2620. 18 meses de garantia do stand. Motor TSI fiável; no Leon de 2020 em diante testar o ecrã/infotainment (falhas de software conhecidas).'
    },
    {
      id: 'sv-ID8PVWYp', ordem: 63, titulo: '308 SW Active Pack 2023', pin: '41.201951,-8.341737', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/peugeot-308-sw-ver-1-2-puretech-active-pack-ID8PVWYp.html',
      stand: 'Filinto Mota Paredes', local: 'Paredes', preco: 15290, km: 113000, registo: '03/2023',
      notas: '1.2 PureTech Active Pack, 130 cv, manual, cinzento. Morada: R. Central do Bairro 13. 18 meses de garantia do stand. Motor 1.2 PureTech (EB2): ponto fraco conhecido é a correia de distribuição banhada em óleo, que se degrada e pode entupir o pescador da bomba de óleo. Perguntar se a correia já foi verificada/trocada, ver nível e consumo de óleo, e confirmar na rede Stellantis se está abrangido pela garantia alargada da correia. Mais de 100 000 km: pedir histórico de revisões.'
    },
    {
      id: 'sv-ID8Q1mEe', ordem: 64, titulo: 'Leon ST Style 2022', pin: '41.446690,-8.346020', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/seat-leon-st-ver-1-0-tsi-style-ID8Q1mEe.html',
      stand: 'Lowage Guimarães', local: 'Silvares, Guimarães', preco: 14800, km: 84000, registo: '06/2022',
      notas: '1.0 TSI Style, 110 cv, manual, branco. Morada: Rua 25 de Abril 193. 18 meses de garantia do stand. Motor TSI fiável; no Leon de 2020 em diante testar o ecrã/infotainment (falhas de software conhecidas).'
    },
    {
      id: 'sv-ID8Q1eFr', ordem: 65, titulo: 'Jogger ECO-G Extreme 2022', pin: '41.190080,-8.498970', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/dacia-jogger-ver-1-0-eco-g-extreme-bi-fuel-ID8Q1eFr.html',
      stand: 'SampaioCar', local: 'Valongo', preco: 13990, km: 107970, registo: '03/2022',
      notas: '1.0 ECO-G Extreme Bi-Fuel (5 lugares), 101 cv, manual, castanho. Morada: Rua Dr. Costa Almeida 99. 18 meses de garantia do stand. Mesmo motor ECO-G do Duster (gasolina + GPL): testar a passagem para GPL e pedir a inspeção do sistema GPL. Mais de 100 000 km: pedir histórico de revisões.'
    },
    {
      id: 'sv-ID8Q1uiG', ordem: 66, titulo: 'Jogger ECO-G SL Extreme 7L 2024', pin: '41.174631,-8.599121', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/dacia-jogger-ver-1-0-eco-g-sl-extreme-7l-bi-fuel-ID8Q1uiG.html',
      stand: 'Chamauto Porto', local: 'Paranhos, Porto', preco: 15750, km: 95000, registo: '11/2024',
      notas: '1.0 ECO-G SL Extreme 7 lugares Bi-Fuel, 101 cv, manual, branco. Morada: Rua Actor Ferreira da Silva 373. 18 meses de garantia do stand. Mesmo motor ECO-G do Duster (gasolina + GPL): testar a passagem para GPL e pedir a inspeção do sistema GPL.'
    },
    {
      id: 'sv-ID8Q11vW', ordem: 67, titulo: 'Jogger SL Extreme+ 7L 2023', pin: '41.532269,-8.761116', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/dacia-jogger-ver-1-0-tce-sl-extremeplus-up-go-7l-ID8Q11vW.html',
      stand: 'Espoauto', local: 'Esposende', preco: 14990, km: 50799, registo: '05/2023',
      notas: '1.0 TCe SL Extreme+ Up&Go 7 lugares, 110 cv, manual, cinzento. Morada: Avenida Comendador Francisco Alves Quintas 523. 18 meses de garantia do stand. Motor TCe 110 só a gasolina, sem problemas crónicos conhecidos. Acrescem 200 € de despesas administrativas (15 190 € no total).'
    },
    {
      id: 'sv-ID8Q1hSZ', ordem: 68, titulo: 'Jogger ECO-G Extreme 7L 2023', pin: '41.441690,-8.138500', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/dacia-jogger-ver-1-0-eco-g-extreme-7l-bi-fuel-ID8Q1hSZ.html',
      stand: 'Volante Sedutor', local: 'Quinchães, Fafe', preco: 14500, km: 107864, registo: '12/2023',
      notas: '1.0 ECO-G Extreme 7 lugares Bi-Fuel, 101 cv, manual, branco. Morada: Rua de Cavadas 37. 18 meses de garantia do stand. Mesmo motor ECO-G do Duster (gasolina + GPL): testar a passagem para GPL e pedir a inspeção do sistema GPL. O stand diz que o preço já inclui despesas e transferência. Mais de 100 000 km: pedir histórico de revisões.'
    },
    {
      id: 'sv-ID8Q1a8Q', ordem: 69, titulo: 'Jogger Extreme 7L 2022', pin: '41.441690,-8.138500', rota: false,
      url: 'https://www.standvirtual.com/carros/anuncio/dacia-jogger-ver-tce-110-7l-extreme-ID8Q1a8Q.html',
      stand: 'Volante Sedutor', local: 'Quinchães, Fafe', preco: 14450, km: 57695, registo: '08/2022',
      notas: 'TCe 110 Extreme 7 lugares, 110 cv, manual, branco. Morada: Rua de Cavadas 37. 18 meses de garantia do stand. Motor TCe 110 só a gasolina, sem problemas crónicos conhecidos. O stand diz que o preço já inclui despesas e transferência.'
    }
  ]
};
