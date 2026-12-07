# The Dublin Table – website do restaurante

Website de um restaurante **fictício**, feito com HTML5, CSS3 e JavaScript puro (sem frameworks nem dependências). Todo o conteúdo do site está em inglês britânico.

## Estrutura do projeto

```
the-dublin-table/
├── index.html           → Home
├── menu.html            → Our Menu
├── about.html           → About The Dublin Table
├── gallery.html         → Our Gallery (com ampliação de fotografias)
├── contact.html         → Contact Us (formulário com validação)
├── css/
│   └── style.css        → todo o design (cores, tipografia, layout responsivo)
├── js/
│   └── script.js        → menu móvel, galeria, validação do formulário
├── images/              → logótipo (logo.svg) e as 17 fotografias (.jpg)
├── download-images.sh   → transfere as fotografias para a pasta images/
└── README.md
```

## 1. Fotografias

As 17 fotografias já estão incluídas na pasta `images/`, por isso o site funciona sem internet. O script `download-images.sh` só é necessário se alguma imagem for apagada por engano. Nesse caso (é preciso internet):

1. Abra a pasta do projeto no VS Code (ver secção 2).
2. Abra o terminal: menu **Terminal → New Terminal**.
3. Escreva e prima Enter:

   ```
   bash download-images.sh
   ```

4. No fim deve aparecer `Downloaded: 17   Failed: 0`.

Depois disso o site funciona totalmente offline e a pasta pode ser copiada para outro computador. Se alguma fotografia faltar, o site mostra uma caixa com a descrição da imagem no lugar dela, em vez de uma imagem partida.

## 2. Abrir o site no macOS com o VS Code

1. Descompacte o ficheiro `the-dublin-table.zip` (duplo clique no Finder).
2. Abra o **Visual Studio Code**.
3. Menu **File → Open Folder…** e escolha a pasta `the-dublin-table`.
4. Se o VS Code perguntar se confia nos autores, escolha **Yes, I trust the authors**.

### Opção A – abrir diretamente no navegador (mais simples)

No Finder, faça duplo clique em `index.html`. O site abre no Safari ou no Chrome e todas as páginas funcionam.

### Opção B – com a extensão Live Server (recomendado para editar)

1. No VS Code, abra o painel **Extensions** (ícone de quadrados à esquerda, ou `Cmd + Shift + X`).
2. Procure **Live Server** (autor: Ritwick Dey) e clique em **Install**.
3. Abra `index.html`, clique com o botão direito no código e escolha **Open with Live Server**.
4. O site abre em `http://127.0.0.1:5500`. Sempre que guardar um ficheiro (`Cmd + S`), a página atualiza-se sozinha.

### Opção C – sem extensões, pelo terminal

No terminal do VS Code (o macOS já inclui Python 3):

```
python3 -m http.server 8000
```

Depois abra `http://localhost:8000` no navegador. Para parar, prima `Ctrl + C` no terminal.

## 3. Funcionalidades

- Cinco páginas ligadas pelo mesmo menu de navegação e pelo mesmo rodapé.
- A página atual fica assinalada no menu (`aria-current="page"`).
- Menu adaptado a telemóveis: botão **Menu** que abre e fecha a lista (também fecha com a tecla Esc).
- Botões **View Menu** e **Contact Us** na Home.
- Três pratos em destaque na Home; nove pratos no Menu (Starters, Main Courses, Desserts), com preço em euros e etiqueta **Vegetarian**.
- Galeria em grelha com seis fotografias; ao clicar (ou premir Enter) abre a versão ampliada, que fecha com o botão **Close**, com a tecla **Esc** ou clicando fora da fotografia.
- Formulário com Name, Email e Message: validação dos campos e resumo de erros atualizado automaticamente após a primeira tentativa. O resumo mantém apenas erros atuais e desaparece quando todos são resolvidos; os links levam o foco aos campos.
- Aviso visível antes dos campos e botão **Check message**: o formulário é uma demonstração de validação, sem envio real.
- **O formulário é apenas demonstrativo**: não existe serviço de envio, por isso nenhuma mensagem é enviada. O site diz isto claramente ao visitante.

## 4. Acessibilidade (WCAG 2.2, nível AA)

- Contraste verificado: texto cinza-escuro `#2B2B2B` sobre creme `#FBF8F3` (13,4:1), verde `#1F4D3A` (9,1:1), terracota `#9E4F35` (5,5:1).
- Link "Skip to main content" no início de cada página.
- Indicador de foco bem visível (contorno de 3 px) em todos os elementos que recebem foco pelo teclado; foco verificado nos percursos de teclado testados nos tamanhos normais.
- Estrutura de títulos correta: um H1 por página, seguido de H2 e H3 sem saltos.
- Texto alternativo em todas as imagens informativas.
- Labels ligadas aos campos, erros anunciados a leitores de ecrã (`aria-invalid`, `aria-describedby`, `role="alert"`).
- HTML semântico: `header`, `nav`, `main`, `section`, `article`, `figure`, `footer`, `dialog`.
- Layout responsivo (computador, tablet, telemóvel). Home e Menu verificados com tamanho raiz do texto a 200% por CSS; isso não substitui um teste de zoom nativo no Safari.

## 5. Créditos das fotografias

Todas as fotografias são do [Unsplash](https://unsplash.com) e usadas segundo a [Licença Unsplash](https://unsplash.com/license) (uso gratuito, incluindo em projetos; a atribuição não é obrigatória, mas foi incluída).

| Ficheiro | Fotógrafo | ID da imagem no CDN | Página original |
|---|---|---|---|
| hero-steak.jpg | Tim Toomey | photo-1600891964092-4316c288032e | https://unsplash.com/photos/grilled-meat-on-white-ceramic-plate-pe9dvM1rQkM |
| dining-room.jpg | Tanja Tepavac | photo-1766832255363-c9f060ade8b0 | https://unsplash.com/photos/elegant-dining-tables-set-in-a-cozy-restaurant-interior-jSH-7IjJVsQ |
| seafood-chowder.jpg | Do mee | photo-1560684352-8497838a2229 | https://unsplash.com/photos/clam-and-vegetable-soup-in-white-ceramic-bowl-SH8_JmrsQcw |
| soup-of-the-day.jpg | Fantastic Ordinary | photo-1612031407023-402c2fbdb780 | https://unsplash.com/photos/brown-bread-on-white-ceramic-bowl-qpb2bXDd60I |
| garden-salad.jpg | Nadine Primeau | photo-1540420773420-3366772f4999 | https://unsplash.com/photos/close-up-photo-of-vegetable-salad--ftWfohtjNw |
| seared-trout.jpg | Facundo Luca | photo-1792460238254-692ed9bbceac | https://unsplash.com/photos/pan-seared-trout-fillet-on-plate-uh9CEpBI_LY |
| risotto.jpg | Julien Pianetti | photo-1476124369491-e7addf5db371 | https://unsplash.com/photos/risotto-on-white-ceramic-plate-qIPRTMulc-g |
| cheesecake.jpg | Tharun Thejas | photo-1754908886530-2bf8025e860f | https://unsplash.com/photos/wEihoiArtDs |
| raspberry-tart.jpg | Joydeep Pal | photo-1574198998217-deedebc22a4a | https://unsplash.com/photos/pie-with-raspberry-on-top-SyBVbjY5tFM |
| berry-crumble.jpg | Don Ricardo | photo-1667980971845-37b64d73f264 | https://unsplash.com/photos/a-couple-of-glasses-with-ice-cream-in-them-WjGOFehEQ64 |
| chef-garnishing.jpg | Alfonso Betancourt | photo-1775497950035-38677f62bb3e | https://unsplash.com/photos/chef-meticulously-garnishes-a-gourmet-dish-with-fresh-herbs-u3OOrE2jeHg |
| seared-steak.jpg | Justus Menke | photo-1588168333986-5078d3ae3976 | https://unsplash.com/photos/seared-steak-on-green-salad-62XLglIrTJc |
| chef-sauce.jpg | Urban Gyllström | photo-1663530761401-15eefb544889 | https://unsplash.com/photos/chef-pouring-sauce-over-plated-steak-MaWMfm-HCqQ |
| roasted-fish.jpg | Matouš Brodil | photo-1764150673466-da28d5d5ad5d | https://unsplash.com/photos/whole-roasted-fish-with-potatoes-and-tomatoes-XjhNAOUz4cY |
| table-setting.jpg | Julie Mallet | photo-1751011983324-fe9d30fe9efd | https://unsplash.com/photos/restaurant-table-set-with-wine-glasses-and-cutlery-qKfSyHj1Y20 |
| evening-lights.jpg | Dmitry Spravko | photo-1631615535272-1106aa1b3854 | https://unsplash.com/photos/a-restaurant-with-a-bunch-of-lights-hanging-from-the-ceiling-wrW1mQTja7w |
| wine-glasses.jpg | Ronan | photo-1574966739987-65e38db0f7ce | https://unsplash.com/photos/clear-wine-glasses-on-top-of-dining-table-PCE0T5i4pDI |

**Estado da verificação dos créditos (07/12/2026):** as 17 fotografias foram associadas às respetivas páginas originais do Unsplash. Os ficheiros locais coincidiram por SHA-256 com as imagens de origem; os autores e a indicação de utilização gratuita sob a Unsplash License foram confirmados nas páginas. Nenhuma das 17 entradas estava identificada como Unsplash+. O crédito de `cheesecake.jpg` foi corrigido para Tharun Thejas. Os IDs do CDN identificam as imagens e não devem ser usados como IDs das páginas; utilize os links da coluna Página original.

O logótipo (`images/logo.svg`) foi criado para este projeto.

## 6. Aviso

The Dublin Table é um restaurante fictício criado para um projeto universitário de UI/UX. Nomes, pratos, preços, morada, telefone, email e horários são apenas ilustrativos.

## 7. Publicar gratuitamente (link público)

O site é estático (só HTML, CSS, JavaScript e imagens), por isso qualquer alojamento gratuito serve. Duas opções simples:

**Netlify Drop (a mais rápida, sem instalar nada)**
1. Crie uma conta gratuita em netlify.com.
2. Abra a página **Netlify Drop** (app.netlify.com/drop).
3. Arraste a pasta `the-dublin-table` (descompactada) para a janela.
4. Em segundos recebe um link público (por exemplo `https://nome-aleatorio.netlify.app`). Em **Site settings → Change site name** pode escolher um nome mais bonito.
5. Para atualizar, arraste a pasta de novo.

**GitHub Pages**
1. Crie um repositório público no GitHub e carregue todos os ficheiros (o `index.html` tem de ficar na raiz do repositório).
2. **Settings → Pages → Deploy from a branch → main / (root) → Save**.
3. Após alguns minutos o link fica `https://SEU-UTILIZADOR.github.io/NOME-DO-REPOSITORIO/`.

Depois de publicar, abra o link num telemóvel e num computador diferentes para confirmar que as cinco páginas e as fotografias aparecem.

## 8. Correções e testes desta revisão — 7 de dezembro de 2026

Alterados apenas `js/script.js`, `contact.html`, `css/style.css` e este README. As cinco páginas, as 17 fotografias, o logótipo, os pratos, os preços e as demais funcionalidades foram preservados. As páginas continuam em inglês britânico.

### Alterações

1. **Resumo de erros sincronizado:** depois da primeira tentativa, cada edição revalida os campos e atualiza o resumo. Erros resolvidos são removidos; ao resolver todos, o resumo desaparece. Se um campo voltar a ficar inválido, o erro reaparece. Durante a digitação, o foco permanece no campo. Labels, `aria-describedby`, `aria-invalid`, resumo com `role="alert"` e links de foco foram mantidos. O resumo só é reconstruído quando suas mensagens mudam, evitando atualizações redundantes. Após uma confirmação, inicia-se uma nova tentativa sem erros prematuros.
2. **Demonstração explícita:** aviso antes dos campos, associado ao formulário por `aria-describedby`; introdução ajustada; título “Try the contact form”; botão “Check message”. A confirmação continua informando que nenhuma mensagem foi enviada. Nenhum serviço de envio foi implementado.
3. **Texto ampliado:** grelha dos pratos com mínimo em `rem` e número adaptável de colunas; títulos e preços podem ocupar linhas separadas e palavras longas podem quebrar quando necessário. O cabeçalho e a navegação também podem quebrar linha para evitar transbordamento com texto ampliado. Cores, tipografia, fotografias e espaçamento base foram mantidos.

### Testes executados

Ambiente: Chromium 156.0.8078.79 em Linux, Playwright headless e servidor HTTP local.

- Cinco páginas em **390, 768 e 1280 px**, altura de 900 px: sem deslocamento horizontal, erros JavaScript ou imagens quebradas nos carregamentos verificados.
- Home e Menu com `html { font-size: 200% }` em **390, 768 e 1280 px**: largura do documento igual à largura da janela, sem transbordamento horizontal.
- Formulário nas três larguras: campos vazios, nome curto, e-mail inválido e mensagem curta; resumo reduzido de 3 → 2 → 1 → 0 erros enquanto os campos são corrigidos; reaparecimento ao invalidar novamente; foco preservado; links do resumo; confirmação demonstrativa e reinício.
- Navegação por teclado com Tab/Shift+Tab, skip link, Enter e Esc. Menu móvel abre/fecha; foco retorna ao botão ao fechar com Esc.
- **150 cliques** nos links de cabeçalho e rodapé e **36 cliques** nos botões de navegação, com destinos corretos.
- Galeria: seis fotografias nas três larguras (**18 aberturas**), abertura com Enter, fechamento com Esc/Close e retorno do foco. Clique no fundo externo também verificado a 390 px.
- **axe-core 4.14.1:** 15 análises de páginas e três estados adicionais a 390 px (diálogo, formulário inválido e confirmação). **Zero violações automáticas** nas regras executadas de WCAG A/AA e boas práticas. Esse resultado não certifica conformidade integral.
- Verificações complementares: cinco páginas a 320 px e ensaio de espaçamento de texto a 1280 px sem deslocamento horizontal.

### Limitações

Safari, VoiceOver, aparelhos reais, zoom nativo de 200%/400%, alojamento público e anúncios efetivos de leitores de ecrã não foram testados. A abertura direta por `file://` não foi validada; o navegador gerenciado bloqueou esse protocolo na auditoria anterior. Lighthouse não foi executado; foi utilizado axe-core. Os créditos das fotografias continuam pendentes de confirmação, conforme a secção 5. Os testes não equivalem a certificação WCAG 2.2 AA.

## 9. Como testar no MacBook

- **Safari:** duplo clique em `index.html`. Para o Tab chegar a todos os links no Safari: Safari → Definições → Avançado → "Premir Tab para realçar cada item numa página".
- **VS Code:** File → Open Folder → `the-dublin-table`. Para ver as alterações ao guardar, instale a extensão Live Server (secção 2).
- **Teclado:** use Tab / Shift + Tab, Enter, Esc. Confirme que vê sempre onde está o foco, que o primeiro Tab mostra "Skip to main content" e que a galeria abre e fecha só com o teclado.
- **VoiceOver:** Cmd + F5 liga e desliga. Use Ctrl + Option + setas para navegar, e o rotor (Ctrl + Option + U) para ver a lista de títulos e links. Teste o formulário com campos vazios.
- **Lighthouse:** abra o site no Chrome (de preferência via Live Server ou pelo link público), F12 → separador Lighthouse → Accessibility → Analyze. Repita em cada página.

## 10. Website builder

O enunciado menciona uma ferramenta de construção de websites. Este projeto contém HTML/CSS/JavaScript; confirme com o professor se essa implementação é aceite. As correções desta revisão preservam o website existente e não exigiram reconstrução. A aceitação acadêmica e a qualidade da apresentação não podem ser determinadas pelos testes técnicos.
