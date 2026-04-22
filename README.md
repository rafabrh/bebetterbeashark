# SHK GROUP | Shark Mindset

Board semanal offline com identidade visual da SHK GROUP, hero com imagem da empresa, logo oficial, cards em tema oceano, importacao em lote de tarefas e carga automatica da rotina padrao ao iniciar.

## Como rodar

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## O que foi aplicado

- Tema visual escuro com gradientes oceanicos, brilho cyan e acentos shark/magenta.
- Hero com a imagem da empresa em `public/shark-hero.jpg`.
- Logo oficial em `public/logo-shk.png`.
- Cards e controles adaptados para a nova paleta.
- Celebracao visual ajustada para particulas em tons azul/roxo.
- Importador em lote com preview, suporte a colar texto e envio de arquivo `.txt`.
- Arquivo modelo em `public/tarefas-modelo.txt`.
- Rotina base carregada automaticamente de `rotina-semanal.md` ao abrir a aplicacao.

## Formato de importacao

Use dias da semana em portugues e tarefas iniciadas por `-`:

```txt
segunda
- Revisar metas
- Fechar proposta

terca
- Alinhar time
```

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Zustand
- Motion
- canvas-confetti
