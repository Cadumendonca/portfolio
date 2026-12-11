# Papo de Prompt — Portfólio

Site estático em HTML, CSS e JavaScript, com 11 projetos, busca e filtros por segmento. As prévias abrem capturas completas dos projetos; não são links para sites ativos.

## Visualização

Execute `python -m http.server 8765 --bind 127.0.0.1` nesta pasta e abra http://127.0.0.1:8765.

## Publicação

Destino: https://papodeprompt.web.app — Firebase Hosting, site `papodeprompt`, projeto `dudu-b9dd0`.

A pasta `dist` contém somente HTML, CSS, JavaScript e assets. Após mudanças, copie os três arquivos e a pasta assets para dist. Publique com `npx firebase-tools deploy --only hosting --project dudu-b9dd0`.

## Vilar & Senda

O cartão de Advocacia abre a peça em https://vilar-senda.168.231.91.229.sslip.io/. O código da peça está na pasta irmã vilar-senda. A peça é publicada separadamente no Coolify, no projeto Portfolio. A capa está em assets/projects/previews/vilar-senda.webp.
