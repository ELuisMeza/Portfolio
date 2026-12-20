import type { Locale } from "../i18n/types";

export type Type_Experience = {
  title: string;
  companyName: string;
  time: string;
  description: string;
  activities: string[];
  image: string;
};

const byLocale: Record<Locale, Type_Experience[]> = {
  es: [
    {
      title: "FullStack",
      companyName: "Alticsa",
      time: "Dic 2025 – Actualidad",
      description:
        "Soporte técnico e implementación de nuevos requerimientos en sistemas internos.",
      activities: [
        "Desarrollé funcionalidades de extremo a extremo en los módulos de facturación e inventario para el área comercial dentro del ERP interno (React y NestJS).",
        "Implementé el módulo de recordatorios integrado con Google Calendar y nuevas funcionalidades en un segundo ERP (Next.js y FastAPI), permitiendo gestionar eventos y actividades directamente desde el sistema.",
        "Desplegué y administré servicios en producción en Google Cloud Platform (Cloud Run, Cloud SQL y Cloud Storage) y configuré Amazon S3 con políticas de acceso para el almacenamiento seguro de archivos.",
        "Brindé soporte y mantenimiento evolutivo a un sitio corporativo con sistemas legacy en WordPress.",
      ],
      image: "alticsa.png",
    },
    {
      title: "FullStack",
      companyName: "Centro Odontológico Especializado Maxillaris",
      time: "Ene 2025 – Dic 2025",
      description:
        "Desarrollo de nuevos procesos y soporte al ERP interno de la empresa.",
      activities: [
        "Implementé comunicación en tiempo real con WebSockets (Socket.IO) para el área de laboratorio, permitiendo organizar los productos en elaboración y rastrear su estado y ubicación al instante.",
        "Participé en la creación de un CRM personalizado sobre EspoCRM para el área de ventas y en su integración con el ERP interno.",
        "Desarrollé nuevos módulos bajo arquitectura de microfrontends (Next.js y React) y servicios backend con NestJS y PostgreSQL, incluyendo el administrador del tarifario de servicios de la clínica para el área de operaciones.",
        "Di soporte y mantenimiento correctivo y evolutivo al sistema legacy desarrollado en Angular.",
      ],
      image: "Maxillaris.jpeg",
    },
  ],
  en: [
    {
      title: "FullStack",
      companyName: "Alticsa",
      time: "Dec 2025 – Present",
      description:
        "Technical support and implementation of new requirements for internal systems.",
      activities: [
        "Developed end-to-end features in the invoicing and inventory modules for the commercial team within the internal ERP (React and NestJS).",
        "Implemented a reminders module integrated with Google Calendar and new features in a second ERP (Next.js and FastAPI), enabling users to manage events and activities directly from the platform.",
        "Deployed and managed production services on Google Cloud Platform (Cloud Run, Cloud SQL, and Cloud Storage) and configured Amazon S3 with access policies for secure file storage.",
        "Supported and maintained a corporate website with legacy systems in WordPress.",
      ],
      image: "alticsa.png",
    },
    {
      title: "FullStack",
      companyName: "Centro Odontológico Especializado Maxillaris",
      time: "Jan 2025 – Dec 2025",
      description:
        "Development of new workflows and support for the company's internal ERP.",
      activities: [
        "Implemented real-time communication with WebSockets (Socket.IO) for the laboratory department, enabling staff to organize work-in-progress items and track their status and location instantaneously.",
        "Contributed to building a custom CRM on EspoCRM for the sales team and integrating it with the internal ERP.",
        "Developed new modules using a microfrontends architecture (Next.js and React) and backend services with NestJS and PostgreSQL, including the clinic's service pricing manager for the operations team.",
        "Provided corrective and evolutionary maintenance and support for the legacy system built in Angular.",
      ],
      image: "Maxillaris.jpeg",
    },
  ],
};

export function getExperiences(locale: Locale): Type_Experience[] {
  return byLocale[locale];
}
