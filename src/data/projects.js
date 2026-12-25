import Zaker from '../assets/work-zaker.png'
import MasFm from '../assets/work-mas-fm.jpg'
import FullDay from '../assets/work-fullday.png'

const gh = (repo) => ({ label: 'Code', href: `https://github.com/AhmedFarag12/${repo}` })

const zaker = {
  id: 'zaker',
  name: 'Zaker',
  kind: 'Online learning platform',
  img: Zaker,
  imgAlt: 'Zaker home page in Arabic, with a lesson search box and a student at a laptop',
  tech: ['NestJS', 'MongoDB', 'Docker', 'GitHub Actions', 'Dokploy', 'Bunny.net'],
  summary:
    'A learning platform I built and operate, serving real students and teachers, with video streamed through Bunny.net. A GitHub Actions pipeline I built deploys it to a server I manage.',
  // What the project shows on the DevOps line, next to its main entry
  delivery: {
    kind: 'CI/CD to a self-managed server',
    summary:
      'I built the GitHub Actions pipeline and run the Ubuntu VPS it deploys to, with Docker, Dokploy and MongoDB.',
    tech: ['GitHub Actions', 'Docker', 'Dokploy', 'Ubuntu'],
  },
  links: [{ label: 'Visit zakereg.com', href: 'https://zakereg.com/' }, gh('LMS-System')],
}

const devops = [
  {
    id: 'notes',
    name: 'Notes API',
    kind: 'Containerized API',
    tech: ['FastAPI', 'PostgreSQL', 'Docker', 'GitHub Actions', 'Terraform', 'Prometheus'],
    summary:
      'A REST API with a health endpoint, Prometheus metrics and pytest tests. GitHub Actions tests, builds and pushes the image; Terraform provisions the AWS host.',
    links: [gh('Notes-FastAPI')],
  },
  {
    id: 'chat',
    name: 'Chat System',
    kind: 'Real-time backend',
    tech: ['NestJS', 'Socket.io', 'Redis', 'Kubernetes', 'Jenkins', 'Ansible'],
    summary:
      'A real-time chat backend built on Socket.io and Redis.',
    delivery: {
      kind: 'Kubernetes deployment',
      summary:
        'Containerized with Docker and deployed with Kubernetes, Terraform, Jenkins CI/CD and Ansible, with Prometheus and Grafana for monitoring.',
      tech: ['Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'Ansible', 'Prometheus', 'Grafana'],
    },
    links: [gh('chat-system-DevOps')],
  },
  {
    id: 'jobs',
    name: 'Job Queue',
    kind: 'Background processing',
    tech: ['NestJS', 'BullMQ', 'Redis', 'Kubernetes', 'Jenkins', 'Ansible'],
    summary:
      'A job queue backend with JWT auth, BullMQ workers and retries with exponential backoff.',
    delivery: {
      kind: 'Kubernetes deployment',
      summary:
        'Containerized with Docker, then deployed and monitored with the same toolchain as Chat System.',
      tech: ['Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'Ansible', 'Prometheus', 'Grafana'],
    },
    links: [gh('Job-Queue-DevOps')],
  },
]

const client = [
  {
    id: 'mas-fm',
    name: 'MAS-FM',
    kind: 'Home services platform',
    img: MasFm,
    imgAlt: 'MAS-FM landing page showing the booking and order tracking app screens',
    tech: ['Laravel', 'MySQL', 'Payment gateways', 'Firebase'],
    summary:
      'Modular platform with REST APIs for a mobile app and admin dashboard: OTP auth, bookings, technician assignment, order tracking, loyalty, promo codes and RBAC.',
    links: [{ label: 'Visit site', href: 'https://mas-fm.nahrdev.com/' }],
  },
  {
    id: 'full-day',
    name: 'Full Day 24',
    kind: 'Day-use hotel booking',
    img: FullDay,
    imgAlt: 'Full Day 24 home page with a destination, date and guest search form',
    tech: ['Laravel', 'MySQL', 'Payment gateways', 'Twilio', 'Firebase'],
    summary:
      'Hourly and full-day bookings with property listings, availability, host management and duration-based pricing.',
    links: [
      { label: 'Visit site', href: 'https://hotel24.nahrdev.com/' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/full-day-24/id6794832103' },
    ],
  },
  {
    id: 'asad',
    name: 'ASAD',
    kind: 'Real estate management',
    tech: ['Laravel', 'MySQL', 'Vue.js', 'FFmpeg', 'Twilio'],
    summary:
      'Property, unit and pricing-request flows with a role-based admin dashboard and live camera streaming through FFmpeg.',
    links: [{ label: 'App Store', href: 'https://apps.apple.com/us/app/asad-group/id6780917942' }],
  },
  {
    id: 'airgate',
    name: 'Airgate',
    kind: 'Hajj pilgrim logistics',
    tech: ['Laravel', 'MySQL', 'Payment gateways', 'Firebase'],
    summary:
      'Tracks pilgrim movement, accommodation and baggage, with real-time dashboards and secure data handling.',
    links: [{ label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.techvillage.airgate' }],
  },
]

export const earlier = [
  { name: 'Nesba, education management', tech: 'Laravel', links: [{ label: 'Visit site', href: 'https://nessba.nahrdev.com/nessba-links' }] },
  { name: 'E-learning and consultation', tech: 'Laravel, Zoom API', links: [{ label: 'App Store', href: 'https://apps.apple.com/kw/app/empowerment-center/id6754603437' }] },
  { name: 'Multi-vendor marketplace', tech: 'Laravel', links: [gh('laravel_store')] },
  { name: 'CRM system', tech: 'Node.js, Express, MongoDB', links: [gh('node-crm-application')] },
  { name: 'E-commerce store', tech: 'Node.js', links: [{ label: 'Visit site', href: 'https://e-commerce-node-js-xi.vercel.app/' }] },
  { name: 'Restaurant app', tech: 'React', links: [{ label: 'Visit site', href: 'https://ahmedfarag12.github.io/resturant-app/' }, gh('resturant-app')] },
  { name: 'Livewire CRUD', tech: 'Laravel, Livewire', links: [gh('crud_livewire')] },
  { name: 'Order app', tech: 'Laravel', links: [gh('pizza-order-laravel')] },
  { name: 'Hospital app', tech: 'Laravel', links: [gh('Hospital-App-Laravel')] },
  { name: 'Reservation system', tech: 'PHP', links: [gh('Hospital-reservation-system-PHP-')] },
  { name: 'CRUD API', tech: 'Laravel', links: [gh('api_crud')] },
]

const all = [zaker, ...devops, ...client]
export const projectsById = Object.fromEntries(all.map((p) => [p.id, p]))
