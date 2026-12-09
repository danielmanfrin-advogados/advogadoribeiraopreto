# Advogado Ribeirão Preto

Site estático em português, com 13 páginas em HTML, CSS e JavaScript.

## Publicar na Vercel

Importe este repositório na Vercel. A configuração usa `npm run build` e publica a pasta `dist`, conforme `vercel.json`.

## Imagens

As cinco imagens ilustrativas estão incluídas em `img/` como arquivos WebP. As páginas e o CSS usam caminhos locais `/img/`, e o build copia os arquivos para `dist/`. As cenas são ilustrativas e não representam o Dr. Daniel Manfrin, seu escritório, equipe, atendimento ou casos reais.

## Pendências antes de publicar

A política de privacidade ainda contém `[informar nome do controlador e canal de contato]`. Substitua esse texto pelo nome e contato do responsável antes de colocar o site no ar.

`config.js` aponta para a implantação pública existente do Apps Script para registrar visualizações e cliques. Confirme que essa implantação deve continuar recebendo esses eventos ou troque o endpoint.

## Código do Apps Script

O código do Apps Script não acompanha este repositório público. O arquivo original contém um token de acesso hard-coded de outra integração e não é necessário para o build estático da Vercel.
