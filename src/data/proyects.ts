import type { Locale } from "../i18n/types";

export type Type_Proyect = {
  title: string;
  description: string;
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
  }
};

const byLocale: Record<Locale, Type_Proyect[]> = {
  es: [
    {
      title: "Vansi",
      description:
        "Plataforma web para practicar inglés con un agente conversacional de texto y voz. Incorpora **RAG** (embeddings y búsqueda vectorial en **ChromaDB**) para adaptar las respuestas al nivel CEFR del alumno.",
      ...shared.vansi,
    },
    {
      title: "SHOP.CO",
      description:
        "Plataforma de comercio electrónico para registrarse, publicar, comprar y vender productos, con carrito y pagos en línea. Backend en **NestJS** con **PayPal API** y modelo relacional en **PostgreSQL**.",
      ...shared.shopCo,
    },
    {
      title: "Pulse",
      description:
        "Plataforma de mensajería en tiempo real inspirada en Discord, con canales públicos y privados de baja latencia. Mensajería multi-usuario con **WebSockets** y **Socket.IO**, y frontend en **Angular**.",
      ...shared.pulse,
    },
    {
      title: "Protec",
      description:
        "Tienda tecnológica construida con **Java 25**, **Spring Boot**, **PostgreSQL** y **React**, con arquitectura REST y envío automatizado de cotizaciones por **WhatsApp**.",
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
      description:
        "Web platform for practicing English with a text and voice conversational agent. Uses **RAG** (embeddings and vector search in **ChromaDB**) to adapt responses to the learner's CEFR level.",
      ...shared.vansi,
    },
    {
      title: "SHOP.CO",
      description:
        "E-commerce platform for signing up, listing, buying, and selling products, with a cart and online payments. **NestJS** backend with the **PayPal API** and a relational model in **PostgreSQL**.",
      ...shared.shopCo,
    },
    {
      title: "Pulse",
      description:
        "Discord-inspired real-time messaging platform with low-latency public and private channels. Multi-user messaging with **WebSockets** and **Socket.IO**, and an **Angular** frontend.",
      ...shared.pulse,
    },
    {
      title: "Protec",
      description:
        "Tech store built with **Java 25**, **Spring Boot**, **PostgreSQL**, and **React**, with a REST architecture and automated **WhatsApp** quote delivery.",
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
