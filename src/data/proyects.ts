import type { Locale } from "../i18n/types";

export type Type_Proyect = {
  title: string;
  subtitle?: string;
  description: string;
  highlights?: string[];
  technologies: string[];
  demoURL: string;
  repoURL: string;
  image: string;
  imagesDetail?: string[];
};

const shared = {
  shopCo: {
    technologies: [
      "React",
      "Tailwind CSS",
      "Typescript",
      "Nest.js",
      "PostgreSQL",
      "PayPal API",
      "Cloudinary",
      "Vercel",
    ],
    demoURL: "https://shop-co-frontend-three.vercel.app/",
    repoURL: "https://github.com/ELuisMeza/shop-co-full.git",
    image: "shop-co/1",
    imagesDetail: [
      "shop-co/1",
      "shop-co/2",
      "shop-co/3",
      "shop-co/4",
      "shop-co/5",
      "shop-co/6",
      "shop-co/7",
      "shop-co/8",
      "shop-co/9",
    ],
  },
  pulse: {
    technologies: [
      "Angular",
      "Tailwind CSS",
      "Nest.js",
      "PostgreSQL",
      "Socket.io",
    ],
    demoURL: "https://pulse-front-seven.vercel.app/",
    repoURL: "https://github.com/ELuisMeza/Pulse_Full.git",
    image: "pulse/1",
    imagesDetail: [
      "pulse/1",
      "pulse/2",
      "pulse/3",
      "pulse/4",
      "pulse/5",
    ],
  },
  learning: {
    technologies: [
      "React",
      "Tailwind CSS",
      "Typescript",
      "Nest.js",
      "PostgreSQL",
      "Material UI",
    ],
    demoURL: "https://learning-front-cyan.vercel.app/",
    repoURL: "https://github.com/ELuisMeza/Learning_Full.git",
    image: "learning/1",
    imagesDetail: [
      "learning/1",
      "learning/2",
      "learning/3",
      "learning/4",
      "learning/5",
      "learning/6",
      "learning/7",
      "learning/8",
      "learning/9",
      "learning/10",
      "learning/11",
      "learning/12",
      "learning/13",
      "learning/14",
    ],
  },
  protec: {
    technologies: [
      "Java 25",
      "Spring Boot",
      "PostgreSQL",
      "React",
      "Typescript",
      "WhatsApp",
    ],
    demoURL: "https://github.com/ELuisMeza/Protec_Full.git",
    repoURL: "https://github.com/ELuisMeza/Protec_Full.git",
    image: "protec/1",
    imagesDetail: [
      "protec/1",
      "protec/2",
      "protec/3",
      "protec/4",
      "protec/5",
      "protec/6",
      "protec/7",
    ],
  },
  vansi: {
    technologies: ["FastAPI", "Ollama", "MongoDB", "ChromaDB", "React", "Anime.js"],
    demoURL: "https://github.com/ELuisMeza/vansi_full.git",
    repoURL: "https://github.com/ELuisMeza/vansi_full.git",
    image: "vansi",
  },
};

const byLocale: Record<Locale, Type_Proyect[]> = {
  es: [
    {
      title: "Vansi",
      subtitle: "Plataforma de aprendizaje de inglés con IA",
      description:
        "Plataforma web para practicar inglés con agente conversacional de texto y voz. Incorpora RAG (embeddings y búsqueda vectorial en ChromaDB) para adaptar las respuestas al nivel CEFR del alumno.",
      highlights: [
        "Desarrollé el núcleo del producto: API del agente conversacional con Ollama, pipeline RAG CEFR (embeddings, ChromaDB y system prompt) e integración de voz con Whisper/faster-whisper y Edge TTS.",
        "Diseñé la persistencia en MongoDB para usuarios, chats, mensajes, configuración del agente y registro de errores del alumno.",
        "Implementé autenticación con email y contraseña (hashing + JWT en cookies httpOnly) y rutas protegidas en el frontend.",
      ],
      ...shared.vansi,
    },
    {
      title: "SHOP-CO",
      subtitle: "E-commerce",
      description:
        "Plataforma de comercio electrónico que permite a usuarios registrarse, publicar, comprar y vender productos con carrito de compras y pagos en línea.",
      highlights: [
        "Desarrollé el backend en NestJS con integración de PayPal API como pasarela de pagos y modelo relacional normalizado en PostgreSQL.",
        "Construí el frontend con arquitectura por capas (presentación, lógica, servicios y utilidades), custom hooks y cliente Axios centralizado.",
        "Dockericé frontend y backend para un despliegue ágil y reproducible.",
      ],
      ...shared.shopCo,
    },
    {
      title: "Pulse",
      subtitle: "Plataforma de mensajería en tiempo real",
      description:
        "Plataforma inspirada en Discord para comunicación simultánea mediante canales públicos y privados de baja latencia.",
      highlights: [
        "Implementé mensajería en tiempo real entre múltiples usuarios usando WebSockets con Socket.IO.",
        "Construí el frontend en Angular utilizando Signals para un manejo reactivo y fluido del estado.",
        "Diseñé el esquema relacional de base de datos con tablas intermedias para canales, membresías y mensajes.",
      ],
      ...shared.pulse,
    },
    {
      title: "Protec",
      subtitle: "E-commerce",
      description:
        "Tienda tecnológica construida con Java 25, Spring Boot, PostgreSQL y React, con arquitectura REST y envío automatizado de cotizaciones por WhatsApp.",
      highlights: [
        "Desarrollé la API REST en Java 25 y Spring Boot con persistencia en PostgreSQL para gestión de catálogo, productos y cotizaciones.",
        "Implementé el servicio de envío de cotizaciones por WhatsApp integrado al flujo de compra.",
        "Construí el frontend en React con arquitectura por capas para separar presentación, lógica y consumo de servicios.",
      ],
      ...shared.protec,
    },
    {
      title: "System Learning",
      description:
        "Sistema de gestión estudiantil que centraliza la administración de estudiantes, cursos, profesores y calificaciones. Implementa un modelo de roles (administrador, profesor y estudiante) con permisos diferenciados, autenticación con Google y un sistema de notificaciones por correo electrónico. Diseñado para optimizar procesos académicos y control institucional.",
      ...shared.learning,
    },
  ],
  en: [
    {
      title: "Vansi",
      subtitle: "AI-Powered English Learning Platform",
      description:
        "Web platform for practicing English with a text and voice conversational agent. Uses RAG (embeddings and vector search in ChromaDB) to adapt responses to the learner's CEFR level.",
      highlights: [
        "Built the core product: conversational agent API with Ollama, CEFR RAG pipeline (embeddings, ChromaDB, and system prompt), and voice integration with Whisper/faster-whisper and Edge TTS.",
        "Designed MongoDB persistence for users, chats, messages, agent configuration, and learner error tracking.",
        "Implemented email and password authentication (hashing + JWT in httpOnly cookies) and protected frontend routes.",
      ],
      ...shared.vansi,
    },
    {
      title: "SHOP-CO",
      subtitle: "E-commerce",
      description:
        "E-commerce platform allowing users to sign up, list, buy, and sell products with a cart and online payments.",
      highlights: [
        "Developed the NestJS backend with PayPal API payment gateway integration and a normalized relational schema in PostgreSQL.",
        "Built the frontend with a layered architecture (presentation, logic, services, and utilities), custom hooks, and a centralized Axios client.",
        "Dockerized both frontend and backend for fast, reproducible deployments.",
      ],
      ...shared.shopCo,
    },
    {
      title: "Pulse",
      subtitle: "Real-Time Messaging Platform",
      description:
        "Discord-inspired platform for simultaneous low-latency communication across public and private channels.",
      highlights: [
        "Implemented real-time multi-user messaging using WebSockets with Socket.IO.",
        "Built the Angular frontend using Signals for reactive, seamless state management.",
        "Designed the relational database schema with join tables for channels, memberships, and messages.",
      ],
      ...shared.pulse,
    },
    {
      title: "Protec",
      subtitle: "E-commerce",
      description:
        "Tech store built with Java 25, Spring Boot, PostgreSQL, and React, featuring a REST architecture and automated WhatsApp quote delivery.",
      highlights: [
        "Developed the REST API in Java 25 and Spring Boot with PostgreSQL persistence for catalog, product, and quote management.",
        "Implemented a WhatsApp quote-sending service integrated into the checkout flow.",
        "Built the React frontend with a layered architecture separating presentation, logic, and API services.",
      ],
      ...shared.protec,
    },
    {
      title: "System Learning",
      description:
        "Student management system that centralizes students, courses, teachers, and grades. Role-based access (admin, teacher, student) with differentiated permissions, Google authentication, and email notifications—designed to streamline academic workflows and institutional oversight.",
      ...shared.learning,
    },
  ],
};

export function getProjects(locale: Locale): Type_Proyect[] {
  return byLocale[locale];
}
