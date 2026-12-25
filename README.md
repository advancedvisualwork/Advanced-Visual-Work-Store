# Cestra: loja virtual de demonstração

Loja fictícia criada pela Advanced Visual Work para demonstração. Produtos, preços e lojas são exemplos.

## Como abrir
Abra `index.html` no navegador. Não precisa de servidor, internet nem instalação: HTML, CSS e JavaScript puros, sem dependência e sem requisição externa.

## Arquivos
- `index.html`: cabeçalho, área principal e rodapé.
- `style.css`: estilos (mobile primeiro; breakpoints em 720 px e 1000 px).
- `script.js`: telas por hash, busca, carrinho, finalização e pedidos.
- `dados.js`: 32 produtos, 8 categorias e 6 lojas fictícias, com as ilustrações SVG.
- `fonts/nunito.woff2`: fonte Nunito (SIL OFL 1.1, ver `fonts/OFL.txt`).
- `favicon.ico`: ícone da aba.

## Telas (hash)
- `#/`: início
- `#/busca?q=&cat=&faixa=&ordem=&oferta=1&frete=1&vendidos=1`
- `#/produto/ID`
- `#/carrinho`
- `#/finalizar`
- `#/pedido/N`
- `#/compras`
- Qualquer outro endereço mostra a tela de página não encontrada.

## Dados guardados no navegador
- `cestra.carrinho.v1`: itens do carrinho (produto, variação e quantidade).
- `cestra.pedidos.v1`: pedidos de demonstração (itens, valores, forma de pagamento e data).

Nome e endereço digitados na finalização não são gravados. Não há cobrança nem envio de dados.

## Regras de valor
- Dinheiro em centavos inteiros; exibido com `Intl` em pt-BR.
- Frete de R$ 19,90 por loja; grátis quando a soma dos produtos daquela loja chega a R$ 199.
- Pix: 5% de desconto sobre os produtos (não sobre o frete).
- Cartão: até 10x sem juros.

## Ajustes em relação à foto
- O atalho "Venda na Cestra" foi trocado por "Minhas compras", conforme o brief.
- O filtro "Frete grátis" da busca considera produtos a partir de R$ 199, porque o frete é calculado por loja.

## Limites
- Não há login, painel de vendedor, pagamento real nem consulta de CEP.
- Ilustrações são próprias, feitas para este projeto.
- Não há rastreamento, avaliações nem contagem de vendas.
- `noindex`: não deve ser indexada.
