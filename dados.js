/*
 * Dados da loja de demonstração Cestra.
 * Loja fictícia criada pela Advanced Visual Work. Produtos, preços e lojas são exemplos.
 * Dinheiro em centavos (inteiros). Ilustrações: SVG próprio, viewBox 0 0 200 200.
 */
(function () {
  'use strict';

  function ilustracao(conteudo) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" focusable="false">' +
      '<rect width="200" height="200" fill="#e8effd"/>' + conteudo + '</svg>';
  }

  var categorias = [
    { id: 'eletronicos', nome: 'Eletrônicos', icone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>' },
    { id: 'informatica', nome: 'Informática', icone: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>' },
    { id: 'casa', nome: 'Casa e Decoração', icone: '<path d="M6 10V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3"/><path d="M4 12a2 2 0 0 1 4 0v2h8v-2a2 2 0 0 1 4 0v5H4z"/>' },
    { id: 'eletrodomesticos', nome: 'Eletrodomésticos', icone: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M7 6h2"/>' },
    { id: 'moda', nome: 'Moda', icone: '<path d="M8 3 4 5l-2 4 3 1 1-1v12h12V9l1 1 3-1-2-4-4-2a4 4 0 0 1-8 0z"/>' },
    { id: 'esporte', nome: 'Esporte e Lazer', icone: '<circle cx="12" cy="12" r="9"/><path d="M12 3v6l5 3M3.5 9.5 9 12l-1 6M20.5 9.5 15 12l1 6"/>' },
    { id: 'beleza', nome: 'Beleza e Saúde', icone: '<rect x="9" y="2" width="6" height="4" rx="1"/><path d="M8 6h8v14a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z"/>' },
    { id: 'brinquedos', nome: 'Brinquedos', icone: '<circle cx="8" cy="7" r="2.5"/><circle cx="16" cy="7" r="2.5"/><circle cx="12" cy="13" r="6"/><circle cx="10" cy="12.5" r=".6"/><circle cx="14" cy="12.5" r=".6"/>' }
  ];

  var lojas = [
    { id: 'l1', nome: 'Vitrine Norte' },
    { id: 'l2', nome: 'Casa Ipê' },
    { id: 'l3', nome: 'Bazar Horizonte' },
    { id: 'l4', nome: 'Atelier Marina' },
    { id: 'l5', nome: 'Ponto Central Tech' },
    { id: 'l6', nome: 'Armazém Serra Azul' }
  ];

  var produtos = [
    {
      id: 'p01', nome: 'Smartphone 128 GB tela 6,5 polegadas', cat: 'eletronicos', loja: 'l5',
      preco: 189900, anterior: 219900, maisVendido: true,
      variacao: { rotulo: 'Cor', opcoes: ['Preto', 'Azul', 'Prata'] },
      descricao: 'Tela de 6,5 polegadas, câmera tripla e 128 GB de armazenamento.',
      caracteristicas: ['Armazenamento: 128 GB', 'Tela: 6,5 polegadas', 'Memória RAM: 6 GB', 'Conexão: 5G'],
      ilustracao: ilustracao(
        '<rect x="64" y="22" width="72" height="156" rx="12" fill="#1b55b8"/>' +
        '<rect x="70" y="34" width="60" height="128" rx="4" fill="#fff"/>' +
        '<rect x="88" y="27" width="24" height="3" rx="1.5" fill="#9dbcf5"/>' +
        '<rect x="78" y="46" width="44" height="30" rx="4" fill="#2563d4"/>' +
        '<circle cx="100" cy="150" r="6" fill="#f2b33d"/>' +
        '<rect x="78" y="88" width="44" height="6" rx="3" fill="#9dbcf5"/>' +
        '<rect x="78" y="100" width="30" height="6" rx="3" fill="#9dbcf5"/>')
    },
    {
      id: 'p02', nome: 'Fone de ouvido sem fio', cat: 'eletronicos', loja: 'l1',
      preco: 24990, anterior: 29990, maisVendido: false,
      variacao: { rotulo: 'Cor', opcoes: ['Preto', 'Branco'] },
      descricao: 'Fone com conexão Bluetooth e estojo de carregamento.',
      caracteristicas: ['Conexão: Bluetooth', 'Estojo de carregamento incluso', 'Microfone integrado'],
      ilustracao: ilustracao(
        '<path d="M48 118V96a52 52 0 0 1 104 0v22" fill="none" stroke="#1b55b8" stroke-width="12" stroke-linecap="round"/>' +
        '<rect x="36" y="104" width="30" height="48" rx="12" fill="#2563d4"/>' +
        '<rect x="134" y="104" width="30" height="48" rx="12" fill="#2563d4"/>' +
        '<circle cx="151" cy="128" r="6" fill="#f2b33d"/>')
    },
    {
      id: 'p03', nome: 'Smart TV 43 polegadas Full HD', cat: 'eletronicos', loja: 'l1',
      preco: 179900, anterior: null, maisVendido: false,
      variacao: null,
      descricao: 'Tela Full HD com aplicativos de streaming e três entradas HDMI.',
      caracteristicas: ['Tamanho da tela: 43 polegadas', 'Resolução: Full HD', 'Entradas HDMI: 3'],
      ilustracao: ilustracao(
        '<rect x="24" y="36" width="152" height="94" rx="8" fill="#1b55b8"/>' +
        '<rect x="32" y="44" width="136" height="78" rx="4" fill="#fff"/>' +
        '<path d="M92 66v42l32-21z" fill="#2563d4"/>' +
        '<rect x="90" y="130" width="20" height="14" fill="#1b55b8"/>' +
        '<rect x="62" y="144" width="76" height="8" rx="4" fill="#1b55b8"/>')
    },
    {
      id: 'p04', nome: 'Caixa de som portátil à prova de respingos', cat: 'eletronicos', loja: 'l3',
      preco: 15990, anterior: null, maisVendido: false,
      variacao: null,
      descricao: 'Som portátil resistente a respingos, com alça para levar a qualquer lugar.',
      caracteristicas: ['Conexão: Bluetooth', 'Resistente a respingos', 'Alça para transporte'],
      ilustracao: ilustracao(
        '<rect x="64" y="20" width="72" height="160" rx="14" fill="#1b55b8"/>' +
        '<circle cx="100" cy="56" r="9" fill="#9dbcf5"/>' +
        '<circle cx="100" cy="122" r="28" fill="#fff"/>' +
        '<circle cx="100" cy="122" r="14" fill="#2563d4"/>' +
        '<circle cx="100" cy="122" r="5" fill="#f2b33d"/>')
    },
    {
      id: 'p05', nome: 'Notebook 15,6 polegadas 8 GB de memória', cat: 'informatica', loja: 'l5',
      preco: 279900, anterior: 319900, maisVendido: true,
      variacao: null,
      descricao: 'Tela de 15,6 polegadas e 8 GB de memória para estudo e trabalho no dia a dia.',
      caracteristicas: ['Memória RAM: 8 GB', 'Armazenamento: 256 GB SSD', 'Tela: 15,6 polegadas', 'Tela antirreflexo'],
      ilustracao: ilustracao(
        '<rect x="40" y="36" width="120" height="84" rx="8" fill="#1b55b8"/>' +
        '<rect x="50" y="46" width="100" height="64" rx="3" fill="#fff"/>' +
        '<rect x="60" y="88" width="16" height="16" fill="#9dbcf5"/>' +
        '<rect x="82" y="76" width="16" height="28" fill="#2563d4"/>' +
        '<rect x="104" y="66" width="16" height="38" fill="#f2b33d"/>' +
        '<path d="M24 124h152l-10 22H34z" fill="#2563d4"/>' +
        '<rect x="84" y="128" width="32" height="5" rx="2" fill="#9dbcf5"/>')
    },
    {
      id: 'p06', nome: 'Teclado sem fio ABNT2', cat: 'informatica', loja: 'l5',
      preco: 11990, anterior: null, maisVendido: false,
      variacao: null,
      descricao: 'Teclado sem fio com layout ABNT2 e teclas silenciosas.',
      caracteristicas: ['Layout: ABNT2', 'Conexão sem fio', 'Teclado numérico'],
      ilustracao: ilustracao(
        '<defs><pattern id="tec06" width="16" height="14" patternUnits="userSpaceOnUse"><rect width="12" height="10" rx="2" fill="#fff"/></pattern></defs>' +
        '<rect x="22" y="58" width="156" height="90" rx="10" fill="#1b55b8"/>' +
        '<rect x="30" y="66" width="140" height="74" fill="url(#tec06)"/>' +
        '<rect x="62" y="124" width="76" height="8" rx="3" fill="#fff"/>')
    },
    {
      id: 'p07', nome: 'Mouse óptico com fio', cat: 'informatica', loja: 'l1',
      preco: 3990, anterior: 4990, maisVendido: true,
      variacao: null,
      descricao: 'Mouse óptico USB com rolagem e dois botões laterais.',
      caracteristicas: ['Conexão: USB', 'Sensor óptico', 'Cabo de 1,5 m'],
      ilustracao: ilustracao(
        '<rect x="66" y="20" width="68" height="160" rx="34" fill="#1b55b8"/>' +
        '<path d="M66 54a34 34 0 0 1 34-34v64H66z" fill="#2563d4"/>' +
        '<path d="M100 20v64" stroke="#9dbcf5" stroke-width="4"/>' +
        '<rect x="94" y="46" width="12" height="22" rx="6" fill="#f2b33d"/>')
    },
    {
      id: 'p08', nome: 'Impressora multifuncional jato de tinta', cat: 'informatica', loja: 'l6',
      preco: 49990, anterior: null, maisVendido: false,
      variacao: null,
      descricao: 'Imprime, copia e digitaliza. Usa cartuchos de tinta colorida.',
      caracteristicas: ['Funções: imprime, copia e digitaliza', 'Conexão: USB e Wi-Fi', 'Tipo: jato de tinta'],
      ilustracao: ilustracao(
        '<rect x="54" y="28" width="92" height="56" rx="3" fill="#fff" stroke="#2563d4" stroke-width="3"/>' +
        '<rect x="66" y="42" width="68" height="5" fill="#9dbcf5"/>' +
        '<rect x="66" y="54" width="52" height="5" fill="#9dbcf5"/>' +
        '<rect x="26" y="74" width="148" height="66" rx="10" fill="#1b55b8"/>' +
        '<circle cx="152" cy="102" r="6" fill="#f2b33d"/>' +
        '<rect x="46" y="112" width="108" height="10" rx="4" fill="#2563d4"/>')
    },
    {
      id: 'p09', nome: 'Luminária de mesa articulada', cat: 'casa', loja: 'l2',
      preco: 8990, anterior: null, maisVendido: false,
      variacao: null,
      descricao: 'Haste articulada e base estável para leitura e trabalho.',
      caracteristicas: ['Haste articulada', 'Base antiderrapante', 'Lâmpada não inclusa'],
      ilustracao: ilustracao(
        '<ellipse cx="100" cy="172" rx="42" ry="10" fill="#1b55b8"/>' +
        '<path d="M100 168l6-74" stroke="#1b55b8" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M80 52h48l-12 44h-24z" fill="#2563d4"/>' +
        '<path d="M92 96h24l24 54H68z" fill="#f2b33d" opacity=".35"/>')
    },
    {
      id: 'p10', nome: 'Vaso decorativo com planta artificial', cat: 'casa', loja: 'l2',
      preco: 6490, anterior: 7990, maisVendido: false,
      variacao: null,
      descricao: 'Vaso de cerâmica com folhagem artificial, sem necessidade de rega.',
      caracteristicas: ['Material: cerâmica e poliéster', 'Altura: 35 cm', 'Não precisa de rega'],
      ilustracao: ilustracao(
        '<path d="M100 104C70 100 56 76 60 50c28 6 42 30 40 54z" fill="#2563d4"/>' +
        '<path d="M100 104c4-34 22-56 50-60 0 30-22 54-50 60z" fill="#9dbcf5"/>' +
        '<path d="M100 104c-4-20-2-44 10-74 14 30 8 58-10 74z" fill="#fff" stroke="#2563d4" stroke-width="3"/>' +
        '<rect x="62" y="102" width="76" height="14" rx="4" fill="#2563d4"/>' +
        '<path d="M66 110h68l-10 58H76z" fill="#1b55b8"/>')
    },
    {
      id: 'p11', nome: 'Almofada decorativa 45 x 45 cm', cat: 'casa', loja: 'l4',
      preco: 4990, anterior: 6990, maisVendido: false,
      variacao: null,
      descricao: 'Capa com zíper. Enchimento vendido separadamente.',
      caracteristicas: ['Tamanho: 45 x 45 cm', 'Tecido: poliéster', 'Lavar à mão'],
      ilustracao: ilustracao(
        '<g transform="rotate(-8 100 105)">' +
        '<rect x="34" y="52" width="132" height="106" rx="26" fill="#1b55b8"/>' +
        '<path d="M34 92h132M34 122h132" stroke="#f2b33d" stroke-width="8"/>' +
        '<rect x="46" y="64" width="108" height="82" rx="18" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/>' +
        '</g>')
    },
    {
      id: 'p12', nome: 'Relógio de parede silencioso 30 cm', cat: 'casa', loja: 'l3',
      preco: 11990, anterior: null, maisVendido: true,
      variacao: null,
      descricao: 'Mecanismo silencioso e mostrador com números grandes.',
      caracteristicas: ['Diâmetro: 30 cm', 'Mecanismo silencioso', 'Pilha não inclusa'],
      ilustracao: ilustracao(
        '<circle cx="100" cy="100" r="66" fill="#1b55b8"/>' +
        '<circle cx="100" cy="100" r="54" fill="#fff"/>' +
        '<path d="M100 56v12M100 132v12M56 100h12M132 100h12" stroke="#1b55b8" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M100 100V66" stroke="#163c8a" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M100 100l24 16" stroke="#2563d4" stroke-width="5" stroke-linecap="round"/>' +
        '<circle cx="100" cy="100" r="6" fill="#f2b33d"/>')
    },
    {
      id: 'p13', nome: 'Geladeira duplex 430 litros', cat: 'eletrodomesticos', loja: 'l6',
      preco: 299900, anterior: null, maisVendido: false,
      variacao: null,
      descricao: 'Geladeira com freezer superior e degelo automático.',
      caracteristicas: ['Capacidade: 430 litros', 'Freezer superior', 'Degelo automático', 'Voltagem: 127 V ou 220 V'],
      ilustracao: ilustracao(
        '<rect x="56" y="18" width="88" height="164" rx="10" fill="#fff" stroke="#1b55b8" stroke-width="6"/>' +
        '<path d="M56 86h88" stroke="#1b55b8" stroke-width="6"/>' +
        '<rect x="120" y="40" width="7" height="30" rx="3.5" fill="#2563d4"/>' +
        '<rect x="120" y="100" width="7" height="44" rx="3.5" fill="#2563d4"/>')
    },
    {
      id: 'p14', nome: 'Micro-ondas 30 litros', cat: 'eletrodomesticos', loja: 'l1',
      preco: 44990, anterior: null, maisVendido: false,
      variacao: null,
      descricao: 'Micro-ondas com painel digital e 10 níveis de potência.',
      caracteristicas: ['Capacidade: 30 litros', '10 níveis de potência', 'Painel digital'],
      ilustracao: ilustracao(
        '<rect x="22" y="56" width="156" height="92" rx="10" fill="#1b55b8"/>' +
        '<rect x="36" y="68" width="98" height="68" rx="6" fill="#9dbcf5"/>' +
        '<circle cx="85" cy="102" r="20" fill="#e8effd"/>' +
        '<circle cx="158" cy="92" r="10" fill="#fff"/>' +
        '<rect x="146" y="112" width="24" height="8" rx="3" fill="#f2b33d"/>')
    },
    {
      id: 'p15', nome: 'Lavadora de roupas 11 kg', cat: 'eletrodomesticos', loja: 'l6',
      preco: 169900, anterior: null, maisVendido: false,
      variacao: null,
      descricao: 'Lavadora com porta de vidro e 12 programas de lavagem.',
      caracteristicas: ['Capacidade: 11 kg', '12 programas', 'Porta de vidro', 'Centrifugação'],
      ilustracao: ilustracao(
        '<rect x="30" y="20" width="140" height="160" rx="14" fill="#fff" stroke="#1b55b8" stroke-width="6"/>' +
        '<path d="M30 52h140" stroke="#1b55b8" stroke-width="6"/>' +
        '<rect x="56" y="34" width="50" height="6" rx="3" fill="#9dbcf5"/>' +
        '<circle cx="150" cy="36" r="5" fill="#2563d4"/>' +
        '<circle cx="100" cy="116" r="40" fill="#2563d4"/>' +
        '<circle cx="100" cy="116" r="26" fill="#9dbcf5"/>' +
        '<path d="M84 116a16 16 0 0 1 32 0" fill="none" stroke="#fff" stroke-width="5"/>')
    },
    {
      id: 'p16', nome: 'Liquidificador 1000 W com jarra de vidro', cat: 'eletrodomesticos', loja: 'l2',
      preco: 17990, anterior: 21990, maisVendido: false,
      variacao: null,
      descricao: 'Jarra de vidro de 2 litros e lâminas de aço inox.',
      caracteristicas: ['Potência: 1000 W', 'Jarra de vidro: 2 litros', 'Lâminas de aço inox', '3 velocidades e pulsar'],
      ilustracao: ilustracao(
        '<path d="M62 40h76l8 64H54z" fill="#e8effd" stroke="#1b55b8" stroke-width="5"/>' +
        '<path d="M58 84h84l4 20H54z" fill="#2563d4"/>' +
        '<rect x="56" y="28" width="88" height="16" rx="6" fill="#1b55b8"/>' +
        '<rect x="48" y="104" width="104" height="66" rx="12" fill="#1b55b8"/>' +
        '<circle cx="100" cy="142" r="11" fill="#f2b33d"/>' +
        '<rect x="66" y="132" width="16" height="6" rx="3" fill="#9dbcf5"/>' +
        '<rect x="118" y="132" width="16" height="6" rx="3" fill="#9dbcf5"/>')
    }
    ,
    {
      id: 'p17', nome: 'Camiseta básica de algodão', cat: 'moda', loja: 'l4',
      preco: 5990, anterior: 6990, maisVendido: true,
      variacao: { rotulo: 'Tamanho', opcoes: ['P', 'M', 'G', 'GG'] },
      descricao: 'Camiseta de malha de algodão, com gola redonda.',
      caracteristicas: ['Composição: 100% algodão', 'Gola redonda', 'Lavar à máquina em ciclo suave'],
      ilustracao: ilustracao(
        '<path d="M70 36L36 58l14 34 18-8v80h64V84l18 8 14-34-34-22q-30 26-60 0z" fill="#2563d4"/>' +
        '<path d="M70 36q30 26 60 0" fill="none" stroke="#f2b33d" stroke-width="6"/>')
    },
    {
      id: 'p18', nome: 'Tênis esportivo casual', cat: 'moda', loja: 'l3',
      preco: 19990, anterior: 25990, maisVendido: false,
      variacao: { rotulo: 'Tamanho', opcoes: ['37', '38', '39', '40', '41', '42'] },
      descricao: 'Tênis leve com solado de borracha e cabedal de tecido.',
      caracteristicas: ['Solado de borracha', 'Cabedal de tecido', 'Fechamento com cadarço'],
      ilustracao: ilustracao(
        '<path d="M30 132V92q0-8 10-8 16 2 26 16l24 12q20 6 40 0l20 4q22 4 22 20z" fill="#2563d4"/>' +
        '<path d="M26 136h146q4 0 4 10v4q0 8-8 8H32q-6 0-6-6z" fill="#fff" stroke="#1b55b8" stroke-width="4"/>' +
        '<path d="M86 96l14 8M96 88l14 8M106 80l14 8" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' +
        '<rect x="26" y="146" width="150" height="6" fill="#f2b33d"/>')
    },
    {
      id: 'p19', nome: 'Bolsa de ombro em couro sintético', cat: 'moda', loja: 'l4',
      preco: 14990, anterior: null, maisVendido: false,
      variacao: { rotulo: 'Cor', opcoes: ['Caramelo', 'Preto', 'Azul'] },
      descricao: 'Bolsa com alça ajustável, bolso interno e fecho magnético.',
      caracteristicas: ['Material: couro sintético', 'Alça ajustável', 'Bolso interno', 'Fecho magnético'],
      ilustracao: ilustracao(
        '<path d="M68 84V60q0-24 32-24t32 24v24" fill="none" stroke="#1b55b8" stroke-width="10"/>' +
        '<rect x="40" y="76" width="120" height="96" rx="12" fill="#2563d4"/>' +
        '<rect x="40" y="130" width="120" height="6" fill="#1b55b8"/>' +
        '<rect x="88" y="104" width="24" height="18" rx="4" fill="#f2b33d"/>')
    },
    {
      id: 'p20', nome: 'Óculos de sol com proteção UV', cat: 'moda', loja: 'l1',
      preco: 8990, anterior: null, maisVendido: false,
      variacao: null,
      descricao: 'Armação leve com lentes com proteção UV400.',
      caracteristicas: ['Proteção UV400', 'Armação leve', 'Acompanha estojo'],
      ilustracao: ilustracao(
        '<rect x="26" y="74" width="62" height="46" rx="20" fill="#2563d4" stroke="#163c8a" stroke-width="8"/>' +
        '<rect x="112" y="74" width="62" height="46" rx="20" fill="#2563d4" stroke="#163c8a" stroke-width="8"/>' +
        '<path d="M88 88q12-8 24 0" fill="none" stroke="#163c8a" stroke-width="6"/>' +
        '<path d="M26 84L14 80M174 84l12-4" stroke="#163c8a" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M38 90l12-4M124 90l12-4" stroke="#9dbcf5" stroke-width="5" stroke-linecap="round"/>')
    },
    {
      id: 'p21', nome: 'Bola de futebol de campo nº 5', cat: 'esporte', loja: 'l6',
      preco: 7990, anterior: 9990, maisVendido: true,
      variacao: null,
      descricao: 'Bola costurada com câmara de ar de butil para jogos em campo.',
      caracteristicas: ['Tamanho: nº 5', 'Costura à máquina', 'Uso: campo'],
      ilustracao: ilustracao(
        '<circle cx="100" cy="100" r="68" fill="#fff" stroke="#1b55b8" stroke-width="6"/>' +
        '<path d="M100 74l22 16-8 26H86l-8-26z" fill="#1b55b8"/>' +
        '<path d="M100 74V36M122 90l28-16M114 116l20 30M86 116l-20 30M78 90L50 74" stroke="#1b55b8" stroke-width="5"/>')
    },
    {
      id: 'p22', nome: 'Bicicleta aro 29 com 21 marchas', cat: 'esporte', loja: 'l6',
      preco: 134900, anterior: null, maisVendido: false,
      variacao: null,
      descricao: 'Bicicleta com quadro de aço, freio a disco e 21 marchas.',
      caracteristicas: ['Aro: 29', '21 marchas', 'Freio a disco', 'Quadro de aço'],
      ilustracao: ilustracao(
        '<circle cx="52" cy="128" r="32" fill="none" stroke="#1b55b8" stroke-width="8"/>' +
        '<circle cx="148" cy="128" r="32" fill="none" stroke="#1b55b8" stroke-width="8"/>' +
        '<path d="M52 128l38-40h30l28 40M90 88l14 40H52M120 88l-8-22h-14" fill="none" stroke="#2563d4" stroke-width="7" stroke-linejoin="round"/>' +
        '<path d="M86 60h26" stroke="#f2b33d" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M106 62h16l-2-12" fill="none" stroke="#1b55b8" stroke-width="6" stroke-linecap="round"/>')
    },
    {
      id: 'p23', nome: 'Par de halteres emborrachados 2 kg', cat: 'esporte', loja: 'l3',
      preco: 8990, anterior: null, maisVendido: true,
      variacao: null,
      descricao: 'Par de halteres com revestimento emborrachado, indicado para treinos em casa.',
      caracteristicas: ['Peso: 2 kg cada', 'Revestimento emborrachado', 'Vendido em par'],
      ilustracao: ilustracao(
        '<rect x="34" y="94" width="132" height="12" rx="6" fill="#1b55b8"/>' +
        '<rect x="44" y="60" width="18" height="80" rx="6" fill="#2563d4"/>' +
        '<rect x="62" y="70" width="14" height="60" rx="4" fill="#9dbcf5"/>' +
        '<rect x="124" y="70" width="14" height="60" rx="4" fill="#9dbcf5"/>' +
        '<rect x="138" y="60" width="18" height="80" rx="6" fill="#2563d4"/>' +
        '<rect x="90" y="92" width="20" height="16" fill="#f2b33d"/>')
    },
    {
      id: 'p24', nome: 'Barraca de camping para 4 pessoas', cat: 'esporte', loja: 'l6',
      preco: 39990, anterior: null, maisVendido: false,
      variacao: null,
      descricao: 'Barraca com tecido impermeável, entrada com zíper duplo e fácil montagem.',
      caracteristicas: ['Capacidade: 4 pessoas', 'Tecido impermeável', 'Zíper duplo na entrada'],
      ilustracao: ilustracao(
        '<path d="M24 164L100 38l76 126z" fill="#2563d4"/>' +
        '<path d="M100 80l32 84H68z" fill="#163c8a"/>' +
        '<path d="M100 38V20l14 5-14 5" fill="#f2b33d"/>' +
        '<rect x="14" y="164" width="172" height="8" rx="4" fill="#1b55b8"/>')
    },
    {
      id: 'p25', nome: 'Secador de cabelos 2000 W', cat: 'beleza', loja: 'l2',
      preco: 12990, anterior: null, maisVendido: false,
      variacao: null,
      descricao: 'Secador com dois modos de temperatura e bocal concentrador.',
      caracteristicas: ['Potência: 2000 W', '2 temperaturas e 2 velocidades', 'Bocal concentrador incluso'],
      ilustracao: ilustracao(
        '<rect x="46" y="36" width="108" height="50" rx="22" fill="#2563d4"/>' +
        '<rect x="34" y="44" width="18" height="34" rx="5" fill="#163c8a"/>' +
        '<path d="M70 50v22M90 50v22M110 50v22M130 50v22" stroke="#9dbcf5" stroke-width="5" stroke-linecap="round"/>' +
        '<rect x="86" y="80" width="28" height="92" rx="12" fill="#1b55b8"/>' +
        '<rect x="104" y="104" width="10" height="16" rx="4" fill="#f2b33d"/>')
    },
    {
      id: 'p26', nome: 'Perfume masculino 100 ml', cat: 'beleza', loja: 'l4',
      preco: 21990, anterior: 29990, maisVendido: false,
      variacao: null,
      descricao: 'Perfume de fragrância amadeirada, com frasco de vidro e tampa metálica.',
      caracteristicas: ['Volume: 100 ml', 'Fragrância amadeirada', 'Frasco de vidro'],
      ilustracao: ilustracao(
        '<rect x="78" y="34" width="44" height="40" rx="6" fill="#1b55b8"/>' +
        '<rect x="90" y="70" width="20" height="10" fill="#1b55b8"/>' +
        '<rect x="58" y="72" width="84" height="100" rx="14" fill="#9dbcf5"/>' +
        '<rect x="58" y="110" width="84" height="62" rx="14" fill="#2563d4"/>' +
        '<rect x="74" y="130" width="52" height="24" rx="3" fill="#fff"/>' +
        '<path d="M150 40l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#f2b33d"/>')
    },
    {
      id: 'p27', nome: 'Balança corporal digital', cat: 'beleza', loja: 'l5',
      preco: 7990, anterior: null, maisVendido: false,
      variacao: null,
      descricao: 'Balança de plataforma de vidro com display digital.',
      caracteristicas: ['Plataforma de vidro', 'Display digital', 'Capacidade: 150 kg'],
      ilustracao: ilustracao(
        '<rect x="28" y="134" width="144" height="30" rx="10" fill="#1b55b8"/>' +
        '<rect x="32" y="52" width="136" height="90" rx="14" fill="#fff" stroke="#1b55b8" stroke-width="6"/>' +
        '<rect x="60" y="72" width="80" height="34" rx="6" fill="#163c8a"/>' +
        '<rect x="74" y="84" width="22" height="10" rx="2" fill="#f2b33d"/>' +
        '<rect x="104" y="84" width="22" height="10" rx="2" fill="#9dbcf5"/>' +
        '<circle cx="100" cy="120" r="12" fill="#2563d4"/>')
    },
    {
      id: 'p28', nome: 'Creme hidratante corporal 200 g', cat: 'beleza', loja: 'l2',
      preco: 3490, anterior: null, maisVendido: false,
      variacao: null,
      descricao: 'Creme de textura leve, indicado para uso diário no corpo.',
      caracteristicas: ['Volume: 200 g', 'Textura leve', 'Uso diário'],
      ilustracao: ilustracao(
        '<rect x="40" y="92" width="120" height="72" rx="14" fill="#fff" stroke="#1b55b8" stroke-width="6"/>' +
        '<rect x="34" y="60" width="132" height="36" rx="10" fill="#2563d4"/>' +
        '<rect x="64" y="112" width="72" height="26" rx="4" fill="#9dbcf5"/>' +
        '<path d="M100 116q-6 8-6 12a6 6 0 0 0 12 0q0-4-6-12z" fill="#1b55b8"/>')
    },
    {
      id: 'p29', nome: 'Blocos de montar com 120 peças', cat: 'brinquedos', loja: 'l3',
      preco: 9990, anterior: null, maisVendido: true,
      variacao: null,
      descricao: 'Conjunto de blocos coloridos para montar casinhas, carros e o que a imaginação mandar.',
      caracteristicas: ['120 peças', 'Indicado para 4 anos ou mais', 'Blocos que se encaixam entre si'],
      ilustracao: ilustracao(
        '<rect x="28" y="120" width="144" height="56" rx="6" fill="#2563d4"/>' +
        '<rect x="44" y="64" width="112" height="56" rx="6" fill="#9dbcf5"/>' +
        '<circle cx="66" cy="64" r="9" fill="#2563d4"/>' +
        '<circle cx="100" cy="64" r="9" fill="#f2b33d"/>' +
        '<circle cx="134" cy="64" r="9" fill="#2563d4"/>')
    },
    {
      id: 'p30', nome: 'Boneca com roupinhas', cat: 'brinquedos', loja: 'l4',
      preco: 7490, anterior: null, maisVendido: false,
      variacao: null,
      descricao: 'Boneca de corpo articulado com um conjunto de roupinhas extras.',
      caracteristicas: ['Corpo articulado', 'Duas trocas de roupa', 'Indicada para 3 anos ou mais'],
      ilustracao: ilustracao(
        '<path d="M76 100h48l26 72H50z" fill="#2563d4"/>' +
        '<path d="M88 100q12 16 24 0" fill="none" stroke="#fff" stroke-width="5"/>' +
        '<rect x="50" y="112" width="18" height="36" rx="9" fill="#f2b33d"/>' +
        '<rect x="132" y="112" width="18" height="36" rx="9" fill="#f2b33d"/>' +
        '<circle cx="100" cy="66" r="30" fill="#f2b33d"/>' +
        '<path d="M70 62q2-32 30-30 28-2 30 30-10-14-30-16-20 2-30 16z" fill="#1b55b8"/>' +
        '<circle cx="90" cy="68" r="3" fill="#163c8a"/><circle cx="110" cy="68" r="3" fill="#163c8a"/>' +
        '<path d="M92 80q8 8 16 0" fill="none" stroke="#163c8a" stroke-width="3" stroke-linecap="round"/>')
    },
    {
      id: 'p31', nome: 'Ursinho de pelúcia 40 cm', cat: 'brinquedos', loja: 'l2',
      preco: 5990, anterior: 9990, maisVendido: false,
      variacao: null,
      descricao: 'Pelúcia macia com laço azul.',
      caracteristicas: ['Altura: 40 cm', 'Enchimento de fibra', 'Tecido de pelúcia'],
      ilustracao: ilustracao(
        '<circle cx="62" cy="50" r="20" fill="#f2b33d"/>' +
        '<circle cx="138" cy="50" r="20" fill="#f2b33d"/>' +
        '<circle cx="62" cy="50" r="10" fill="#fff"/><circle cx="138" cy="50" r="10" fill="#fff"/>' +
        '<ellipse cx="100" cy="158" rx="44" ry="34" fill="#f2b33d"/>' +
        '<ellipse cx="100" cy="164" rx="20" ry="16" fill="#fff"/>' +
        '<circle cx="100" cy="84" r="50" fill="#f2b33d"/>' +
        '<ellipse cx="100" cy="100" rx="22" ry="16" fill="#fff"/>' +
        '<ellipse cx="100" cy="92" rx="7" ry="5" fill="#163c8a"/>' +
        '<circle cx="84" cy="76" r="5" fill="#163c8a"/><circle cx="116" cy="76" r="5" fill="#163c8a"/>' +
        '<path d="M94 106q6 6 12 0" fill="none" stroke="#163c8a" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M84 128l16 8-16 8zM116 128l-16 8 16 8z" fill="#2563d4"/>')
    },
    {
      id: 'p32', nome: 'Carrinho de controle remoto', cat: 'brinquedos', loja: 'l1',
      preco: 14990, anterior: null, maisVendido: false,
      variacao: null,
      descricao: 'Carrinho com controle remoto de 2,4 GHz e faróis de LED.',
      caracteristicas: ['Controle remoto 2,4 GHz', 'Faróis de LED', 'Pilhas não inclusas'],
      ilustracao: ilustracao(
        '<path d="M62 118l16-34h50l18 34z" fill="#1b55b8"/>' +
        '<path d="M76 110l12-20h14v20zM108 110V90h16l12 20z" fill="#e8effd"/>' +
        '<rect x="34" y="118" width="132" height="28" rx="6" fill="#2563d4"/>' +
        '<rect x="158" y="124" width="8" height="8" fill="#f2b33d"/>' +
        '<circle cx="70" cy="148" r="18" fill="#163c8a"/><circle cx="70" cy="148" r="7" fill="#9dbcf5"/>' +
        '<circle cx="132" cy="148" r="18" fill="#163c8a"/><circle cx="132" cy="148" r="7" fill="#9dbcf5"/>')
    }
  ];

  window.CESTRA_DADOS = {
    categorias: categorias,
    lojas: lojas,
    produtos: produtos
  };
})();
