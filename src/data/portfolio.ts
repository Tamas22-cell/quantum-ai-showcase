export type PortfolioLink = {
  label: string;
  href: string;
  placeholder: boolean;
};

export type Project = {
  index: string;
  title: string;
  description: string;
  tags: string[];
  link: PortfolioLink;
};

export const portfolio = {
  name: "Tamás Németh",
  brand: "Quantum AI Lab",
  role: "AI & Quantum Computing Researcher",
  intro:
    "Exploring intelligent agents, computational finance, and quantum algorithms at the boundary between research and practical systems.",
  navigation: [
    { label: "Publications", href: "#publications" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Research", href: "#research" },
    { label: "AI Lab", href: "/lab/ai" },
    { label: "Quantum Lab", href: "#quantum-lab" },
    { label: "Crypto Intelligence", href: "/lab/crypto-intelligence" },
    { label: "Geopolitics Intelligence", href: "/lab/geopolitics-intelligence" },
    { label: "Credentials", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ],
  disciplines: ["AI agents", "Python", "Blockchain", "Quantitative finance", "Quantum computing"],
  about: [
    "I investigate how autonomous AI systems can reason, coordinate, and operate within verifiable digital environments.",
    "My interests connect Python engineering, blockchain systems, quantitative finance, and quantum computing—with an emphasis on rigorous, maintainable experimentation.",
  ],
  projects: [
    {
      index: "01",
      title: "AI Multi-Agent Financial Research Platform",
      description:
        "A deployed multi-agent financial research system combining macro, technical, crypto, sentiment, news, risk and market-analysis workflows.",
      tags: ["Python", "Multi-agent AI", "Financial research"],
      link: {
        label: "Open live project",
        href: "https://ai-multi-agent-financial-research-p.vercel.app",
        placeholder: false,
      },
    },
    {
      index: "02",
      title: "Quantum Finance Lab",
      description:
        "A deployed hybrid quantum-classical finance research environment covering QAOA, VQE, QML, Qiskit and quantitative market analysis.",
      tags: ["Qiskit", "QAOA", "Quantum finance"],
      link: {
        label: "Open live project",
        href: "https://quantumfinancelab.vercel.app",
        placeholder: false,
      },
    },
    {
      index: "03",
      title: "Quantum Portfolio Optimizer",
      description:
        "A deployed hybrid portfolio-optimization research project using real market data, QUBO formulation, QAOA and Qiskit.",
      tags: ["Qiskit", "QAOA", "Portfolio optimization"],
      link: {
        label: "Open live project",
        href: "https://quantum-portfolio-optimizer-ej1s.vercel.app",
        placeholder: false,
      },
    },
  ] satisfies Project[],
  research: [
    {
      code: "QAOA",
      title: "Quantum Approximate Optimization",
      description:
        "Studying variational approaches to combinatorial optimization and portfolio construction.",
      href: "/lab/qaoa",
    },
    {
      code: "VQE",
      title: "Variational Quantum Eigensolver",
      description: "Exploring variational circuits and the classical–quantum optimization loop.",
      href: "/lab/vqe",
    },
    {
      code: "QISKIT",
      title: "Quantum Software Workflows",
      description:
        "Building reproducible experiments and examining hardware-aware execution patterns with Qiskit.",
      href: "https://quantum-ai-showcase.vercel.app/lab/qiskit",
    },
    {
      code: "HYBRID",
      title: "Hybrid Algorithms",
      description:
        "Investigating where classical and quantum methods can be composed into practical research workflows.",
      href: "/lab/arena",
    },
  ],
  certifications: [
    {
      title: "IBM Data Science",
      detail: "IBM / Coursera · Professional Certificate · 12 courses · Issued Dec 31, 2026",
      verified: false,
      href: "https://www.coursera.org/verify/professional-cert/SFK9VTI995WJ",
      programHref: "https://www.coursera.org/professional-certificates/ibm-data-science",
    },
    {
      title: "IBM Generative AI Engineering",
      detail: "IBM / Coursera · Professional Certificate · 16 courses · Issued May 15, 2026",
      verified: false,
      href: "https://www.coursera.org/verify/professional-cert/ODVD4H19PSSY",
      previewHref: "/certificates/ibm-generative-ai-engineering.webp",
      programHref: "https://www.ibm.com/new/training/invest-in-your-ai-career-with-three-new-ibm-professional-certificates-on-coursera",
    },
    {
      title: "Professional Certificate in Quantum Computing",
      detail:
        "Heisenberg Institute for AI and Quantum Computing · Issued Dec 15, 2025 · Credential ID HI-2025-NT9482",
      verified: false,
      href: "/certificate/heisenberg",
      programHref: "https://heisenberginstitute.com/",
    },
    {
      title: "Professional Diploma in Quantum Computing & Programming",
      detail: "University of Galway · December 2026 · NFQ Level 9 (as stated on submitted document; not independently verified)",
      verified: false,
      href: "/certificate/galway",
      programHref: "https://www.universityofgalway.ie/",
    },
    {
      title: "39: Predictive Modeling with Python",
      detail:
        "CodeSignal / edX · Verified Certificate · Issued Dec 25, 2026 · Credential ID c919b322f2cc48f890627699d05bf39c",
      verified: true,
      href: "https://courses.edx.org/certificates/c919b322f2cc48f890627699d05bf39c",
    },
    {
      title: "235: Playing Games with Reinforcement Learning",
      detail:
        "CodeSignal / edX · Verified Certificate · Issued Dec 23, 2026 · Credential ID fe574e777d3f42cca40ed1cb16554db6",
      verified: true,
      href: "https://courses.edx.org/certificates/fe574e777d3f42cca40ed1cb16554db6",
    },
    {
      title: "CD0223EN: Monitoring and Observability for Application Developers",
      detail:
        "IBM / edX · Verified Certificate · Issued Nov 14, 2026 · Credential ID 9acadc313fe9437e8894d3426e79869e",
      verified: true,
      href: "https://courses.edx.org/certificates/9acadc313fe9437e8894d3426e79869e",
      badgeHref: "https://www.credly.com/badges/889781a1-60e3-4056-9161-f64758b21525/public_url",
    },
    {
      title: "CC0201EN: Introduction to Containers, Kubernetes and OpenShift",
      detail:
        "IBM / edX · Verified Certificate · Issued Nov 7, 2026 · Credential ID cf70804afad7400d93bee02ab9531519",
      verified: true,
      href: "https://courses.edx.org/certificates/cf70804afad7400d93bee02ab9531519",
      badgeHref: "https://www.credly.com/badges/25baac33-1491-4ec3-ae09-7164065fc1cf/public_url",
      pdfHref: "/certificates/ibm-cc0201en-certificate.pdf",
    },
    {
      title: "AI0224EN: RAG: Vector Databases and Retrievers",
      detail:
        "IBM / edX · Verified Certificate · Issued Nov 5, 2026 · Credential ID e774cb7b718f4117b64c0c63cf49dc43",
      verified: true,
      href: "https://courses.edx.org/certificates/e774cb7b718f4117b64c0c63cf49dc43",
      badgeHref: "https://www.credly.com/badges/d051769e-0d2a-485f-b148-a6a8ae030470/public_url",
    },
    {
      title: "CS109xb: Introduction to Neural Networks and Deep Learning with Python",
      detail:
        "HarvardX / edX · Verified Certificate · Issued Oct 22, 2026 · Credential ID 7c7c45833a9d47cea3a7e2343d92694e",
      verified: true,
      href: "https://courses.edx.org/certificates/7c7c45833a9d47cea3a7e2343d92694e",
    },
    {
      title: "QCS13000: Quantum Computer Systems Design III: Working with Noisy Systems",
      detail:
        "UChicagoX / edX · Verified Certificate · Issued Oct 15, 2026 · Credential ID f4352aa537c64236a0dab42693c87941",
      verified: true,
      href: "https://courses.edx.org/certificates/f4352aa537c64236a0dab42693c87941",
    },
    {
      title: "Development and Applications of Germanium Quantum Technologies",
      detail:
        "DelftX / edX · Verified Certificate · Issued Sep 2026 · Credential ID c7a7a5d0baf54375b6b2523afbdbb856",
      verified: true,
      href: "https://courses.edx.org/certificates/c7a7a5d0baf54375b6b2523afbdbb856",
    },
    {
      title: "Implementing AI Algorithms from Scratch",
      detail:
        "CodeSignal / edX · Verified Certificate · Issued Oct 1, 2026 · Credential ID bc2ee34632334473ac2ccec9a1207cc1",
      verified: true,
      href: "https://courses.edx.org/certificates/bc2ee34632334473ac2ccec9a1207cc1",
    },
    {
      title: "QCST1x: Machine Learning for Semiconductor Quantum Devices",
      detail:
        "DelftX / edX · Verified Certificate · Issued Oct 1, 2026 · Credential ID 94853a5f91cf4416bc459a5230d08fb4",
      verified: true,
      href: "https://courses.edx.org/certificates/94853a5f91cf4416bc459a5230d08fb4",
    },
    {
      title:
        "QCS11000: Quantum Computer Systems Design I: Intro to Quantum Computation and Programming",
      detail:
        "UChicagoX / edX · Verified Certificate · Issued Oct 5, 2026 · Credential ID 9569d436daf54c88a04cecb5d540d9b8",
      verified: true,
      href: "https://courses.edx.org/certificates/9569d436daf54c88a04cecb5d540d9b8",
    },
    {
      title: "CS109xa: Machine Learning and AI with Python",
      detail:
        "HarvardX / edX · Verified Certificate · Issued Oct 7, 2026 · Credential ID d5ae76d59b144650b763fff41bef45fd",
      verified: true,
      href: "https://courses.edx.org/certificates/d5ae76d59b144650b763fff41bef45fd",
    },
    {
      title: "QCS12000: Quantum Computer Systems Design II: Principles of Quantum Architecture",
      detail:
        "UChicagoX / edX · Verified Certificate · Issued Oct 10, 2026 · Credential ID 5864184ee20c43689086dd710789f4c0",
      verified: true,
      href: "https://courses.edx.org/certificates/5864184ee20c43689086dd710789f4c0",
    },
    {
      title: "OXFALG01: Finance Fundamentals: Classical and Behavioural Finance",
      detail:
        "Saïd Business School, University of Oxford / edX · Verified Certificate · Issued Oct 13, 2026 · Credential ID 8241f7eefc1f4e538d1a21cd978f2162",
      verified: true,
      href: "https://courses.edx.org/certificates/8241f7eefc1f4e538d1a21cd978f2162",
    },
  ],
  social: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/tamas-nemeth-8820a6a5/",
      placeholder: false,
    },
    { label: "GitHub", href: "https://github.com/Tamas22-cell", placeholder: false },
  ] satisfies PortfolioLink[],
} as const;
