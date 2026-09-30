export const TECH_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'High-performance user interfaces and responsive web architectures.',
    items: [
      { name: 'React.js', level: 'Core', desc: 'Modern SPA development with Hooks and Concurrent Mode.' },
      { name: 'Next.js', level: 'Core', desc: 'Server-side rendering, SSG, and App Router architecture.' },
      { name: 'Vue.js', level: 'Expert', desc: 'Progressive JavaScript framework for reactive UIs.' },
      { name: 'Tailwind CSS', level: 'Core', desc: 'Utility-first CSS framework for rapid responsive design.' },
      { name: 'TypeScript', level: 'Core', desc: 'Typed JavaScript for scalable enterprise frontend applications.' }
    ]
  },
  {
    id: 'backend',
    label: 'Backend',
    description: 'Ultra-fast microservices, APIs, and business logic execution engines.',
    items: [
      { name: 'Node.js', level: 'Core', desc: 'Asynchronous event-driven JavaScript backend runtime.' },
      { name: 'Python (Django/FastAPI)', level: 'Core', desc: 'High-performance Python APIs and AI backend services.' },
      { name: 'PHP (Laravel)', level: 'Expert', desc: 'Robust MVC framework for enterprise web software.' },
      { name: 'Go (Golang)', level: 'Advanced', desc: 'Low-latency concurrency for microservices and trading.' },
      { name: 'GraphQL & REST', level: 'Core', desc: 'Flexible API query and RESTful service architectures.' }
    ]
  },
  {
    id: 'mobile',
    label: 'Mobile',
    description: 'Native and cross-platform mobile apps for iOS and Android.',
    items: [
      { name: 'React Native', level: 'Core', desc: 'Cross-platform native iOS & Android applications.' },
      { name: 'Flutter', level: 'Expert', desc: 'Google UI toolkit for multi-platform compiled apps.' },
      { name: 'Swift (iOS)', level: 'Advanced', desc: 'Native Apple iOS application development.' },
      { name: 'Kotlin (Android)', level: 'Advanced', desc: 'Modern native Android application development.' }
    ]
  },
  {
    id: 'databases',
    label: 'Databases',
    description: 'Relational, NoSQL, and vector database systems.',
    items: [
      { name: 'PostgreSQL', level: 'Core', desc: 'Advanced open-source relational SQL database.' },
      { name: 'MongoDB', level: 'Core', desc: 'Flexible document NoSQL database for modern apps.' },
      { name: 'Redis', level: 'Core', desc: 'In-memory data structure store for caching and pub/sub.' },
      { name: 'Qdrant / Pinecone', level: 'Advanced', desc: 'Vector databases for RAG and AI embeddings.' }
    ]
  },
  {
    id: 'aiml',
    label: 'AI & ML',
    description: 'Generative AI, Large Language Models, and RAG pipelines.',
    items: [
      { name: 'PyTorch & TensorFlow', level: 'Advanced', desc: 'Machine learning and deep neural network training.' },
      { name: 'LangChain & LlamaIndex', level: 'Core', desc: 'Frameworks for building LLM applications and agents.' },
      { name: 'OpenAI & Claude APIs', level: 'Core', desc: 'Enterprise integration of state-of-the-art LLMs.' },
      { name: 'RAG Architecture', level: 'Core', desc: 'Retrieval-Augmented Generation for proprietary data.' }
    ]
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    description: 'Automated CI/CD, Kubernetes, and multi-cloud infrastructure.',
    items: [
      { name: 'AWS (Amazon Web Services)', level: 'Core', desc: 'Enterprise cloud hosting, Lambda, S3, and EC2.' },
      { name: 'Docker & Kubernetes', level: 'Core', desc: 'Containerization and cluster orchestration.' },
      { name: 'CI/CD Pipelines', level: 'Core', desc: 'Automated testing, building, and zero-downtime deployment.' },
      { name: 'Terraform', level: 'Advanced', desc: 'Infrastructure as Code (IaC) automation.' }
    ]
  },
  {
    id: 'automation',
    label: 'Automation',
    description: 'Workflow automation and testing tools.',
    items: [
      { name: 'Cypress & Playwright', level: 'Core', desc: 'End-to-end web application testing.' },
      { name: 'Selenium', level: 'Expert', desc: 'Browser automation and QA testing suite.' },
      { name: 'Zapier & n8n', level: 'Advanced', desc: 'No-code and low-code workflow automation.' }
    ]
  }
];
