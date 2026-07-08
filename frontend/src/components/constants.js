import {
  Cloud,
  Code,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  Layout,
  Mail,
  MapPin,
  Phone,
  Server,
  Smartphone,
} from 'lucide-react'

export const TYPEWRITER_WORDS = [
    'Full Stack Developer',
    'MERN Stack Developer',
]

export const TECH_STACK = [
    'React',
    'Node.js',
    'MongoDB',
    'Socket.io',
    'AWS',
]

export const HERO_DESCRIPTION =
    'Full-Stack Developer specialized in secure, scalable, API-driven applications with real-time features. Building production-ready systems with the MERN stack and clean architecture.'

export const HERO_NAME = 'Megha K S'

export const RESUME_PATH =
    '/Megha_KS_Full_Stack_Developer_Resume (1).pdf'

export const CONTAINER_VARIANTS = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
        },
    },
}

export const ITEM_VARIANTS = {
    hidden: { opacity: 0, y: 30 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
        },
    },
}

export const SKILLS = [
    {
        name: 'JavaScript (ES6+)',
        icon: Code,
        level: 95,
        color: '#f59e0b',
    },
    {
        name: 'React.js & Redux Toolkit',
        icon: Layout,
        level: 92,
        color: '#60a5fa',
    },
    {
        name: 'Node.js & Express.js',
        icon: Server,
        level: 90,
        color: '#4ade80',
    },
    {
        name: 'MongoDB & Mongoose',
        icon: Database,
        level: 90,
        color: '#22c55e',
    },
    {
        name: 'REST APIs & JWT',
        icon: Globe,
        level: 90,
        color: '#06b6d4',
    },
    {
        name: 'AWS S3 & CloudFront',
        icon: Cloud,
        level: 85,
        color: '#f97316',
    },
    {
        name: 'Tailwind CSS',
        icon: Smartphone,
        level: 92,
        color: '#38bdf8',
    },
    {
        name: 'Git & GitHub',
        icon: GitBranch,
        level: 88,
        color: '#a78bfa',
    },
    {
        name: 'MVC Architecture',
        icon: Layers,
        level: 88,
        color: '#8b5cf6',
    },
    {
        name: 'Problem Solving & DSA',
        icon: Cpu,
        level: 84,
        color: '#ec4899',
    },
]


export const ABOUT_INFO = {
    name: 'Megha K S',
    role: 'Full Stack MERN Developer',
    location: 'Kerala, India · Open to Opportunities',

    paragraphs: [
        `I'm Megha K S, a Full Stack MERN Developer passionate about building secure, scalable, and responsive web applications. I enjoy transforming ideas into real-world products with clean architecture, modern UI, and efficient backend systems.`,

        `I have experience developing production-ready applications featuring authentication, payment integration, real-time communication, cloud deployment, and AI-powered functionality. I'm continuously learning new technologies and enjoy solving challenging problems while writing maintainable, high-quality code.`,
    ],

    education: {
        degree: 'Bachelor of Science (B.Sc.) in Mathematics',
        university: 'University of Calicut, Kerala',
    },
}


export const EXPERIENCES = [
    {
        role: 'Project-Based Software Development Trainee',
        company: 'Mentor Bro',
        period: 'December 2025 — Present',
        location: 'Kerala, India',
        status: 'Active',
        bullets: [
            'Built and deployed full-stack web applications using the MERN stack.',
            'Contributed as a backend developer on the KooliApp project.',
            'Designed and implemented RESTful APIs.',
            'Integrated payment gateways and cloud services.',
            'Implemented JWT authentication and RBAC.',
            'Worked with modular MVC architecture.',
            'Delivered production-ready features.'
        ],
        tech: [
            'JavaScript',
            'React.js',
            'Node.js',
            'Express.js',
            'MongoDB',
            'JWT',
            'REST APIs',
            'Git'
        ]
    }
]

export const CONTACT_INFO = [
    {
        icon: Mail,
        label: 'Email',
        value: 'megha.k.satheesh@gmail.com',
        link: 'mailto:megha.k.satheesh@gmail.com',
    },
    {
        icon: Phone,
        label: 'Phone',
        value: '+91 7907945068',
    },
    {
        icon: MapPin,
        label: 'Location',
        value: 'Kerala, India',
        extra: 'Open to Relocate',
    },
]

export const SOCIAL_LINKS = [
    {
        name: 'GitHub',
        url: 'https://github.com/Megha-K-Satheesh',
    },
    {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/megha-k-satheesh/',
    },
]


export const  PROJECTS = [
    {
        title: "Buyora — E-Commerce Platform",
         image: "/buyora.png",
        description:
            "Production-ready full-stack MERN e-commerce platform with user and admin dashboards, secure authentication, Razorpay payments, wallet system, real-time messaging, AI-powered assistant, inventory management, and cloud deployment.",
        tags: [
            "React",
            "Redux Toolkit",
            "Node.js",
            "Express",
            "MongoDB",
            "Tailwind CSS",
            "Socket.IO",
            "AWS S3",
            "CloudFront",
            "JWT",
            "Razorpay",
        ],
        link: "https://d269y9au2xuibh.cloudfront.net/",
        github:
            "https://github.com/Megha-K-Satheesh/buyora-ecommerce-platform",
        ecommerce: false,
        highlights: [
            "JWT authentication + role-based access control",
            "Razorpay, COD and wallet payment integration",
            "Admin dashboard with product, order and user management",
            "AWS S3 + CloudFront for media storage and delivery",
        ],
    },
    {
        title: "Focus Flow — AI Learning & Interview Companion",
         image: "/focusflow.png",
        description:
            "AI-powered learning platform that generates personalized study plans, conducts mock interviews, evaluates answers, tracks progress, and provides improvement suggestions using Gemini AI.",
        tags: [
            "React",
            "Redux Toolkit",
            "Node.js",
            "Express",
            "MongoDB",
            "Gemini AI",
            "JWT",
            "Nodemailer",
        ],
        link: "https://focusflow-beryl-nu.vercel.app",
        github:
            "https://github.com/Megha-K-Satheesh/focusflow",
        ecommerce: false,
        highlights: [
            "AI-generated study plans and mock interviews",
            "JWT authentication with OTP verification",
              "Voice-based interview answers with speech-to-text processing",
            "AI-powered answer evaluation and feedback system",
            "Progress tracking dashboard with analytics",
        ],
    },
];

export const  KNOWLEDGEBASE = [
    {
        keys: ['skill', 'skills', 'stack', 'tech', 'technology', 'language', 'framework'],
        reply:
            "Megha is a Full Stack MERN Developer skilled in JavaScript (ES6+), React.js, Redux Toolkit, Node.js, Express.js, MongoDB, Mongoose, Tailwind CSS, RESTful APIs, JWT Authentication, Google OAuth, Nodemailer, Gemini AI integration, AWS S3, CloudFront, Vercel, Render, Git, GitHub, and Postman. She also has strong knowledge of Data Structures & Algorithms, Object-Oriented Programming, MVC Architecture, and scalable application development."
    },

    {
        keys: ['project', 'projects', 'portfolio', 'application', 'build', 'built'],
        reply:
            "Megha has built multiple full-stack MERN applications including Buyora and Fousef Flow. Buyora is a production-ready e-commerce platform with secure authentication, payment integration, real-time communication, AI assistant features, cloud storage, and admin management. Fousef Flow is an AI-powered learning platform that provides personalized study plans, AI mock interviews, answer evaluation, voice-based interviews, and performance tracking using Gemini AI."
    },

    {
        keys: ['buyora', 'ecommerce', 'e-commerce', 'shop', 'shopping', 'store', 'razorpay'],
        reply:
            "Buyora is a full-stack MERN e-commerce platform developed by Megha with separate User and Admin dashboards. It includes JWT authentication, Google OAuth, OTP email verification, password reset, role-based access control, product management, search, wishlist, cart, multi-address support, order management, invoice generation, Razorpay payments, Cash on Delivery, wallet refunds, coupons, sales analytics, and secure REST APIs."
    },

    {
       keys: [
        'focus',
        'focus flow',
        'focusflow',
        'learning platform',
        'study platform',
        'mock interview',
        'ai learning'
    ],
        reply:
            "FouseFlow is an AI-powered learning platform developed by Megha using the MERN stack. It uses Gemini AI to generate personalized study plans and mock interviews based on user goals, skill level, and weak areas. The platform includes secure authentication, AI interview evaluation, voice-to-text responses, progress tracking, task management, and performance analytics."
    },

    {
        keys: ['ai', 'gemini', 'artificial intelligence', 'assistant', 'chatbot'],
        reply:
            "Megha has experience integrating Gemini AI into applications. In Buyora, she implemented an AI-powered assistant for intelligent user interactions. In Fousef Flow, she uses Gemini AI for personalized learning plans, dynamic interview generation, answer evaluation, scoring, feedback, and improvement suggestions."
    },

    {
        keys: ['interview', 'mock interview', 'evaluation', 'coding interview'],
        reply:
            "Megha developed an AI-driven interview system in Fousef Flow that generates custom and study-plan-based interviews. It evaluates user answers using Gemini AI and provides scores, detailed feedback, strengths, and improvement areas for both theory and coding responses."
    },

    {
        keys: ['authentication', 'jwt', 'oauth', 'security', 'login', 'signup'],
        reply:
            "Megha has implemented secure authentication systems using JWT, Google OAuth, OTP email verification, password reset workflows, protected routes, middleware authorization, and role-based access control for user and admin applications."
    },

    {
        keys: ['socket', 'socket.io', 'real-time', 'realtime', 'chat', 'messaging'],
        reply:
            "Megha implemented real-time communication using Socket.IO in Buyora, enabling seamless messaging between users and administrators with instant updates."
    },

    {
        keys: ['frontend', 'react', 'redux', 'tailwind', 'ui', 'design'],
        reply:
            "Megha develops modern and responsive frontend applications using React.js, Redux Toolkit, Tailwind CSS, HTML5, and CSS3. She focuses on creating reusable components, clean UI architecture, optimized state management, and responsive user experiences."
    },

    {
        keys: ['backend', 'node', 'express', 'api', 'server'],
        reply:
            "Megha builds scalable backend systems using Node.js and Express.js. She develops RESTful APIs with modular architecture, middleware, validation, centralized error handling, authentication flows, and efficient database integration."
    },

    {
        keys: ['database', 'mongodb', 'mongoose', 'data'],
        reply:
            "Megha works with MongoDB and Mongoose to design scalable database structures. She has experience modeling collections for users, products, categories, orders, payments, wallets, coupons, reviews, carts, and authentication-related data."
    },

    {
        keys: ['cloud', 'aws', 'deployment', 'hosting', 's3', 'cloudfront', 'vercel', 'render'],
        reply:
            "Megha has experience deploying full-stack applications using AWS S3, CloudFront, Render, and Vercel. She uses AWS S3 for cloud file storage, CloudFront for content delivery optimization, Render for backend deployment, and Vercel for frontend hosting."
    },

    {
        keys: ['experience', 'work', 'job', 'mentor', 'company'],
        reply:
            "Megha is a Project-Based Software Development Trainee at Mentor Bro. She works on full-stack MERN applications, develops scalable APIs, implements authentication systems, integrates third-party services, works with databases, and contributes to production-level application development."
    },

    {
        keys: ['education', 'degree', 'college', 'university', 'study'],
        reply:
            "Megha completed her Bachelor of Science (B.Sc.) in Mathematics from the University of Calicut, Kerala. She is currently focused on building expertise in full-stack web development and software engineering."
    },

    {
        keys: ['location', 'where', 'based', 'india', 'kerala'],
        reply:
            "Megha is based in Kerala, India and is open to full-time software development opportunities, collaborations, and challenging engineering roles."
    },

    {
        keys: ['contact', 'email', 'phone', 'hire', 'reach', 'available'],
        reply:
            "You can contact Megha through email at megha.k.satheesh@gmail.com or phone at +91 7907945068. You can also connect with her through LinkedIn, GitHub, and her portfolio website. She is currently open to software development opportunities."
    },

    {
        keys: ['hello', 'hi', 'hey', 'help', 'start'],
        reply:
            "Hello! I'm Megha's AI Assistant. I can help you learn about Megha's skills, projects, experience, education, technical expertise, and contact information. What would you like to know?"
    }
];
