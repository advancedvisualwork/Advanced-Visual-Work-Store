/*
 * Cestra: loja virtual de demonstração (fictícia, criada pela Advanced Visual Work).
 * JavaScript puro, scripts clássicos, sem rede. Dinheiro sempre em centavos inteiros.
 * Texto vindo da URL, da busca ou do formulário entra por textContent ou por createTextNode.
 */
(function () {
  'use strict';

  var APP = document.getElementById('app');
  var DADOS = window.CESTRA_DADOS;

  if (!APP) {
    return;
  }

  if (!DADOS) {
    APP.textContent = 'Não foi possível carregar os dados da loja.';
    return;
  }

  var FRETE = 1990;
  var FRETE_GRATIS = 19900;
  var PIX_PERCENTUAL = 5;
  var MAX_QTD = 10;
  var CHAVE_CARRINHO = 'cestra.carrinho.v1';
  var CHAVE_PEDIDOS = 'cestra.pedidos.v1';
  var SUFIXO_TITULO = ' | Cestra';

  var moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  var dataFmt = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });

  var produtosPorId = {};
  DADOS.produtos.forEach(function (p) { produtosPorId[p.id] = p; });
  var categoriasPorId = {};
  DADOS.categorias.forEach(function (c) { categoriasPorId[c.id] = c; });
  var lojasPorId = {};
  DADOS.lojas.forEach(function (l) { lojasPorId[l.id] = l; });

  var ORDENS = {
    relevancia: 'Relevância',
    menor: 'Menor preço',
    maior: 'Maior preço'
  };
  var FAIXAS = {
    '1': { rotulo: 'Até R$ 50', min: 0, max: 5000 },
    '2': { rotulo: 'De R$ 50 a R$ 200', min: 5001, max: 20000 },
    '3': { rotulo: 'De R$ 200 a R$ 1.000', min: 20001, max: 100000 },
    '4': { rotulo: 'Acima de R$ 1.000', min: 100001, max: Infinity }
  };

  // ---------- Utilitários ----------

  function temChave(objeto, chave) {
    return typeof chave === 'string' && Object.prototype.hasOwnProperty.call(objeto, chave);
  }

  function produtoPorId(id) {
    return temChave(produtosPorId, id) ? produtosPorId[id] : null;
  }

  function fmt(centavos) {
    return moeda.format(centavos / 100);
  }

  function norm(texto) {
    return String(texto)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function nomeLoja(p) { return lojasPorId[p.loja].nome; }
  function nomeCategoria(p) { return categoriasPorId[p.cat].nome; }
  function temOferta(p) { return p.anterior !== null && p.anterior > p.preco; }
  function percentualDesconto(p) { return temOferta(p) ? Math.round((1 - p.preco / p.anterior) * 100) : 0; }
  function descontoPix(centavos) { return Math.round(centavos * PIX_PERCENTUAL / 100); }
  function precoPix(centavos) { return centavos - descontoPix(centavos); }
  function parcela(centavos, n) { return Math.ceil(centavos / n); }
  function plural(n, um, varios) { return n + ' ' + (n === 1 ? um : varios); }

  function svgLinha(conteudo) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" focusable="false">' + conteudo + '</svg>';
  }

  // Cria elemento. Atributos: class, text (textContent), svg (só SVG fixo de dados.js e ícones), on<evento>.
  function h(tag, atributos, filhos) {
    var no = document.createElement(tag);
    if (atributos) {
      Object.keys(atributos).forEach(function (chave) {
        var valor = atributos[chave];
        if (valor === null || valor === undefined || valor === false) { return; }
        if (chave === 'class') { no.className = valor; }
        else if (chave === 'text') { no.textContent = String(valor); }
        else if (chave === 'svg') { no.innerHTML = valor; }
        else if (chave.indexOf('on') === 0) { no.addEventListener(chave.slice(2), valor); }
        else if (valor === true) { no.setAttribute(chave, ''); }
        else { no.setAttribute(chave, String(valor)); }
      });
    }
    (filhos || []).forEach(function (f) {
      if (f === null || f === undefined || f === false) { return; }
      no.appendChild(typeof f === 'string' || typeof f === 'number' ? document.createTextNode(String(f)) : f);
    });
    return no;
  }

  var ICONES = {
    caminhao: '<path d="M3 6h11v9H3zM14 10h4l3 3v2h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    ranking: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pix: '<path d="M12 3l9 9-9 9-9-9z"/><path d="M12 8l4 4-4 4-4-4z"/>',
    pedidos: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'
  };

  function icone(nome) {
    return h('span', { class: 'icone-circ', 'aria-hidden': 'true', svg: svgLinha(ICONES[nome]) });
  }

  function setaSvg(direcao) {
    var caminho = direcao === 'esq' ? '<path d="M15 6l-6 6 6 6"/>' : '<path d="M9 6l6 6-6 6"/>';
    return svgLinha(caminho);
  }

  // ---------- Estado: carrinho, pedidos ----------

  function lerLista(chave) {
    try {
      var bruto = window.localStorage.getItem(chave);
      if (!bruto) { return []; }
      var lista = JSON.parse(bruto);
      return Array.isArray(lista) ? lista : [];
    } catch (erro) {
      return [];
    }
  }

  function gravarLista(chave, lista) {
    try {
      window.localStorage.setItem(chave, JSON.stringify(lista));
    } catch (erro) {
      // Sem armazenamento disponível: a demonstração segue só na memória desta aba.
    }
  }

  function encontrarItem(lista, id, variacao) {
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].id === id && lista[i].variacao === variacao) { return lista[i]; }
    }
    return null;
  }

  function carregarCarrinho() {
    var limpo = [];
    lerLista(CHAVE_CARRINHO).forEach(function (it) {
      if (!it || typeof it !== 'object') { return; }
      var p = produtoPorId(it.id);
      if (!p) { return; }
      var qtd = Math.floor(Number(it.qtd));
      if (!(qtd >= 1)) { return; }
      var variacao = null;
      if (p.variacao) {
        variacao = p.variacao.opcoes.indexOf(String(it.variacao)) !== -1 ? String(it.variacao) : p.variacao.opcoes[0];
      }
      var existente = encontrarItem(limpo, p.id, variacao);
      if (existente) {
        existente.qtd = Math.min(MAX_QTD, existente.qtd + qtd);
      } else {
        limpo.push({ id: p.id, variacao: variacao, qtd: Math.min(MAX_QTD, qtd) });
      }
    });
    return limpo;
  }

  function carregarPedidos() {
    return lerLista(CHAVE_PEDIDOS).filter(function (p) {
      return p && typeof p === 'object' && Number.isInteger(p.numero) && Array.isArray(p.itens) && Number.isInteger(p.total);
    });
  }

  var carrinho = carregarCarrinho();
  var pedidos = carregarPedidos();
  var desfazer = null;   // { item, index, nome } do último item removido
  var slideAtual = 0;
  var bannerRef = null;  // { slides: [], pontos: [] } da página inicial

  function quantidadeTotal() {
    return carrinho.reduce(function (soma, it) { return soma + it.qtd; }, 0);
  }

  function salvarCarrinho() {
    gravarLista(CHAVE_CARRINHO, carrinho);
    atualizarContador();
  }

  function atualizarContador() {
    var n = quantidadeTotal();
    document.getElementById('contador').textContent = String(n);
    document.getElementById('link-carrinho').setAttribute('aria-label', 'Carrinho, ' + plural(n, 'item', 'itens'));
  }

  function adicionarItem(id, variacao, qtd) {
    var existente = encontrarItem(carrinho, id, variacao);
    if (existente) {
      existente.qtd = Math.min(MAX_QTD, existente.qtd + qtd);
    } else {
      carrinho.push({ id: id, variacao: variacao, qtd: Math.min(MAX_QTD, qtd) });
    }
    desfazer = null;
    salvarCarrinho();
  }

  function resumoCarrinho() {
    var ordem = [];
    var grupos = {};
    carrinho.forEach(function (it) {
      var p = produtoPorId(it.id);
      if (!grupos[p.loja]) {
        grupos[p.loja] = { loja: p.loja, nome: nomeLoja(p), itens: [], subtotal: 0 };
        ordem.push(p.loja);
      }
      grupos[p.loja].itens.push(it);
      grupos[p.loja].subtotal += p.preco * it.qtd;
    });
    var lista = ordem.map(function (id) {
      var g = grupos[id];
      g.frete = g.subtotal >= FRETE_GRATIS ? 0 : FRETE;
      return g;
    });
    var subtotal = 0;
    var frete = 0;
    lista.forEach(function (g) {
      subtotal += g.subtotal;
      frete += g.frete;
    });
    var desconto = descontoPix(subtotal);
    return {
      grupos: lista,
      quantidade: quantidadeTotal(),
      subtotal: subtotal,
      frete: frete,
      total: subtotal + frete,
      desconto: desconto,
      totalPix: subtotal - desconto + frete
    };
  }

  function proximoNumeroPedido() {
    return pedidos.reduce(function (maior, p) { return Math.max(maior, p.numero); }, 1000) + 1;
  }

  // ---------- Rotas ----------

  function decodificar(trecho) {
    try {
      return decodeURIComponent(trecho);
    } catch (erro) {
      return trecho;
    }
  }

  function lerRota() {
    var bruto = window.location.hash.replace(/^#/, '');
    var partes = bruto.split('?');
    var caminho = partes[0].replace(/^\/+/, '').replace(/\/+$/, '');
    var params = new URLSearchParams(partes.slice(1).join('?'));
    var seg = caminho === '' ? [] : caminho.split('/').map(decodificar);

    if (seg.length === 0) { return { nome: 'inicio', params: params }; }
    if (seg.length === 1 && seg[0] === 'busca') { return { nome: 'busca', params: params }; }
    if (seg.length === 2 && seg[0] === 'produto') { return { nome: 'produto', id: seg[1], params: params }; }
    if (seg.length === 1 && seg[0] === 'carrinho') { return { nome: 'carrinho', params: params }; }
    if (seg.length === 1 && seg[0] === 'finalizar') { return { nome: 'finalizar', params: params }; }
    if (seg.length === 2 && seg[0] === 'pedido') { return { nome: 'pedido', numero: seg[1], params: params }; }
    if (seg.length === 1 && seg[0] === 'compras') { return { nome: 'compras', params: params }; }
    return { nome: 'nao-encontrado', params: params };
  }

  function ir(hash) {
    if (window.location.hash === hash) {
      renderizar();
    } else {
      window.location.hash = hash;
    }
  }

  // ---------- Renderização ----------

  var TELAS = {};

  // opcoes.manterPosicao: não rola ao topo nem muda o foco (usado em ações dentro da mesma tela).
  // opcoes.foco: seletor do elemento que recebe o foco depois de desenhar.
  function renderizar(opcoes) {
    opcoes = opcoes || {};
    var rota = lerRota();
    if (rota.nome !== 'carrinho') { desfazer = null; }
    var tela = TELAS[rota.nome](rota);

    APP.textContent = '';
    if (rota.nome !== 'inicio') { tela.conteudo.className = 'container tela'; }
    var tituloTela = tela.conteudo.querySelector('h1');
    if (tituloTela) { tituloTela.tabIndex = -1; }
    APP.appendChild(tela.conteudo);
    document.title = tela.titulo;
    document.getElementById('busca-topo').value = rota.nome === 'busca' ? (rota.params.get('q') || '') : '';

    if (opcoes.manterPosicao) {
      var alvo = opcoes.foco ? APP.querySelector(opcoes.foco) : null;
      if (alvo) { alvo.focus({ preventScroll: true }); return; }
      var titulo = APP.querySelector('h1');
      (titulo || APP).focus({ preventScroll: true });
      return;
    }

    fecharMenu(false);
    window.scrollTo(0, 0);
    var h1 = APP.querySelector('h1');
    (h1 || APP).focus({ preventScroll: true });
  }

  // ---------- Menu de categorias ----------

  var botaoCat = document.getElementById('cat-botao');
  var menuCat = document.getElementById('cat-menu');

  function abrirMenu() {
    menuCat.hidden = false;
    botaoCat.setAttribute('aria-expanded', 'true');
  }

  function fecharMenu(devolverFoco) {
    if (menuCat.hidden) { return; }
    menuCat.hidden = true;
    botaoCat.setAttribute('aria-expanded', 'false');
    if (devolverFoco) { botaoCat.focus(); }
  }

  function montarMenuCategorias() {
    DADOS.categorias.forEach(function (c) {
      menuCat.appendChild(h('li', {}, [
        h('a', { href: '#/busca?cat=' + c.id }, [
          h('span', { 'aria-hidden': 'true', svg: svgLinha(c.icone) }),
          h('span', { text: c.nome })
        ])
      ]));
    });
  }

  botaoCat.addEventListener('click', function () {
    if (menuCat.hidden) { abrirMenu(); } else { fecharMenu(false); }
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && !menuCat.hidden) {
      fecharMenu(true);
    }
  });

  document.addEventListener('click', function (ev) {
    if (!document.getElementById('cat').contains(ev.target)) { fecharMenu(false); }
  });

  document.getElementById('cat').addEventListener('focusout', function (ev) {
    if (!ev.relatedTarget || !document.getElementById('cat').contains(ev.relatedTarget)) {
      fecharMenu(false);
    }
  });

  // ---------- Cabeçalho ----------

  document.getElementById('form-busca-topo').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var q = document.getElementById('busca-topo').value.trim();
    ir('#/busca' + (q ? '?q=' + encodeURIComponent(q) : ''));
  });

  document.querySelector('.pular').addEventListener('click', function (ev) {
    ev.preventDefault();
    var h1 = APP.querySelector('h1');
    (h1 || APP).focus();
  });

  window.addEventListener('hashchange', function () { renderizar(); });

  // ---------- Página inicial ----------

  function arte(conteudo) {
    return '<svg viewBox="0 0 300 240" focusable="false">' + conteudo + '</svg>';
  }

  var SLIDES = [
    {
      rotulo: 'Oferta do dia',
      titulo: 'Ofertas do dia com até 40% OFF',
      texto: 'Descontos em eletrônicos, casa, moda e muito mais — só hoje.',
      botao: 'Ver ofertas',
      destino: '#/busca?oferta=1',
      arte: arte(
        '<circle cx="150" cy="120" r="104" fill="#2563d4"/>' +
        '<circle cx="150" cy="120" r="88" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="8 8"/>' +
        '<path d="M58 84l92-24 46 50-88 40z" fill="#ffffff"/>' +
        '<circle cx="92" cy="98" r="7" fill="#2563d4"/>' +
        '<path d="M110 110l40-14" stroke="#2563d4" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M170 146l68-14 16 40-66 16z" fill="#e8effd"/>' +
        '<circle cx="222" cy="162" r="7" fill="#1b55b8"/>' +
        '<circle cx="36" cy="54" r="8" fill="#ffffff"/><circle cx="264" cy="38" r="6" fill="#ffffff"/><circle cx="26" cy="176" r="5" fill="#ffffff"/>')
    },
    {
      rotulo: 'Frete grátis',
      titulo: 'Frete grátis em cada loja',
      texto: 'Compre R$ 199 ou mais numa mesma loja e o frete daquela loja sai de graça.',
      botao: 'Ver produtos com frete grátis',
      destino: '#/busca?frete=1',
      arte: arte(
        '<circle cx="150" cy="120" r="104" fill="#2563d4"/>' +
        '<rect x="72" y="84" width="112" height="76" rx="8" fill="#ffffff"/>' +
        '<path d="M184 108h34l30 32v20h-64z" fill="#e8effd"/>' +
        '<path d="M90 110h70M90 128h50" stroke="#2563d4" stroke-width="7" stroke-linecap="round"/>' +
        '<circle cx="104" cy="170" r="16" fill="#1b55b8" stroke="#ffffff" stroke-width="5"/>' +
        '<circle cx="212" cy="170" r="16" fill="#1b55b8" stroke="#ffffff" stroke-width="5"/>' +
        '<circle cx="40" cy="60" r="7" fill="#ffffff"/><circle cx="262" cy="50" r="6" fill="#ffffff"/>')
    },
    {
      rotulo: 'Pague com Pix',
      titulo: '5% de desconto no Pix',
      texto: 'O desconto aparece no produto, no carrinho e na finalização da compra.',
      botao: 'Ver produtos',
      destino: '#/busca',
      arte: arte(
        '<circle cx="150" cy="120" r="104" fill="#2563d4"/>' +
        '<path d="M150 46l74 74-74 74-74-74z" fill="#ffffff"/>' +
        '<path d="M150 88l32 32-32 32-32-32z" fill="#2563d4"/>' +
        '<circle cx="150" cy="120" r="7" fill="#f2b33d"/>' +
        '<circle cx="46" cy="60" r="7" fill="#ffffff"/><circle cx="258" cy="180" r="8" fill="#ffffff"/>')
    }
  ];

  function mostrarSlide(i) {
    if (!bannerRef) { return; }
    var total = bannerRef.slides.length;
    slideAtual = ((i % total) + total) % total;
    bannerRef.slides.forEach(function (el, k) { el.hidden = k !== slideAtual; });
    bannerRef.pontos.forEach(function (el, k) {
      if (k === slideAtual) { el.setAttribute('aria-current', 'true'); }
      else { el.removeAttribute('aria-current'); }
    });
  }

  function faixaBanner() {
    var slides = SLIDES.map(function (s, i) {
      return h('section', {
        class: 'slide',
        'aria-roledescription': 'slide',
        'aria-label': (i + 1) + ' de ' + SLIDES.length + ': ' + s.rotulo
      }, [
        h('div', {}, [
          h('p', { class: 'eyebrow', text: s.rotulo }),
          h('h2', { text: s.titulo }),
          h('p', { class: 'texto', text: s.texto }),
          h('a', { class: 'btn btn-claro', href: s.destino, text: s.botao })
        ]),
        h('div', { class: 'arte', 'aria-hidden': 'true', svg: s.arte })
      ]);
    });
    var pontos = SLIDES.map(function (s, i) {
      return h('button', {
        type: 'button',
        class: 'ponto',
        'aria-label': 'Mostrar destaque ' + (i + 1),
        onclick: function () { mostrarSlide(i); }
      });
    });
    var controles = h('div', { class: 'banner-controles' }, [
      h('button', { type: 'button', class: 'seta', 'aria-label': 'Destaque anterior', svg: setaSvg('esq'), onclick: function () { mostrarSlide(slideAtual - 1); } }),
      h('div', { class: 'pontos' }, pontos),
      h('button', { type: 'button', class: 'seta', 'aria-label': 'Próximo destaque', svg: setaSvg('dir'), onclick: function () { mostrarSlide(slideAtual + 1); } })
    ]);
    bannerRef = { slides: slides, pontos: pontos };
    mostrarSlide(slideAtual);
    return h('div', {
      class: 'banner',
      role: 'region',
      'aria-roledescription': 'carrossel',
      'aria-label': 'Destaques'
    }, slides.concat([controles]));
  }

  function atalhos() {
    var itens = [
      { icone: 'caminhao', titulo: 'Frete grátis', texto: 'A partir de R$ 199 em cada loja.', link: 'Ver produtos ›', destino: '#/busca?frete=1' },
      { icone: 'ranking', titulo: 'Mais vendidos', texto: 'Uma seleção dos produtos mais procurados.', link: 'Ver ranking ›', destino: '#/busca?vendidos=1' },
      { icone: 'relogio', titulo: 'Ofertas do dia', texto: 'Descontos que acabam hoje.', link: 'Ver ofertas ›', destino: '#/busca?oferta=1' },
      { icone: 'pix', titulo: 'Pague com Pix', texto: '5% de desconto na hora.', link: 'Ver produtos ›', destino: '#/busca' },
      { icone: 'pedidos', titulo: 'Minhas compras', texto: 'Acompanhe seus pedidos.', link: 'Ver pedidos ›', destino: '#/compras' }
    ];
    return h('nav', { class: 'atalhos', 'aria-label': 'Atalhos' }, itens.map(function (i) {
      return h('a', { class: 'atalho', href: i.destino }, [
        icone(i.icone),
        h('strong', { text: i.titulo }),
        h('span', { class: 'texto', text: i.texto }),
        h('span', { class: 'ver', text: i.link })
      ]);
    }));
  }

  function secaoCategorias() {
    return h('section', { class: 'secao', 'aria-labelledby': 'titulo-categorias' }, [
      h('div', { class: 'secao-topo' }, [
        h('h2', { id: 'titulo-categorias', text: 'Categorias' }),
        h('a', { class: 'link-ver', href: '#/busca', text: 'Ver todas ›' })
      ]),
      h('ul', { class: 'cats' }, DADOS.categorias.map(function (c) {
        return h('li', {}, [
          h('a', { class: 'cat-item', href: '#/busca?cat=' + c.id }, [
            h('span', { class: 'cat-circ', 'aria-hidden': 'true', svg: svgLinha(c.icone) }),
            h('span', { text: c.nome })
          ])
        ]);
      }))
    ]);
  }

  // ---------- Cartões e grades de produto ----------

  function cartaoProduto(p) {
    var pct = percentualDesconto(p);
    return h('article', { class: 'produto-card card' }, [
      h('div', { class: 'produto-imagem', 'aria-hidden': 'true', svg: p.ilustracao }),
      h('div', { class: 'produto-corpo' }, [
        h('h3', { class: 'produto-nome' }, [h('a', { href: '#/produto/' + p.id, text: p.nome })]),
        h('p', { class: 'loja-nome', text: 'Vendido por ' + nomeLoja(p) }),
        h('p', { class: 'preco-linha' }, [
          temOferta(p) ? h('s', { class: 'preco-antigo', text: fmt(p.anterior) }) : null,
          temOferta(p) ? h('span', { class: 'etiqueta', text: '-' + pct + '%' }) : null
        ]),
        h('p', { class: 'preco', text: fmt(p.preco) }),
        h('p', { class: 'pix', text: 'No Pix: ' + fmt(precoPix(p.preco)) })
      ])
    ]);
  }

  function gradeProdutos(lista) {
    return h('ul', { class: 'grade' }, lista.map(function (p) {
      return h('li', {}, [cartaoProduto(p)]);
    }));
  }

  function secaoProdutos(id, titulo, destino, lista) {
    return h('section', { class: 'secao', 'aria-labelledby': id }, [
      h('div', { class: 'secao-topo' }, [
        h('h2', { id: id, text: titulo }),
        h('a', { class: 'link-ver', href: destino, text: 'Ver todas ›' })
      ]),
      lista.length ? gradeProdutos(lista) : h('p', { text: 'Nenhum produto nesta seleção por enquanto.' })
    ]);
  }

  function telaInicio() {
    var ofertas = DADOS.produtos.filter(temOferta).slice(0, 4);
    var vendidos = DADOS.produtos.filter(function (p) { return p.maisVendido; }).slice(0, 4);
    var conteudo = h('div', {}, [
      h('h1', { class: 'sr-only', text: 'Cestra, loja virtual de demonstração' }),
      h('div', { class: 'faixa-azul' }, [h('div', { class: 'container' }, [faixaBanner()])]),
      h('div', { class: 'container' }, [
        atalhos(),
        secaoCategorias(),
        secaoProdutos('titulo-ofertas', 'Ofertas do dia', '#/busca?oferta=1', ofertas),
        secaoProdutos('titulo-vendidos', 'Mais vendidos', '#/busca?vendidos=1', vendidos)
      ])
    ]);
    return { titulo: 'Cestra | Loja virtual de demonstração', conteudo: conteudo };
  }

  // ---------- Busca e filtros ----------

  function filtrosDaRota(params) {
    var cat = params.get('cat') || '';
    var faixa = params.get('faixa') || '';
    var ordem = params.get('ordem') || 'relevancia';
    return {
      q: (params.get('q') || '').trim(),
      cat: temChave(categoriasPorId, cat) ? cat : '',
      faixa: temChave(FAIXAS, faixa) ? faixa : '',
      ordem: temChave(ORDENS, ordem) ? ordem : 'relevancia',
      oferta: params.get('oferta') === '1',
      frete: params.get('frete') === '1',
      vendidos: params.get('vendidos') === '1'
    };
  }

  function faixaAceita(preco, faixa) {
    var f = FAIXAS[faixa];
    return preco >= f.min && preco <= f.max;
  }

  function buscar(f) {
    var termos = norm(f.q).split(/\s+/).filter(Boolean);
    var itens = [];
    DADOS.produtos.forEach(function (p, i) {
      if (f.cat && p.cat !== f.cat) { return; }
      if (f.faixa && !faixaAceita(p.preco, f.faixa)) { return; }
      if (f.oferta && !temOferta(p)) { return; }
      if (f.frete && p.preco < FRETE_GRATIS) { return; }
      if (f.vendidos && !p.maisVendido) { return; }
      var pontos = 0;
      if (termos.length) {
        var nome = norm(p.nome);
        var outros = norm(nomeCategoria(p) + ' ' + nomeLoja(p));
        var todos = termos.every(function (t) {
          if (nome.indexOf(t) !== -1) { pontos += 3; return true; }
          if (outros.indexOf(t) !== -1) { pontos += 1; return true; }
          return false;
        });
        if (!todos) { return; }
      }
      pontos += (p.maisVendido ? 0.5 : 0) + (temOferta(p) ? 0.25 : 0);
      itens.push({ p: p, i: i, pontos: pontos });
    });
    itens.sort(function (a, b) {
      if (f.ordem === 'menor') { return (a.p.preco - b.p.preco) || (a.i - b.i); }
      if (f.ordem === 'maior') { return (b.p.preco - a.p.preco) || (a.i - b.i); }
      return (b.pontos - a.pontos) || (a.i - b.i);
    });
    return itens.map(function (x) { return x.p; });
  }

  function selectCampo(id, rotulo, opcoes, valor) {
    return h('div', { class: 'campo' }, [
      h('label', { for: id, text: rotulo }),
      h('select', { id: id, name: id }, opcoes.map(function (o) {
        return h('option', { value: o.valor, text: o.texto, selected: o.valor === valor ? true : null });
      }))
    ]);
  }

  function caixaOpcao(nome, texto, marcado) {
    return h('label', { class: 'opcao' }, [
      h('input', { type: 'checkbox', name: nome, checked: marcado ? true : null }),
      h('span', { text: texto })
    ]);
  }

  function enviarFiltros(ev) {
    ev.preventDefault();
    var form = ev.currentTarget;
    var p = new URLSearchParams();
    var q = document.getElementById('filtro-q').value.trim();
    if (q) { p.set('q', q); }
    var cat = document.getElementById('filtro-cat').value;
    if (cat) { p.set('cat', cat); }
    var faixa = document.getElementById('filtro-faixa').value;
    if (faixa) { p.set('faixa', faixa); }
    var ordem = document.getElementById('filtro-ordem').value;
    if (ordem !== 'relevancia') { p.set('ordem', ordem); }
    ['oferta', 'frete', 'vendidos'].forEach(function (nome) {
      if (form.elements.namedItem(nome).checked) { p.set(nome, '1'); }
    });
    ir('#/busca' + (p.toString() ? '?' + p.toString() : ''));
  }

  function formularioFiltros(f) {
    var catOpcoes = [{ valor: '', texto: 'Todas as categorias' }].concat(DADOS.categorias.map(function (c) {
      return { valor: c.id, texto: c.nome };
    }));
    var faixaOpcoes = [{ valor: '', texto: 'Qualquer preço' }].concat(Object.keys(FAIXAS).map(function (k) {
      return { valor: k, texto: FAIXAS[k].rotulo };
    }));
    var ordemOpcoes = Object.keys(ORDENS).map(function (k) {
      return { valor: k, texto: ORDENS[k] };
    });
    // no celular os filtros começam fechados, para os produtos aparecerem primeiro
    return h('details', { class: 'card painel', open: window.matchMedia('(min-width: 900px)').matches }, [
      h('summary', { text: 'Filtrar e ordenar' }),
      h('form', { id: 'form-filtros', onsubmit: enviarFiltros }, [
        h('div', { class: 'campo' }, [
          h('label', { for: 'filtro-q', text: 'Buscar por nome, categoria ou loja' }),
          h('input', { id: 'filtro-q', name: 'q', type: 'search', value: f.q, autocomplete: 'off' })
        ]),
        selectCampo('filtro-cat', 'Categoria', catOpcoes, f.cat),
        selectCampo('filtro-faixa', 'Faixa de preço', faixaOpcoes, f.faixa),
        selectCampo('filtro-ordem', 'Ordenar por', ordemOpcoes, f.ordem),
        h('fieldset', { class: 'opcoes' }, [
          h('legend', { text: 'Mostrar só' }),
          caixaOpcao('oferta', 'Ofertas', f.oferta),
          caixaOpcao('frete', 'Frete grátis (produtos a partir de R$ 199)', f.frete),
          caixaOpcao('vendidos', 'Mais vendidos', f.vendidos)
        ]),
        h('button', { type: 'submit', class: 'btn btn-primario', text: 'Aplicar filtros' }),
        h('a', { class: 'link-ver', href: '#/busca', text: 'Limpar filtros' })
      ])
    ]);
  }

  function estadoVazio() {
    return h('div', { class: 'card vazio' }, [
      h('h2', { text: 'Nenhum produto com esses filtros' }),
      h('p', { text: 'Tente outra palavra, outra categoria ou tire algum filtro.' }),
      h('div', { class: 'vazio-acoes' }, [
        h('a', { class: 'btn btn-primario', href: '#/busca', text: 'Limpar filtros' }),
        h('a', { class: 'btn btn-claro', href: '#/busca?oferta=1', text: 'Ver ofertas do dia' })
      ])
    ]);
  }

  function telaBusca(params) {
    var f = filtrosDaRota(params);
    var resultados = buscar(f);
    var titulo = f.q ? 'Resultados para "' + f.q + '"'
      : f.cat ? categoriasPorId[f.cat].nome
      : f.oferta ? 'Ofertas do dia'
      : f.vendidos ? 'Mais vendidos'
      : 'Todos os produtos';
    var conteudo = h('div', {}, [
      h('h1', { text: titulo }),
      h('div', { class: 'duas-colunas layout-busca' }, [
        formularioFiltros(f),
        h('div', {}, [
          h('h2', { class: 'sr-only', text: 'Produtos encontrados' }),
          h('div', { class: 'barra-resultado' }, [
            h('p', {
              role: 'status',
              text: resultados.length ? plural(resultados.length, 'produto encontrado', 'produtos encontrados') : 'Nenhum produto encontrado'
            })
          ]),
          resultados.length ? gradeProdutos(resultados) : estadoVazio()
        ])
      ])
    ]);
    return { titulo: titulo + SUFIXO_TITULO, conteudo: conteudo };
  }

  // ---------- Produto ----------

  function produtosRelacionados(p) {
    var mesma = DADOS.produtos.filter(function (x) { return x.id !== p.id && x.cat === p.cat; });
    var outros = DADOS.produtos.filter(function (x) { return x.id !== p.id && x.cat !== p.cat; });
    return mesma.concat(outros).slice(0, 4);
  }

  function opcoesQuantidade(selecionada) {
    var lista = [];
    for (var n = 1; n <= MAX_QTD; n++) {
      lista.push(h('option', { value: String(n), text: String(n), selected: n === selecionada ? true : null }));
    }
    return lista;
  }

  function telaProduto(id) {
    var p = produtoPorId(id);
    if (!p) {
      return telaNaoEncontrado('Produto não encontrado', 'Este produto saiu do catálogo ou o endereço está errado.');
    }

    var seletorVariacao = p.variacao ? h('div', { class: 'campo' }, [
      h('label', { for: 'sel-variacao', text: p.variacao.rotulo }),
      h('select', { id: 'sel-variacao', name: 'variacao' }, p.variacao.opcoes.map(function (o) {
        return h('option', { value: o, text: o });
      }))
    ]) : null;

    var mensagem = h('p', { class: 'confirmacao', role: 'status' });

    function escolhas() {
      var sel = document.getElementById('sel-variacao');
      return { variacao: sel ? sel.value : null, qtd: Number(document.getElementById('sel-qtd').value) };
    }

    var comprarAgora = h('button', {
      type: 'button',
      class: 'btn btn-escuro',
      text: 'Comprar agora',
      onclick: function () {
        var e = escolhas();
        adicionarItem(p.id, e.variacao, e.qtd);
        ir('#/finalizar');
      }
    });

    var adicionar = h('button', {
      type: 'button',
      class: 'btn btn-claro',
      text: 'Adicionar ao carrinho',
      onclick: function () {
        var e = escolhas();
        adicionarItem(p.id, e.variacao, e.qtd);
        var detalhe = e.variacao ? ' (' + p.variacao.rotulo.toLowerCase() + ' ' + e.variacao + ')' : '';
        mensagem.textContent = 'Adicionado ao carrinho: ' + e.qtd + ' × ' + p.nome + detalhe +
          '. O carrinho tem ' + plural(quantidadeTotal(), 'item', 'itens') + '.';
      }
    });

    var compra = h('div', { class: 'card compra' }, [
      seletorVariacao,
      h('div', { class: 'compra-linha' }, [
        h('div', { class: 'campo' }, [
          h('label', { for: 'sel-qtd', text: 'Quantidade' }),
          h('select', { id: 'sel-qtd', name: 'quantidade' }, opcoesQuantidade(1))
        ])
      ]),
      h('div', { class: 'compra-botoes' }, [comprarAgora, adicionar]),
      mensagem
    ]);

    var preco = h('div', { class: 'preco-bloco' }, [
      temOferta(p) ? h('p', { class: 'preco-de' }, [
        'De ',
        h('s', { text: fmt(p.anterior) }),
        h('span', { class: 'etiqueta', text: '-' + percentualDesconto(p) + '%' })
      ]) : null,
      h('p', { class: 'preco-grande', text: fmt(p.preco) }),
      h('p', { class: 'pix-linha', text: 'No Pix: ' + fmt(precoPix(p.preco)) + ' (5% de desconto)' }),
      h('p', { class: 'parcelas', text: 'Em até 10x de ' + fmt(parcela(p.preco, 10)) + ' sem juros' })
    ]);

    var conteudo = h('div', {}, [
      h('nav', { class: 'migalhas', 'aria-label': 'Você está em' }, [
        h('ol', {}, [
          h('li', {}, [h('a', { href: '#/', text: 'Início' })]),
          h('li', {}, [h('a', { href: '#/busca?cat=' + p.cat, text: nomeCategoria(p) })]),
          h('li', { 'aria-current': 'page', text: p.nome })
        ])
      ]),
      h('div', { class: 'produto-layout' }, [
        h('div', { class: 'card produto-galeria' }, [
          h('div', {
            class: 'ilustracao',
            role: 'img',
            'aria-label': 'Ilustração de ' + p.nome + ' (imagem ilustrativa)',
            svg: p.ilustracao
          })
        ]),
        h('div', { class: 'produto-info' }, [
          h('h1', { text: p.nome }),
          h('p', { class: 'ajuda', text: 'Vendido por ' + nomeLoja(p) }),
          preco,
          compra
        ])
      ]),
      h('section', { class: 'card bloco', 'aria-labelledby': 'titulo-descricao' }, [
        h('h2', { id: 'titulo-descricao', text: 'Descrição' }),
        h('p', { text: p.descricao })
      ]),
      h('section', { class: 'card bloco', 'aria-labelledby': 'titulo-caracteristicas' }, [
        h('h2', { id: 'titulo-caracteristicas', text: 'Características' }),
        h('ul', { class: 'lista-caracteristicas' }, p.caracteristicas.map(function (c) {
          return h('li', { text: c });
        }))
      ]),
      h('section', { class: 'card bloco', 'aria-labelledby': 'titulo-loja' }, [
        h('h2', { id: 'titulo-loja', text: 'Loja e categoria' }),
        h('dl', { class: 'dados-linha' }, [
          h('dt', { text: 'Loja' }), h('dd', { text: nomeLoja(p) }),
          h('dt', { text: 'Categoria' }), h('dd', { text: nomeCategoria(p) })
        ])
      ]),
      h('section', { class: 'relacionados', 'aria-labelledby': 'titulo-relacionados' }, [
        h('h2', { id: 'titulo-relacionados', text: 'Produtos relacionados' }),
        gradeProdutos(produtosRelacionados(p))
      ])
    ]);
    return { titulo: p.nome + SUFIXO_TITULO, conteudo: conteudo };
  }

  // ---------- Carrinho ----------

  function alterarQuantidade(idx, qtd) {
    if (!carrinho[idx] || !(qtd >= 1)) { return; }
    carrinho[idx].qtd = Math.min(MAX_QTD, qtd);
    desfazer = null;
    salvarCarrinho();
    renderizar({ manterPosicao: true, foco: '[data-foco="qtd-' + idx + '"]' });
  }

  function removerItem(idx) {
    var removido = carrinho.splice(idx, 1)[0];
    if (!removido) { return; }
    desfazer = { item: removido, index: idx, nome: produtoPorId(removido.id).nome };
    salvarCarrinho();
    renderizar({ manterPosicao: true, foco: '.desfazer button' });
  }

  function desfazerRemocao() {
    if (!desfazer) { return; }
    var item = desfazer.item;
    var existente = encontrarItem(carrinho, item.id, item.variacao);
    var alvo = existente;
    if (existente) {
      existente.qtd = Math.min(MAX_QTD, existente.qtd + item.qtd);
    } else {
      alvo = item;
      carrinho.splice(Math.min(desfazer.index, carrinho.length), 0, item);
    }
    var pos = carrinho.indexOf(alvo);
    desfazer = null;
    salvarCarrinho();
    renderizar({ manterPosicao: true, foco: '[data-foco="qtd-' + pos + '"]' });
  }

  function barraDesfazer() {
    return h('div', { class: 'desfazer', role: 'status' }, [
      h('span', { text: 'Item removido: ' + desfazer.nome + '.' }),
      h('button', { type: 'button', class: 'link-botao', text: 'Desfazer', onclick: desfazerRemocao })
    ]);
  }

  function itemCarrinho(it, idx) {
    var p = produtoPorId(it.id);
    return h('li', { class: 'item' }, [
      h('div', { class: 'item-imagem', 'aria-hidden': 'true', svg: p.ilustracao }),
      h('div', { class: 'item-info' }, [
        h('h3', {}, [h('a', { href: '#/produto/' + p.id, text: p.nome })]),
        it.variacao ? h('p', { class: 'item-var', text: p.variacao.rotulo + ': ' + it.variacao }) : null,
        h('p', { class: 'item-unit', text: 'Preço unitário: ' + fmt(p.preco) }),
        h('div', { class: 'item-acoes' }, [
          h('div', { class: 'campo' }, [
            h('label', { for: 'qtd-' + idx, text: 'Quantidade' }),
            h('select', {
              id: 'qtd-' + idx,
              'data-foco': 'qtd-' + idx,
              onchange: function (ev) { alterarQuantidade(idx, Number(ev.target.value)); }
            }, opcoesQuantidade(it.qtd))
          ]),
          h('button', {
            type: 'button',
            class: 'link-botao',
            text: 'Remover',
            'aria-label': 'Remover ' + p.nome,
            onclick: function () { removerItem(idx); }
          })
        ])
      ]),
      h('p', { class: 'item-preco', text: fmt(p.preco * it.qtd) })
    ]);
  }

  function grupoLoja(g) {
    var idLoja = 'loja-' + g.loja;
    return h('section', { class: 'grupo-loja', 'aria-labelledby': idLoja }, [
      h('h2', { id: idLoja, text: 'Vendido por ' + g.nome }),
      h('ul', { class: 'itens' }, g.itens.map(function (it) {
        return itemCarrinho(it, carrinho.indexOf(it));
      })),
      h('div', { class: 'grupo-rodape' }, [
        h('div', { class: 'linha' }, [h('span', { text: 'Subtotal desta loja' }), h('strong', { text: fmt(g.subtotal) })]),
        h('div', { class: 'linha' }, [h('span', { text: 'Frete' }), h('strong', { text: g.frete === 0 ? 'Grátis' : fmt(g.frete) })]),
        g.frete === 0
          ? h('p', { class: 'frete-aviso', text: 'Frete grátis nesta loja.' })
          : h('p', { class: 'frete-aviso', text: 'Faltam ' + fmt(FRETE_GRATIS - g.subtotal) + ' em produtos desta loja para o frete grátis.' })
      ])
    ]);
  }

  function resumoBloco(r) {
    return h('aside', { class: 'card lateral', 'aria-labelledby': 'resumo-titulo' }, [
      h('h2', { id: 'resumo-titulo', text: 'Resumo' }),
      h('dl', { class: 'resumo-dl' }, [
        h('dt', { text: 'Produtos (' + r.quantidade + ')' }), h('dd', { text: fmt(r.subtotal) }),
        h('dt', { text: 'Frete' }), h('dd', { text: r.frete === 0 ? 'Grátis' : fmt(r.frete) }),
        h('dt', { class: 'total-linha', text: 'Total' }), h('dd', { class: 'total-linha', text: fmt(r.total) })
      ]),
      h('p', { class: 'ajuda', text: 'No Pix: ' + fmt(r.totalPix) + ' (5% de desconto nos produtos).' }),
      h('a', { class: 'btn btn-primario', href: '#/finalizar', text: 'Finalizar compra' }),
      h('p', { class: 'ajuda', text: 'Demonstração: nenhuma cobrança é feita.' })
    ]);
  }

  function telaCarrinho() {
    var r = resumoCarrinho();
    var barra = desfazer ? barraDesfazer() : null;
    if (!carrinho.length) {
      return {
        titulo: 'Carrinho' + SUFIXO_TITULO,
        conteudo: h('div', {}, [
          h('h1', { text: 'Carrinho' }),
          barra,
          h('div', { class: 'card vazio' }, [
            h('p', { text: 'Seu carrinho está vazio.' }),
            h('div', { class: 'vazio-acoes' }, [
              h('a', { class: 'btn btn-primario', href: '#/busca?oferta=1', text: 'Ver ofertas do dia' }),
              h('a', { class: 'btn btn-claro', href: '#/busca', text: 'Buscar produtos' })
            ])
          ])
        ])
      };
    }
    var conteudo = h('div', {}, [
      h('h1', { text: 'Carrinho' }),
      h('p', { class: 'ajuda', text: plural(r.quantidade, 'item', 'itens') + ' em ' + plural(r.grupos.length, 'loja', 'lojas') }),
      h('div', { class: 'duas-colunas' }, [
        h('div', {}, [barra].concat(r.grupos.map(grupoLoja))),
        resumoBloco(r)
      ])
    ]);
    return { titulo: 'Carrinho' + SUFIXO_TITULO, conteudo: conteudo };
  }

  // ---------- Finalizar compra ----------

  var PARCELAS = 10;
  var ROTULOS_CAMPO = { nome: 'Nome', cep: 'CEP', endereco: 'Endereço', numero: 'Número', pagamento: 'Forma de pagamento' };

  function campoTexto(id, rotulo, extras, ajuda, largo) {
    var atributos = Object.assign({ id: id, name: id, type: 'text', required: true }, extras);
    atributos['aria-describedby'] = (ajuda ? id + '-ajuda ' : '') + id + '-erro';
    return h('div', { class: largo ? 'campo largo' : 'campo', id: id + '-bloco' }, [
      h('label', { for: id, text: rotulo }),
      h('input', atributos),
      ajuda ? h('p', { id: id + '-ajuda', class: 'ajuda', text: ajuda }) : null,
      h('p', { id: id + '-erro', class: 'msg-erro' })
    ]);
  }

  function radioPagamento(valor, titulo, ajuda) {
    return h('label', { class: 'radio-opcao' }, [
      h('input', { type: 'radio', name: 'pagamento', id: 'pag-' + valor, value: valor, 'aria-describedby': 'pagamento-erro' }),
      h('span', {}, [h('strong', { text: titulo }), h('span', { class: 'ajuda', text: ajuda })])
    ]);
  }

  function atualizarResumoPagamento() {
    var marcado = document.querySelector('input[name="pagamento"]:checked');
    var valor = marcado ? marcado.value : '';
    var r = resumoCarrinho();
    var pix = valor === 'pix';
    document.getElementById('bloco-parcelas').hidden = valor !== 'cartao';
    document.getElementById('linha-desconto').hidden = !pix;
    document.getElementById('valor-desconto').hidden = !pix;
    document.getElementById('valor-desconto').textContent = '− ' + fmt(r.desconto);
    document.getElementById('rotulo-total').textContent = pix ? 'Total no Pix' : 'Total';
    document.getElementById('valor-total').textContent = fmt(pix ? r.totalPix : r.total);
  }

  function definirErro(campo, mensagem) {
    var erro = document.getElementById(campo + '-erro');
    var bloco = document.getElementById(campo + '-bloco');
    erro.textContent = mensagem;
    if (bloco) { bloco.classList.toggle('com-erro', Boolean(mensagem)); }
    var entradas = campo === 'pagamento'
      ? Array.prototype.slice.call(document.querySelectorAll('input[name="pagamento"]'))
      : [document.getElementById(campo)];
    entradas.forEach(function (el) {
      if (mensagem) { el.setAttribute('aria-invalid', 'true'); }
      else { el.removeAttribute('aria-invalid'); }
    });
  }

  function finalizarCompra(ev) {
    ev.preventDefault();
    if (!carrinho.length) { return; } // segundo clique rápido: o pedido já foi criado
    var dados = {
      nome: document.getElementById('nome').value.trim(),
      cep: document.getElementById('cep').value.replace(/\D/g, ''),
      endereco: document.getElementById('endereco').value.trim(),
      numero: document.getElementById('numero').value.trim()
    };
    var marcado = document.querySelector('input[name="pagamento"]:checked');
    var pagamento = marcado ? marcado.value : '';

    var mensagens = {
      nome: dados.nome.length < 3 ? 'Informe o nome de quem recebe, com pelo menos 3 letras.' : '',
      cep: dados.cep.length !== 8 ? 'Informe um CEP com 8 números.' : '',
      endereco: dados.endereco.length < 3 ? 'Informe a rua, avenida ou praça.' : '',
      numero: dados.numero === '' || dados.numero.length > 10 ? 'Informe o número do endereço ou S/N.' : '',
      pagamento: pagamento === '' ? 'Escolha uma forma de pagamento.' : ''
    };
    var ordem = ['nome', 'cep', 'endereco', 'numero', 'pagamento'];
    var comErro = ordem.filter(function (c) { return mensagens[c] !== ''; });
    ordem.forEach(function (c) { definirErro(c, mensagens[c]); });

    var resumo = document.getElementById('resumo-erros');
    if (comErro.length) {
      resumo.textContent = 'Revise os campos marcados: ' + comErro.map(function (c) { return ROTULOS_CAMPO[c]; }).join(', ') + '.';
      resumo.hidden = false;
      var primeiro = comErro[0] === 'pagamento'
        ? document.querySelector('input[name="pagamento"]')
        : document.getElementById(comErro[0]);
      primeiro.focus();
      return;
    }
    resumo.hidden = true;

    // Nome e endereço não são gravados: ficam só nesta tela até o pedido ser confirmado.
    var r = resumoCarrinho();
    var pix = pagamento === 'pix';
    var pedido = {
      numero: proximoNumeroPedido(),
      data: new Date().toISOString(),
      itens: carrinho.map(function (it) {
        var p = produtoPorId(it.id);
        return { id: p.id, nome: p.nome, loja: nomeLoja(p), variacao: it.variacao, qtd: it.qtd, preco: p.preco };
      }),
      subtotal: r.subtotal,
      frete: r.frete,
      desconto: pix ? r.desconto : 0,
      total: pix ? r.totalPix : r.total,
      pagamento: pagamento,
      parcelas: pagamento === 'cartao' ? Number(document.getElementById('parcelas').value) : 1
    };
    pedidos.push(pedido);
    gravarLista(CHAVE_PEDIDOS, pedidos);
    carrinho = [];
    desfazer = null;
    salvarCarrinho();
    ir('#/pedido/' + pedido.numero);
  }

  function telaFinalizar() {
    if (!carrinho.length) {
      return {
        titulo: 'Finalizar compra' + SUFIXO_TITULO,
        conteudo: h('div', {}, [
          h('h1', { text: 'Finalizar compra' }),
          h('div', { class: 'card vazio' }, [
            h('p', { text: 'Seu carrinho está vazio. Escolha produtos antes de finalizar.' }),
            h('div', { class: 'vazio-acoes' }, [h('a', { class: 'btn btn-primario', href: '#/busca', text: 'Buscar produtos' })])
          ])
        ])
      };
    }

    var r = resumoCarrinho();
    var opcoesParcela = [];
    for (var n = 1; n <= PARCELAS; n++) {
      opcoesParcela.push(h('option', { value: String(n), text: n + 'x de ' + fmt(parcela(r.total, n)) + ' sem juros' }));
    }

    var formulario = h('form', { id: 'form-finalizar', novalidate: true, onsubmit: finalizarCompra }, [
      h('div', { class: 'aviso-demo', role: 'note', text: 'Demonstração: nenhuma cobrança é feita e seus dados não saem deste navegador.' }),
      h('div', { id: 'resumo-erros', class: 'resumo-erros', role: 'alert', tabindex: '-1', hidden: true }),
      h('section', { class: 'card form-bloco', 'aria-label': 'Dados da compra' }, [
        h('fieldset', {}, [
          h('legend', { text: 'Endereço de entrega' }),
          h('div', { class: 'grid-campos' }, [
            campoTexto('nome', 'Nome de quem recebe', { autocomplete: 'name', maxlength: 80 }, '', true),
            campoTexto('cep', 'CEP', { autocomplete: 'postal-code', inputmode: 'numeric', maxlength: 9, placeholder: '00000-000' }, 'Demonstração: o CEP não é consultado.', false),
            campoTexto('numero', 'Número', { autocomplete: 'off', maxlength: 10 }, 'Use S/N se não tiver número.', false),
            campoTexto('endereco', 'Rua, avenida ou praça', { autocomplete: 'address-line1', maxlength: 120 }, '', true)
          ])
        ]),
        h('fieldset', { id: 'pagamento-bloco', onchange: atualizarResumoPagamento }, [
          h('legend', { text: 'Forma de pagamento' }),
          radioPagamento('pix', 'Pix', '5% de desconto nos produtos, na hora.'),
          radioPagamento('cartao', 'Cartão de crédito', 'Em até 10x sem juros.'),
          h('div', { id: 'bloco-parcelas', class: 'campo', hidden: true }, [
            h('label', { for: 'parcelas', text: 'Parcelas no cartão' }),
            h('select', { id: 'parcelas', name: 'parcelas' }, opcoesParcela)
          ]),
          radioPagamento('boleto', 'Boleto bancário', 'Simulado: nenhum boleto é gerado.'),
          h('p', { id: 'pagamento-erro', class: 'msg-erro' })
        ])
      ]),
      h('button', { type: 'submit', class: 'btn btn-primario', text: 'Confirmar pedido de demonstração' })
    ]);

    var resumo = h('aside', { class: 'card lateral', 'aria-labelledby': 'resumo-titulo' }, [
      h('h2', { id: 'resumo-titulo', text: 'Resumo do pedido' }),
      h('dl', { class: 'resumo-dl' }, [
        h('dt', { text: 'Produtos (' + r.quantidade + ')' }), h('dd', { text: fmt(r.subtotal) }),
        h('dt', { text: 'Frete' }), h('dd', { text: r.frete === 0 ? 'Grátis' : fmt(r.frete) }),
        h('dt', { id: 'linha-desconto', text: 'Desconto no Pix (5% dos produtos)', hidden: true }),
        h('dd', { id: 'valor-desconto', text: '− ' + fmt(r.desconto), hidden: true }),
        h('dt', { id: 'rotulo-total', class: 'total-linha', text: 'Total' }),
        h('dd', { id: 'valor-total', class: 'total-linha', text: fmt(r.total) })
      ])
    ]);

    var conteudo = h('div', {}, [
      h('h1', { text: 'Finalizar compra' }),
      h('div', { class: 'duas-colunas' }, [formulario, resumo])
    ]);
    return { titulo: 'Finalizar compra' + SUFIXO_TITULO, conteudo: conteudo };
  }

  // ---------- Pedido e minhas compras ----------

  function rotuloPagamento(pedido) {
    if (pedido.pagamento === 'pix') { return 'Pix'; }
    if (pedido.pagamento === 'cartao') { return 'Cartão em ' + (pedido.parcelas || 1) + 'x sem juros'; }
    return 'Boleto bancário (simulado)';
  }

  function linhaPedido(it) {
    var nome = String(it.nome || 'Produto');
    var detalhe = (it.variacao ? ' · ' + it.variacao : '') + (it.loja ? ' · ' + it.loja : '');
    return h('li', {}, [
      h('span', { text: it.qtd + ' × ' + nome + detalhe }),
      h('strong', { text: fmt(it.preco * it.qtd) })
    ]);
  }

  function resumoPedido(pedido) {
    var linhas = [['Produtos', fmt(pedido.subtotal)], ['Frete', pedido.frete === 0 ? 'Grátis' : fmt(pedido.frete)]];
    if (pedido.desconto) { linhas.push(['Desconto no Pix', '− ' + fmt(pedido.desconto)]); }
    linhas.push(['Total', fmt(pedido.total)]);
    var filhos = [];
    linhas.forEach(function (l, i) {
      var ultimo = i === linhas.length - 1;
      filhos.push(h('dt', { class: ultimo ? 'total-linha' : null, text: l[0] }));
      filhos.push(h('dd', { class: ultimo ? 'total-linha' : null, text: l[1] }));
    });
    return h('dl', { class: 'resumo-dl' }, filhos);
  }

  function telaPedido(rota) {
    var numero = Number(rota.numero);
    var pedido = pedidos.filter(function (p) { return p.numero === numero; })[0];
    if (!pedido) {
      return telaNaoEncontrado('Pedido não encontrado', 'Este pedido não está salvo neste navegador.');
    }
    var data = new Date(pedido.data);
    var textoData = isNaN(data.getTime()) ? '' : 'Feito em ' + dataFmt.format(data) + ' · ';
    var conteudo = h('div', {}, [
      h('h1', { text: 'Pedido concluído' }),
      h('div', { class: 'aviso-demo', role: 'note', text: 'Pedido de demonstração. Nenhuma cobrança foi feita.' }),
      h('section', { class: 'card pedido-card', 'aria-labelledby': 'titulo-pedido' }, [
        h('div', { class: 'pedido-linha' }, [
          h('h2', { id: 'titulo-pedido', text: 'Pedido nº ' + pedido.numero }),
          h('span', { class: 'etiqueta-demo', text: 'Pedido de demonstração' })
        ]),
        h('p', { class: 'pedido-numero', text: textoData + 'Pagamento: ' + rotuloPagamento(pedido) }),
        h('h3', { text: 'Itens' }),
        h('ul', { class: 'itens-pedido' }, pedido.itens.map(linhaPedido)),
        resumoPedido(pedido)
      ]),
      h('div', { class: 'vazio-acoes' }, [
        h('a', { class: 'btn btn-claro', href: '#/compras', text: 'Minhas compras' }),
        h('a', { class: 'btn btn-primario', href: '#/busca', text: 'Continuar comprando' })
      ])
    ]);
    return { titulo: 'Pedido nº ' + pedido.numero + SUFIXO_TITULO, conteudo: conteudo };
  }

  function telaCompras() {
    var lista = pedidos.slice().sort(function (a, b) { return b.numero - a.numero; });
    var conteudo;
    if (!lista.length) {
      conteudo = h('div', {}, [
        h('h1', { text: 'Minhas compras' }),
        h('div', { class: 'card vazio' }, [
          h('p', { text: 'Você ainda não fez pedidos de demonstração neste navegador.' }),
          h('div', { class: 'vazio-acoes' }, [h('a', { class: 'btn btn-primario', href: '#/busca?oferta=1', text: 'Ver ofertas do dia' })])
        ])
      ]);
    } else {
      conteudo = h('div', {}, [
        h('h1', { text: 'Minhas compras' }),
        h('p', { class: 'ajuda', text: 'Pedidos feitos neste navegador. Esta loja é uma demonstração: nenhuma compra foi cobrada.' }),
        h('ul', { class: 'lista-pedidos' }, lista.map(function (p) {
          var data = new Date(p.data);
          var qtd = p.itens.reduce(function (soma, it) { return soma + (Number(it.qtd) || 0); }, 0);
          var textoData = isNaN(data.getTime()) ? '' : dataFmt.format(data) + ' · ';
          return h('li', {}, [
            h('article', { class: 'card pedido-card', 'aria-labelledby': 'pedido-' + p.numero }, [
              h('div', { class: 'pedido-linha' }, [
                h('h2', { id: 'pedido-' + p.numero, text: 'Pedido nº ' + p.numero }),
                h('span', { class: 'etiqueta-demo', text: 'Pedido de demonstração' })
              ]),
              h('p', { class: 'pedido-numero', text: textoData + plural(qtd, 'item', 'itens') + ' · Total ' + fmt(p.total) }),
              h('a', { class: 'link-ver', href: '#/pedido/' + p.numero, text: 'Ver detalhes do pedido ›' })
            ])
          ]);
        }))
      ]);
    }
    return { titulo: 'Minhas compras' + SUFIXO_TITULO, conteudo: conteudo };
  }

  // ---------- Não encontrado ----------

  function telaNaoEncontrado(titulo, texto) {
    return {
      titulo: titulo + SUFIXO_TITULO,
      conteudo: h('div', {}, [
        h('h1', { text: titulo }),
        h('div', { class: 'card vazio' }, [
          h('p', { text: texto }),
          h('div', { class: 'vazio-acoes' }, [
            h('a', { class: 'btn btn-primario', href: '#/', text: 'Ir para o início' }),
            h('a', { class: 'btn btn-claro', href: '#/busca', text: 'Buscar produtos' })
          ])
        ])
      ])
    };
  }

  // ---------- Mapa de telas e inicialização ----------

  TELAS = {
    'inicio': function () { return telaInicio(); },
    'busca': function (rota) { return telaBusca(rota.params); },
    'produto': function (rota) { return telaProduto(rota.id); },
    'carrinho': function () { return telaCarrinho(); },
    'finalizar': function () { return telaFinalizar(); },
    'pedido': function (rota) { return telaPedido(rota); },
    'compras': function () { return telaCompras(); },
    'nao-encontrado': function () { return telaNaoEncontrado('Página não encontrada', 'O endereço não existe ou foi trocado.'); }
  };

  montarMenuCategorias();
  atualizarContador();
  renderizar();
})();
