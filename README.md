# Biscoitos de Natal Lucrativos — landing page

Página de vendas estática (HTML, CSS e JavaScript puros, sem build).

## Publicar

**Cloudflare Pages ou Vercel:** conecte este repositório e use as configurações:

- Framework: nenhum (None / Other)
- Comando de build: deixe em branco
- Pasta de saída: `/` (raiz do repositório)

## Onde editar

| O quê | Onde |
|---|---|
| Link de pagamento (oferta principal) | `script.js`, constante `CHECKOUT_URL` no topo |
| Meta Pixel | `index.html`, bloco comentado no `<head>` |
| Imagem do topo (mockup do guia) | `images/capa-guia.jpg` (quadrada, 1:1) |
| Foto dos biscoitos | `images/biscoitos-natal.jpg` (4:3) |
| Fotos dos depoimentos (opcional) | `assets/depoimento-1.jpg` a `depoimento-3.jpg` (quadradas) |

Os botões de compra repassam automaticamente os parâmetros `utm_source`, `utm_medium`,
`utm_campaign`, `utm_content` e `utm_term` da URL da página para o checkout.
