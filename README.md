# Advogado Ribeirão Preto

Site estático em português, com 13 páginas em HTML, CSS e JavaScript.

## Publicar na Vercel

Importe este repositório na Vercel. A configuração usa `npm run build` e publica a pasta `dist`, conforme `vercel.json`.

## Pendências antes de publicar

As páginas usam cinco caminhos `/manus-storage/...` para imagens gerenciadas pelo projeto Manus. A Vercel não serve esses caminhos. Para exibir as fotos na Vercel, coloque os arquivos finais em `img/` e atualize os caminhos em `style.css` e nas páginas HTML.

A política de privacidade ainda contém `[informar nome do controlador e canal de contato]`. Substitua esse texto pelo nome e contato do responsável antes de colocar o site no ar.

`config.js` aponta para a implantação pública existente do Apps Script para registrar visualizações e cliques. Confirme que essa implantação deve continuar recebendo esses eventos ou troque o endpoint.

## Código do Apps Script

O código do Apps Script não acompanha este repositório público. O arquivo original contém um token de acesso hard-coded de outra integração e não é necessário para o build estático da Vercel.
