PORTFOLIO — LEONARDO CUNHA DA ROCHA

Site estático em HTML, CSS e JavaScript, preparado para publicação no GitHub Pages.

ESTRUTURA
- index.html: página única, navegação, projetos, currículo e detalhes em diálogos.
- assets/css/main.css: identidade visual, layout responsivo e regras de impressão.
- assets/js/main.js: filtros de projeto, menu móvel, diálogos e impressão.
- assets/images/: retrato autorizado e ilustrações vetoriais autorais dos projetos.
- assets/fonts/: Manrope e DM Mono em WOFF2 local, com licença SIL OFL.

PUBLICAÇÃO NO GITHUB PAGES
1. Publique os arquivos deste diretório em um repositório GitHub.
2. Em Settings > Pages, escolha a branch e a pasta raiz como origem.
3. Aguarde a publicação indicada pelo GitHub Pages.

Os caminhos de imagens, fontes, estilos e scripts são relativos para funcionar no
domínio de usuário e em páginas de projeto. O site não exige build nem serviços
externos para renderizar.

DESENVOLVIMENTO LOCAL
Abra index.html diretamente ou inicie um servidor estático neste diretório:

  python3 -m http.server 8000

O currículo pode ser impresso ou salvo como PDF pelo botão "Imprimir CV". Na janela
de impressão, selecione papel A4 e ative os gráficos de fundo se desejar preservar
os destaques de cor.

PRIVACIDADE
O .gitignore exclui os documentos-fonte em "portifilo links/", inclusive currículo,
foto original e READMEs brutos. Apenas o retrato copiado para assets/images/ é usado
no site. Cases privados são apresentados sem contexto organizacional ou links de
repositório.

CRÉDITO DO TEMPLATE
Estrutura originalmente baseada em Dopetrope, de HTML5 UP, adaptada sob Creative
Commons Attribution 3.0 Unported. Consulte LICENSE.txt para os termos da licença.