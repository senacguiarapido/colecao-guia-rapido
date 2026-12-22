# Guia de manutenção — Portal Didático SENAC CEP/SAJ

O portal é um site estático hospedado no GitHub Pages. Esta versão usa HTML, CSS e JavaScript sem servidor adicional, instalação de pacotes ou login do estudante. O catálogo é independente da interface.

## Estrutura em produção (branch gh-pages)

- **index.html:** página inicial, navegação, acervo e informações sobre o projeto.
- **portal/catalogo.js:** cadastro central de cursos, coleções e materiais. É o arquivo que normalmente precisa ser atualizado.
- **portal/estilo.css:** identidade visual, layout e responsividade.
- **portal/site.js:** pesquisa, filtros, cartões, reprodução de vídeo e links para simuladores.
- **materiais/supermercados/**: simuladores HTML compartilhados pelos cursos de supermercados.
- **pdf/** e **videos/**: arquivos da coleção original (mantidos nos mesmos endereços).
- **operador-de-computador/** e **projeto/**: páginas de referência do projeto original, preservadas.
- **backup-portal-mkdocs-2026-12-21:** branch de segurança com o portal original completo.

Não execute `mkdocs gh-deploy` sobre essa branch: o MkDocs pode substituir os arquivos desta nova interface. A própria branch gh-pages é agora o código-fonte e a publicação do portal. O histórico Git mantém as versões.

## Publicar novos materiais

1. Revise o PDF/vídeo e confirme a autorização para disponibilizá-lo publicamente, incluindo imagens, dados pessoais, autoria e direitos de publicação. Não publique notas, listas de estudantes, senhas ou dados pessoais não autorizados.
2. Defina segmento, curso, assunto, título, formato, descrição e autoria. Prefira nomes de arquivo minúsculos, sem acentos ou espaços.
3. Na branch **gh-pages**, envie o arquivo para uma pasta adequada. Por exemplo: `materiais/tds/uc3/caderno-python.pdf`. Não altere os endereços existentes.
4. Edite `portal/catalogo.js`. Se o curso não existir, acrescente um objeto a `PORTAL_CURSOS`; ao publicar o primeiro material de um curso, mude seu status para `disponivel`.
5. Atualize a versão do parâmetro `?v=` de `portal/catalogo.js` no `index.html` (por exemplo, `?v=20261221-uc3`) para evitar que navegadores usem um catálogo antigo em cache. Acrescente um objeto a `PORTAL_MATERIAIS`, com ID único, cursoId correspondente (ou `cursoIds`, para múltiplos cursos), formato e endereço exato. Exemplo ilustrativo (não cadastrar enquanto o arquivo não existir):

```js
{
  id: "tds-uc3-python-01",
  cursoId: "tds",
  assunto: "UC3 · Python",
  formato: "PDF",
  titulo: "Caderno de estudos — Python",
  descricao: "Conceitos e exercícios da UC3.",
  palavras: "lógica programação Python algoritmos",
  autor: "Docente responsável",
  arquivo: "materiais/tds/uc3/caderno-python.pdf",
  ordem: 10,
  data: "2026-12-21",
  simbolo: "PY",
  cor: "azul"
}
```

6. Salve por commit. Aguarde a publicação do GitHub Pages, abra o portal, pesquise pelo título, leia/baixe o PDF ou reproduza o vídeo e teste também em celular.
7. Se precisar corrigir um cadastro, altere o mesmo objeto sem trocar seu ID.

## Simuladores e materiais compartilhados

Use `formato: "Simulador"` para uma atividade HTML autocontida. O portal oferece abertura em nova aba e, para arquivos internos, download do HTML. Para que o mesmo recurso apareça em dois cursos sem duplicar o arquivo nem a contagem do acervo, use `cursoIds: ["aprendizagem-supermercados", "tecnicas-supermercados"]` no lugar de `cursoId`. A pesquisa, os filtros e os totais são calculados sobre esse cadastro único. Caso o simulador use dados fictícios ou tenha limitações importantes, descreva-as no campo opcional `aviso`. Examine o HTML e JavaScript antes de publicar conteúdo interativo; não solicite dados reais de alunos nem senhas institucionais. Atualize também `?v=` do `site.js` e `estilo.css` no `index.html` quando alterar esses arquivos.

## Vídeos e limites

Para vídeos grandes, prefira a plataforma institucional autorizada com link de visualização pública, ou disponibilize MP4 otimizado. O player interno aceita endereços diretos para arquivos de vídeo; plataformas de vídeo com páginas de reprodução podem ser cadastradas como formato "Link". Não use links que exijam credenciais se a intenção for acesso público. Consulte [os limites do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

## Curadoria permanente

- Estabelecer uma pessoa responsável ou pequena equipe editorial para receber e revisar materiais.
- Preservar autoria, créditos, versão e o caráter pedagógico do trabalho.
- Evitar publicar dados pessoais e materiais protegidos sem autorização.
- Manter uma cópia de segurança dos arquivos e uma rotina de verificação de links.
- A publicação de conteúdo por parte dos docentes deve ocorrer por meio da curadoria e da conta GitHub autorizada. Não há painel público de upload nem senhas de administração no site.

## Testar localmente

Após clonar o repositório, use a branch gh-pages e execute na raiz:

```bash
python -m http.server 8000
```

Abra http://localhost:8000. Não é necessário instalar MkDocs. Use Ctrl+C no terminal para interromper o servidor.
