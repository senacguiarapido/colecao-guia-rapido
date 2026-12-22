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
    descricao: "Cadernos de estudos da UC3 — Desenvolver algoritmos, com fundamentos, prática guiada e revisão autônoma em Portugol e Python.",
    status: "disponivel",
    icone: "DS",
    cor: "laranja"
  },
  {
    "id": "aprendizagem-supermercados",
    "segmento": "Gestão e Comércio",
    "curso": "Aprendizagem Profissional e Qualificação em Serviços de Supermercados",
    "colecao": "Simuladores de Supermercados",
    "descricao": "Prática profissional em atendimento, frente de caixa, categorização, estoque e reposição.",
    "status": "disponivel",
    "icone": "AS",
    "cor": "verde"
  },
  {
    "id": "tecnicas-supermercados",
    "segmento": "Gestão e Comércio",
    "curso": "Técnicas de Operações de Supermercados",
    "colecao": "Simuladores de Supermercados",
    "descricao": "Atividades interativas para treinar operações de loja, PDV, organização de produtos e controle de estoque.",
    "status": "disponivel",
    "icone": "TS",
    "cor": "verde"
  },
  {
    "id": "seguranca-digital",
    "segmento": "Tecnologia da Informação",
    "curso": "Segurança Digital no Mundo Virtual",
    "colecao": "Oficinas de Tecnologia",
    "descricao": "Oficina de 8 horas para reconhecer golpes, proteger contas e dados pessoais e tomar decisões seguras no cotidiano digital.",
    "status": "disponivel",
    "icone": "SD",
    "cor": "roxo"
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
  },
  {
    "id": "tds-uc3-portugol-v1",
    "cursoId": "tds",
    "assunto": "UC3 · Portugol / VisuAlg",
    "formato": "PDF",
    "titulo": "UC3 — Volume 1: Lógica e Portugol",
    "descricao": "41 páginas. Pensamento algorítmico, VisuAlg 3.0, decisões, repetições, vetores, matrizes, funções e procedimentos, com projeto prático e exercícios.",
    "palavras": "desenvolver algoritmos lógica programação Portugol Visualg pseudocódigo condicionais laços vetores matrizes funções procedimentos projeto distribuidora caderno estudos volume 1",
    "autor": "Professor Wilton Ramos",
    "arquivo": "materiais/tds/uc3/uc3-caderno-estudos-vol-1-portugol-visualg.pdf",
    "ordem": 7,
    "data": "2026-12-21",
    "simbolo": "AL",
    "cor": "azul"
  },
  {
    "id": "tds-uc3-python-v2",
    "cursoId": "tds",
    "assunto": "UC3 · Python / VS Code",
    "formato": "PDF",
    "titulo": "UC3 — Volume 2: Python e VS Code",
    "descricao": "42 páginas. Ambiente de desenvolvimento, entrada de dados, condicionais, repetições, listas, matrizes, funções, escopo e projeto prático, com exercícios e revisão.",
    "palavras": "desenvolver algoritmos lógica programação Python VS Code Visual Studio Code input isdecimal condicionais loops listas matrizes funções escopo protótipo clientes projeto distribuidora caderno estudos volume 2",
    "autor": "Professor Wilton Ramos",
    "arquivo": "materiais/tds/uc3/uc3-caderno-estudos-vol-2-python-vs-code.pdf",
    "ordem": 8,
    "data": "2026-12-21",
    "simbolo": "PY",
    "cor": "laranja"
  },
  {
    "id": "sim-pdv-categorizacao",
    "cursoIds": [
      "aprendizagem-supermercados",
      "tecnicas-supermercados"
    ],
    "assunto": "PDV e categorização",
    "formato": "Simulador",
    "titulo": "PDV e Categorização de Produtos",
    "descricao": "Aprenda a classificar produtos por departamentos, simule vendas no caixa, aplique descontos e teste o conhecimento em um quiz.",
    "palavras": "supermercado frente caixa ponto de venda categorias departamento classificação produtos compras cupom desconto quiz comércio",
    "arquivo": "materiais/supermercados/pdv-categorizacao.html",
    "ordem": 9,
    "data": "2026-12-22",
    "simbolo": "PDV",
    "cor": "verde"
  },
  {
    "id": "sim-mercado-escola",
    "cursoIds": [
      "aprendizagem-supermercados",
      "tecnicas-supermercados"
    ],
    "assunto": "Operações de supermercado",
    "formato": "Simulador",
    "titulo": "Mercado Escola — Simulador de Supermercado",
    "descricao": "Pratique cadastro de produtos, controle de estoque, abertura e fechamento de caixa, vendas e pagamentos simulados.",
    "aviso": "Use exclusivamente nome, senha e dados fictícios. O arquivo de exportação pode conter a senha de treinamento.",
    "palavras": "supermercado caixa PDV login cadastro produtos estoque vendas fechamento pagamentos código de barras mercado escola",
    "arquivo": "materiais/supermercados/mercado-escola.html",
    "ordem": 10,
    "data": "2026-12-22",
    "simbolo": "ME",
    "cor": "laranja"
  },
  {
    "id": "sim-repositor-inteligente",
    "cursoIds": [
      "aprendizagem-supermercados",
      "tecnicas-supermercados"
    ],
    "assunto": "Reposição e estoque",
    "formato": "Simulador",
    "titulo": "Repositor Inteligente",
    "descricao": "Simule a rotina do repositor e do líder: tarefas prioritárias, gôndolas, controle de estoque e registro de ocorrências.",
    "aviso": "Utilize dados fictícios ou o acesso de demonstração.",
    "palavras": "supermercado reposição repositor estoque gôndolas prateleiras tarefas validade ocorrências liderança setor",
    "arquivo": "materiais/supermercados/repositor-inteligente.html",
    "ordem": 11,
    "data": "2026-12-22",
    "simbolo": "RI",
    "cor": "roxo"
  },
  {
    "id": "seguranca-digital-caderno-2027",
    "cursoId": "seguranca-digital",
    "assunto": "Segurança Digital",
    "formato": "PDF",
    "titulo": "Segurança Digital no Mundo Virtual — Caderno de Estudos",
    "descricao": "25 páginas. Conceitos e práticas da oficina de 8 horas: phishing, golpes com Pix e WhatsApp, senhas, autenticação, privacidade, LGPD e resposta a incidentes, com exercícios e checklist.",
    "palavras": "segurança digital cibersegurança oficina phishing malware ransomware engenharia social golpes pix whatsapp qr code deepfake senha passkey autenticação LGPD privacidade backup rede social internet proteção",
    "autor": "Professor Wilton Ramos",
    "arquivo": "materiais/seguranca-digital/caderno-de-estudos-2027.pdf",
    "ordem": 12,
    "data": "2026-12-22",
    "simbolo": "SD",
    "cor": "roxo"
  },
  {
    "id": "seguranca-digital-detetive",
    "cursoId": "seguranca-digital",
    "assunto": "Segurança Digital",
    "formato": "Simulador",
    "titulo": "Detetive Digital — Você cairia nesse golpe?",
    "descricao": "Investigue 10 situações fictícias, reconheça sinais de segurança e risco, escolha condutas seguras, receba feedback e acompanhe o desempenho em 30 pontos.",
    "aviso": "Simulação educativa: não use dados pessoais. Nenhum link de golpe, pagamento real ou arquivo executável é disponibilizado.",
    "palavras": "segurança digital cibersegurança oficina detetive laboratório phishing golpe sms whatsapp pix qr code deepfake malware ransomware senhas autenticação lgpd wi-fi resposta incidente",
    "autor": "Professor Wilton Ramos",
    "arquivo": "materiais/seguranca-digital/detetive-digital.html",
    "ordem": 13,
    "data": "2026-12-22",
    "simbolo": "DD",
    "cor": "azul"
  }
];
