# Site BemEstar Centro de Beleza e Estética

Site institucional do **BemEstar Centro de Beleza e Estética**, no Bessa, em João Pessoa (PB).
HTML, CSS e JavaScript puros: sem framework, sem build e sem dependências. Abre direto no navegador.

## Estrutura

```
├── index.html          Página única (todas as seções)
├── 404.html            Página de erro
├── css/style.css       Estilos (paleta, tipografia, layout responsivo)
├── js/main.js          Agendamento por especialidade, menu mobile, abas de tratamentos, "aberto agora", galeria, mapa
├── img/                Fotos em WebP (640 e 1200 px) + imagem de compartilhamento
├── favicon.svg         Flor de lótus, símbolo do salão
├── apple-touch-icon.png
├── site.webmanifest
├── robots.txt
└── sitemap.xml
```

## Como rodar no VS Code

1. Abra a pasta no VS Code (`Arquivo > Abrir pasta`).
2. Instale a extensão recomendada **Live Server** (o VS Code sugere sozinho).
3. Clique com o botão direito em `index.html` > **Open with Live Server**.

## Antes de publicar: o que preencher

Procure por `TODO` no projeto (`Ctrl+Shift+F`).

| O quê | Onde |
|---|---|
| WhatsApp de cada especialidade | `js/main.js`, objeto `AGENDA` no topo. Cada área (estética, cílios, sobrancelhas e depilação, cabelo, unhas) tem o seu número. Enquanto um número estiver vazio, o botão daquela área aparece como "Em breve". |
| Instagram | `js/main.js`, constante `INSTAGRAM`. |
| Domínio do site | Troque `https://www.seudominio.com.br` em `index.html`, `robots.txt` e `sitemap.xml`. |
| Telefone, Instagram e coordenadas no Google | Bloco `application/ld+json` em `index.html` (instruções no comentário logo abaixo dele). |

## SEO incluído

- Título e descrição com as palavras que as clientes buscam (salão, estética, Bessa, João Pessoa).
- Dados estruturados `BeautySalon` (schema.org) com endereço, horários e serviços, para a pesquisa local do Google.
- Open Graph e Twitter Card: o link aparece com foto e descrição no WhatsApp, Instagram e Facebook.
- `sitemap.xml` com imagens e `robots.txt`.
- Imagens WebP responsivas (`srcset`), com `width`/`height` (sem pulo de layout) e textos alternativos descritivos.
- Mapa do Google carregado só quando a pessoa clica, para a página abrir rápido.
- HTML semântico, link "pular para o conteúdo", foco visível e respeito a "reduzir movimento".

A nota 4,8 aparece na página mas **não** vai nos dados estruturados de propósito: o Google não aceita
que a própria empresa marque suas avaliações e pode penalizar o site.

## Publicar e aparecer no Google

1. Hospede a pasta inteira (GitHub Pages, Netlify, Vercel ou a hospedagem do domínio).
2. Cadastre o site no [Google Search Console](https://search.google.com/search-console) e envie o `sitemap.xml`.
3. No [Perfil da Empresa no Google](https://business.google.com), coloque o endereço do site no campo "Site".
   O nome, endereço e telefone do site devem ser **idênticos** aos do perfil.
4. Teste os dados estruturados em [Teste de pesquisa aprimorada](https://search.google.com/test/rich-results)
   e a velocidade em [PageSpeed Insights](https://pagespeed.web.dev).

## Trocar fotos

Salve a nova foto em `img/` em duas larguras (640 e 1200 px), de preferência em WebP,
e atualize `src`, `srcset`, `width`, `height` e `alt` no `index.html`.
O [Squoosh](https://squoosh.app) converte e comprime direto no navegador.
