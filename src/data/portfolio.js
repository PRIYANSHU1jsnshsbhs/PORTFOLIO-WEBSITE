/**
 * Centralized portfolio data for Priyanshu Barik.
 * Update placeholder links ('#') below with your live URLs and Resume PDF path.
 */
export const portfolioData = {
  profile: {
    name: 'Priyanshu Barik',
    initials: 'PB',
    headline: 'Software Engineer & Full-Stack Developer',
    subheadline:
      'B.Tech Computer Science at Delhi Technological University (DTU). Building secure, scalable backend systems with Java & Spring Boot, full-stack apps with React, and researching Post-Quantum Cryptography & Blockchain Security.',
    location: 'New Delhi, India',
    email: 'priyanshu.barik76@gmail.com',
    phone: '+91 9560091367',
    resumeUrl: '#', // Replace with '/resume.pdf' (placed in public/resume.pdf) or external URL
    links: {
      github: '#', // Replace with https://github.com/<username>
      linkedin: '#', // Replace with https://linkedin.com/in/<slug>
      codolio: 'https://codolio.com/profile/pr.iyanshu6594',
    },
    quickStats: [
      { label: '9.278 CGPA', detail: 'Top 5%' },
      { label: 'SSR 2026', detail: 'First Author' },
      { label: 'SIH 2025', detail: 'Winner' },
      { label: '1000+ DSA', detail: '1795 LeetCode' },
    ],
  },

  navigation: [
    { label: 'Projects', href: '#projects' },
    { label: 'Research', href: '#research' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ],

  projects: [
    {
      id: 'geowhisper',
      title: 'GeoWhisper',
      subtitle: 'Location-Based Social Discovery',
      timeline: 'Jun 2026 – Present',
      status: 'Active Build',
      architectureTag: 'GEOSPATIAL · SPRING SECURITY',
      summary:
        'Geo-fenced social discovery platform where location-pinned notes unlock strictly within physical proximity and verified social graphs.',
      stack: [
        'Java',
        'Spring Boot',
        'Spring Security',
        'React.js',
        'PostgreSQL',
        'PostGIS',
        'JWT',
        'Mapbox',
      ],
      highlights: [
        'Engineered geo-tagged "whispers" that unlock within a 30m radius, verified server-side via the Haversine formula.',
        'Implemented authentication and authorization with Spring Security, JWT, and BCrypt, gated by a friendship-based visibility model.',
        'Integrated Mapbox GL JS with debounced bounding-box queries; migrating to PostGIS for indexed proximity search.',
      ],
      metrics: [
        { key: 'Unlock Radius', value: '30m server-verified' },
        { key: 'Query Strategy', value: 'Debounced BBox → PostGIS' },
        { key: 'Access Model', value: 'JWT + Friendship ACL' },
      ],
      liveDemoUrl: '#',
      githubUrl: '#',
    },
    {
      id: 'enigmatic',
      title: 'ENIGMATIC',
      subtitle: 'End-to-End Encrypted Chat App',
      timeline: 'May 2026 – Jun 2026',
      status: 'Shipped',
      architectureTag: 'ZERO-PLAINTEXT E2EE · WEBSOCKET',
      summary:
        'Zero-knowledge real-time messaging and voice/video communication platform executing asymmetric encryption entirely inside the browser.',
      stack: [
        'Java',
        'Spring Boot',
        'Spring Security',
        'Spring WebSocket',
        'React.js',
        'MongoDB',
        'RESTful APIs',
        'JWT',
        'LiveKit',
      ],
      highlights: [
        'Secured user messages using client-side RSA-OAEP via the Web Crypto API; the backend stores only ciphertext, never plaintext.',
        'Built RESTful JSON APIs between the React client and Spring Boot backend for per-recipient key exchange.',
        'Implemented JWT authentication, real-time messaging (Spring WebSocket, STOMP, SockJS), and a custom LiveKit JWT service.',
      ],
      metrics: [
        { key: 'Cipher Suite', value: 'Web Crypto RSA-OAEP' },
        { key: 'Transport', value: 'STOMP over SockJS' },
        { key: 'Media Auth', value: 'Custom LiveKit JWT' },
      ],
      liveDemoUrl: '#',
      githubUrl: '#',
    },
    {
      id: 'job-portal',
      title: 'Job Recruitment Portal',
      subtitle: 'Dual-Role RBAC Hiring Platform',
      timeline: 'Oct 2025 – Nov 2025',
      status: 'Shipped',
      architectureTag: 'RELATIONAL MVC · JPA / HIBERNATE',
      summary:
        'Structured recruitment system separating candidate and recruiter workflows under strict role-based access control and ACID relational modeling.',
      stack: [
        'Java',
        'Spring Boot',
        'Spring MVC',
        'Spring Security',
        'Spring Data JPA',
        'Hibernate',
        'PostgreSQL',
      ],
      highlights: [
        'Architected a 2-role job board (Job Seeker vs. Recruiter) with RBAC-gated dashboards using MVC architecture.',
        'Implemented full CRUD for job postings, profiles, and applications, with resume/photo upload and 4-criteria search.',
        'Modeled 4+ relational tables using Spring Data JPA/Hibernate; resolved cascade-deletion and optimistic-locking bugs.',
      ],
      metrics: [
        { key: 'Access Control', value: '2-Role Spring RBAC' },
        { key: 'Schema', value: '4+ JPA/Hibernate Tables' },
        { key: 'Concurrency', value: 'Optimistic Locking Fixed' },
      ],
      liveDemoUrl: '#',
      githubUrl: '#',
    },
  ],

  research: {
    role: 'First Author',
    venues: ['SSR 2026 Main Conference', 'PQC4B 2026 Workshop'],
    paperTitle: 'Quorum Aware Post Quantum Validator Migration in Weighted BFT Blockchains',
    status: 'Accepted at both the PQC4B 2026 Workshop and the SSR 2026 Main Conference.',
    abstractNote:
      'Investigates safe cryptographic transition protocols for weighted Byzantine Fault Tolerant consensus, ensuring quorum intersection and liveness invariants hold while heterogeneous validators migrate from classical signatures to post-quantum schemes.',
    interests: [
      'Post-Quantum Cryptography',
      'Blockchain Security',
      'Cryptography',
      'Quantum Computing',
    ],
    paperUrl: '#', // Replace with proceedings / preprint URL when published
  },

  achievements: [
    {
      id: 'sih-2025',
      title: 'SIH 2025 Winner (Team Leader)',
      metric: '10,000+ Teams',
      year: '2025',
      description:
        'Led a 6-member engineering team to win the Smart India Hackathon among 10,000+\u00A0teams\u00A0nationwide.',
      featured: true,
    },
    {
      id: 'buildwithdelhi',
      title: 'Winner, BuildWithDelhi 2.0',
      metric: '1st / 3,000+',
      year: '2024',
      description:
        'Built the frontend for an object-detection model, placing 1st among 3,000+\u00A0participants.',
      featured: false,
    },
    {
      id: 'dsa-problem-solving',
      title: 'DSA & Problem Solving',
      metric: '1,000+ DSA · 1795',
      year: 'Ongoing',
      description:
        'Solved 1,000+ DSA problems with a LeetCode rating of 1795 (Top 10%). Tracked on Codolio.',
      linkLabel: 'View Codolio Profile',
      linkUrl: 'https://codolio.com/profile/pr.iyanshu6594',
      featured: false,
    },
    {
      id: 'certifications',
      title: 'Verified Certifications',
      metric: 'Core Stack',
      year: '2024–2025',
      description:
        'Completed structured certifications in Spring Boot backend engineering and Data Structures & Algorithms.',
      items: ['Spring Boot', 'Data Structures & Algorithms'],
      featured: false,
    },
  ],

  skills: [
    {
      category: 'Languages',
      items: ['Java', 'C++', 'C', 'JavaScript', 'Solidity', 'Python'],
    },
    {
      category: 'Backend',
      items: [
        'Spring Boot',
        'Spring Framework',
        'Spring MVC',
        'Spring Security',
        'Spring Data JPA',
        'Hibernate ORM',
        'RESTful APIs',
        'JWT',
        'BCrypt',
        'WebSocket',
        'STOMP',
        'SockJS',
      ],
    },
    {
      category: 'Frontend',
      items: ['React.js', 'Tailwind CSS'],
    },
    {
      category: 'Databases',
      items: ['PostgreSQL', 'PostGIS', 'MongoDB', 'SQL'],
    },
    {
      category: 'Cloud & DevOps',
      items: [
        'AWS (EC2, S3, Lambda, IAM, CloudWatch)',
        'Docker',
        'GitHub Actions',
        'Vercel',
        'Linux',
      ],
    },
    {
      category: 'Blockchain',
      items: ['Solidity', 'Foundry', 'Web3.js', 'Hyperledger Fabric', 'IPFS', 'MetaMask'],
    },
    {
      category: 'Tools',
      items: ['Git', 'GitHub', 'Maven', 'Postman', 'IntelliJ IDEA', 'VS Code'],
    },
  ],

  education: {
    institution: 'Delhi Technological University (DTU)',
    location: 'New Delhi',
    degree: 'B.Tech in Computer Science',
    duration: '2024 – 2028',
    cgpa: '9.278 / 10',
    standing: 'Top 5% of DTU CS',
    coursework: [
      'DBMS',
      'OOP',
      'OOD',
      'SDLC',
      'Operating Systems',
      'Computer Networks',
      'Data Structures & Algorithms',
      'Software Engineering',
    ],
  },

  contact: {
    heading: "Let's build something reliable.",
    subcopy:
      'Open to backend, full-stack, and systems engineering internships as well as cryptography & distributed systems research collaborations.',
  },
};
