/* Edite este arquivo para cadastrar cursos, coleções e materiais.
   Use caminhos relativos à raiz do portal (ex.: pdf/arquivo.pdf).
   Não inclua materiais não autorizados para publicação pública. */
window.PORTAL_CURSOS = [
  {
    id: "operador",
    segmento: "Tecnologia da Informação",
    curso: "Operador de Computador",
    colecao: "Coleção Guia Rápido",
    descricao: "Guias práticos sobre Windows, aplicativos de escritório e segurança digital.",
    status: "disponivel",
    icone: "OC",
    cor: "azul",
    pagina: "operador-de-computador/"
  },
  {
    id: "tds",
    segmento: "Tecnologia da Informação",
    curso: "Técnico em Desenvolvimento de Sistemas",
    colecao: "Cadernos de Estudos",
    descricao: "Espaço preparado para receber cadernos de estudos, atividades de lógica de programação e outros recursos do curso.",
    status: "preparacao",
    icone: "DS",
    cor: "laranja"
  }
];

window.PORTAL_MATERIAIS = [
  {
    id: "guia-windows", cursoId: "operador", assunto: "Windows", formato: "PDF",
    titulo: "Guia Rápido de Windows", descricao: "Navegação no sistema, organização de arquivos e pastas e atalhos úteis para o dia a dia.",
    palavras: "sistema operacional SO arquivos pastas desktop informática básica",
    autor: "Turma de Operador de Computador", arquivo: "pdf/windows.pdf", pagina: "operador-de-computador/windows/", ordem: 1, simbolo: "W", cor: "azul"
  },
  {
    id: "guia-word", cursoId: "operador", assunto: "Word", formato: "PDF",
    titulo: "Guia Rápido de Word", descricao: "Formatação e organização de documentos, sumário automático e atalhos de produtividade.",
    palavras: "Microsoft Office editor texto documentos capa sumário formatação",
    autor: "Turma de Operador de Computador", arquivo: "pdf/word.pdf", pagina: "operador-de-computador/word/", ordem: 2, simbolo: "W", cor: "azul"
  },
  {
    id: "guia-excel", cursoId: "operador", assunto: "Excel", formato: "PDF",
    titulo: "Guia Rápido de Excel", descricao: "Planilhas, fórmulas, gráficos e dicas para organizar informações no ambiente de trabalho.",
    palavras: "Microsoft Office planilhas cálculo gráficos tabelas fórmulas funções",
    autor: "Turma de Operador de Computador", arquivo: "pdf/excel.pdf", pagina: "operador-de-computador/excel/", ordem: 3, simbolo: "X", cor: "verde"
  },
  {
    id: "guia-powerpoint", cursoId: "operador", assunto: "PowerPoint", formato: "PDF",
    titulo: "Guia Rápido de PowerPoint", descricao: "Criação de apresentações, organização visual, animações e atalhos para trabalhar com slides.",
    palavras: "Microsoft Office slides apresentações design animações",
    autor: "Turma de Operador de Computador", arquivo: "pdf/powerpoint.pdf", pagina: "operador-de-computador/powerpoint/", ordem: 4, simbolo: "P", cor: "laranja"
  },
  {
    id: "guia-ciberseguranca", cursoId: "operador", assunto: "Cibersegurança", formato: "PDF",
    titulo: "Guia Rápido de Cibersegurança", descricao: "Segurança digital, senhas, golpes virtuais, privacidade e boas práticas na internet.",
    palavras: "segurança informação phishing golpes privacidade senhas internet redes sociais",
    autor: "Turma de Operador de Computador", arquivo: "pdf/ciberseguranca.pdf", pagina: "operador-de-computador/ciberseguranca/", ordem: 5, simbolo: "CS", cor: "roxo"
  },
  {
    id: "atalhos-windows", cursoId: "operador", assunto: "Windows", formato: "Vídeo",
    titulo: "Atalhos do Windows", descricao: "Tutorial em vídeo desenvolvido pela turma para agilizar o uso do sistema operacional.",
    palavras: "atalhos teclado curso informática sistema operacional SO produtividade",
    autor: "Turma de Operador de Computador", arquivo: "videos/atalhos-windows.mp4", pagina: "videos/", ordem: 6, simbolo: "▶", cor: "azul"
  }
];
