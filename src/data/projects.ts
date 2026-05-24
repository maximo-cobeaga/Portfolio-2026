import impactoLanding from '../assets/projects/impacto-landing.webp'
import matesLanding from '../assets/projects/mates-landing.webp'
import reservappLanding from '../assets/projects/reservapp-landing.webp'
import reservappMobile from '../assets/projects/reservapp-mobile.webp'

export type Project = {
  title: string
  description: string
  stack: string[]
  url?: string
  links?: Array<{ label: string; href: string }>
  github?: string
  imageSrc?: string
  imageAlt?: string
  placeholderLabel: string
  actionLabel?: string
  accent: 'cyan' | 'blue' | 'green' | 'slate'
}

export const projects: Project[] = [
  {
    title: 'ReservApp Landing Page',
    description:
      'Landing page pública de ReservApp, enfocada en presentar la propuesta de valor de la plataforma de reservas para negocios.',
    stack: ['React', 'Vite'],
    url: 'https://reservappweb.com/',
    imageSrc: reservappLanding,
    imageAlt: 'ReservApp landing page preview',
    placeholderLabel: 'ReservApp Landing',
    accent: 'cyan',
  },
  {
    title: 'ReservApp Mobile App',
    description:
      'Aplicación mobile de ReservApp para usuarios finales, construida con Expo y React Native, con experiencia cross-platform para iOS y Android.',
    stack: ['Expo', 'React Native', 'TypeScript'],
    imageSrc: reservappMobile,
    imageAlt: 'ReservApp mobile app preview',
    placeholderLabel: 'ReservApp Mobile',
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/ar/app/reservapp/id6758866852' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.reservapp.reservappv2' },
    ],
    accent: 'blue',
  },
  {
    title: 'Impacto Sustentable',
    description:
      'Sitio web moderno para una iniciativa de impacto sustentable, desarrollado con React y Vite.',
    stack: ['React', 'Vite'],
    url: 'https://impactosustentable.ar/',
    imageSrc: impactoLanding,
    imageAlt: 'Impacto Sustentable website preview',
    placeholderLabel: 'Impacto Sustentable',
    accent: 'green',
  },
  {
    title: 'Mates del Mar',
    description:
      'Proyecto web full-stack con backend Django REST Framework, frontend React/Vite y despliegue con NGINX.',
    stack: ['Django REST Framework', 'React', 'Vite', 'NGINX'],
    url: 'https://www.matesdelmarinternacional.com/',
    imageSrc: matesLanding,
    imageAlt: 'Mates del Mar website preview',
    placeholderLabel: 'Mates del Mar',
    accent: 'slate',
  },
]
