// Dados mock do feed. Em um app real viriam de uma API (o repo-base da DIO
// usa json-server + db.json). Aqui ficam locais para o protótipo rodar sem back-end.
// Cada item traz também `sobre` e `topicos` para a página de detalhe (/conteudo/:id).
const conteudos = [
  {
    id: 1,
    categoria: "Front-end",
    emoji: "⚛️",
    cor: "linear-gradient(135deg, #61dafb 0%, #2d7ff9 100%)",
    titulo: "Formação React Developer",
    descricao: "Componentes, hooks, styled-components e projetos reais do zero ao deploy.",
    aulas: 42,
    horas: "12h",
    sobre:
      "Uma jornada completa por React moderno: você aprende a pensar em componentes, dominar hooks, estilizar com styled-components e conectar tudo a APIs, construindo projetos reais e prontos para o portfólio.",
    topicos: ["Componentes e props", "Hooks (useState, useEffect, custom)", "React Router e Context API", "Consumo de APIs e deploy"],
  },
  {
    id: 2,
    categoria: "Dados",
    emoji: "🐍",
    cor: "linear-gradient(135deg, #ffd43b 0%, #ff922b 100%)",
    titulo: "Python para Data Science",
    descricao: "Pandas, NumPy e visualização de dados para análises do mundo real.",
    aulas: 36,
    horas: "10h",
    sobre:
      "Do básico da linguagem à análise de dados na prática. Você manipula grandes bases com Pandas e NumPy, cria visualizações e extrai insights que apoiam decisões de negócio.",
    topicos: ["Fundamentos de Python", "Pandas e NumPy", "Limpeza e transformação de dados", "Visualização com Matplotlib"],
  },
  {
    id: 3,
    categoria: "Back-end",
    emoji: "☕",
    cor: "linear-gradient(135deg, #f97316 0%, #b91c1c 100%)",
    titulo: "Java e Spring Boot",
    descricao: "APIs REST robustas, JPA e boas práticas para o mercado corporativo.",
    aulas: 48,
    horas: "15h",
    sobre:
      "Construa APIs REST profissionais com Spring Boot. Você aprende injeção de dependência, persistência com JPA/Hibernate, segurança e as boas práticas mais valorizadas no mercado corporativo.",
    topicos: ["Spring Boot e injeção de dependência", "APIs REST", "JPA / Hibernate", "Spring Security e testes"],
  },
  {
    id: 4,
    categoria: "IA",
    emoji: "🤖",
    cor: "linear-gradient(135deg, #5d2de0 0%, #d6409f 100%)",
    titulo: "IA Generativa na Prática",
    descricao: "LLMs, engenharia de prompt e RAG para criar aplicações inteligentes.",
    aulas: 24,
    horas: "8h",
    sobre:
      "Entenda como os grandes modelos de linguagem funcionam e coloque-os para trabalhar. Você pratica engenharia de prompt, RAG e integra IA a aplicações reais com responsabilidade.",
    topicos: ["Fundamentos de LLMs", "Engenharia de prompt", "RAG (busca aumentada)", "Integração via API"],
  },
  {
    id: 5,
    categoria: "DevOps",
    emoji: "🐳",
    cor: "linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)",
    titulo: "Docker & Kubernetes",
    descricao: "Containerize e orquestre aplicações prontas para escalar na nuvem.",
    aulas: 30,
    horas: "9h",
    sobre:
      "Leve suas aplicações para a nuvem com confiança. Você aprende a containerizar com Docker, orquestrar com Kubernetes e montar pipelines que escalam sob demanda.",
    topicos: ["Imagens e containers Docker", "Docker Compose", "Pods, Services e Deployments", "Escalabilidade e CI/CD"],
  },
  {
    id: 6,
    categoria: "Fundamentos",
    emoji: "🎨",
    cor: "linear-gradient(135deg, #22c55e 0%, #14b8a6 100%)",
    titulo: "HTML, CSS & JavaScript",
    descricao: "A base essencial da web moderna, com layouts responsivos e interatividade.",
    aulas: 54,
    horas: "18h",
    sobre:
      "A base sólida de todo dev web. Você domina HTML semântico, CSS responsivo (Flexbox e Grid) e JavaScript moderno para criar páginas bonitas, acessíveis e interativas.",
    topicos: ["HTML semântico", "CSS: Flexbox e Grid", "JavaScript (ES6+)", "Responsividade e acessibilidade"],
  },
];

export default conteudos;
