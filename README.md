# Dayane Pereira — Landing page

Site estático (HTML, CSS e JavaScript puros). Não precisa de build nem de dependências.

## Estrutura

```
dayane-pereira-site/
├── index.html          # Estrutura semântica e SEO
├── css/styles.css      # Estilos, cores, tipografia e responsividade
├── js/
│   ├── config.js       # TODO O CONTEÚDO EDITÁVEL (textos, contatos, WhatsApp)
│   └── main.js         # Renderização, animações, menu e reveal
├── assets/img/         # Fotografias otimizadas (.webp)
└── package.json        # Script opcional para servidor local
```

## Como executar

- Abra `index.html` no navegador, ou
- `npm start` (usa `npx serve`) e acesse http://localhost:3000

## Como editar

Edite apenas `js/config.js`:
- `whatsapp`: `55` + DDD + número (hoje `557599440649`; confirme se falta um dígito 9)
- `mensagem`: texto inicial da conversa
- `instagram`, `email`, `localizacao`, `horarios`: vazio exibe "[EDITAR] Em breve"
- `dados`, `servicos`, `compromisso`, `diferenciais`, `bio`: textos das seções (itens `[EDITAR]` são provisórios)
- `palavras`: palavras alternadas no Hero

Para trocar fotos, substitua os arquivos em `assets/img/` mantendo os nomes.

## Publicação

Envie a pasta para qualquer hospedagem estática (Netlify, Vercel, GitHub Pages, Cloudflare Pages).
Não há formulários nem variáveis de ambiente.
